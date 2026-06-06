import { useEffect, useState } from 'react'
import api from '../api/axios'
import socket from '../socket/socket'
import SessionCard from '../components/SessionCard'
import QRModal from '../components/QRModal'

export default function Sessions() {
  const [sessions, setSessions] = useState([])
  const [newSessionId, setNewSessionId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [modalSession, setModalSession] = useState(null)

  const fetchSessions = async () => {
    try {
      const res = await api.get('/sessions')
      setSessions(res.data?.data || [])
    } catch (err) {
      console.error('Failed to fetch sessions:', err)
    }
  }

  useEffect(() => {
    fetchSessions()

    const onQR = ({ sessionId, qr, status }) => {
      setSessions((prev) =>
        prev.map((s) => (s.sessionId === sessionId ? { ...s, status, qr } : s))
      )
    }
    const onStatus = ({ sessionId, status, phoneNumber, lastConnectedAt }) => {
      setSessions((prev) =>
        prev.map((s) =>
          s.sessionId === sessionId
            ? { ...s, status, phoneNumber: phoneNumber ?? s.phoneNumber, lastConnectedAt: lastConnectedAt ?? s.lastConnectedAt }
            : s
        )
      )
      // Tutup modal kalau session baru saja connected
      if (status === 'connected' && modalSession?.sessionId === sessionId) {
        setModalSession(null)
      }
    }
    const onDisconnected = ({ sessionId, status }) => {
      setSessions((prev) =>
        prev.map((s) => (s.sessionId === sessionId ? { ...s, status } : s))
      )
    }
    const onLoggedOut = ({ sessionId, status }) => {
      setSessions((prev) =>
        prev.map((s) => (s.sessionId === sessionId ? { ...s, status, qr: null } : s))
      )
    }

    socket.on('session:qr', onQR)
    socket.on('session:connected', onStatus)
    socket.on('session:status', onStatus)
    socket.on('session:disconnected', onDisconnected)
    socket.on('session:logged_out', onLoggedOut)

    return () => {
      socket.off('session:qr', onQR)
      socket.off('session:connected', onStatus)
      socket.off('session:status', onStatus)
      socket.off('session:disconnected', onDisconnected)
      socket.off('session:logged_out', onLoggedOut)
    }
  }, [modalSession])

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    if (!newSessionId.trim()) {
      setError('Session ID tidak boleh kosong')
      return
    }
    setLoading(true)
    try {
      await api.post('/sessions', { sessionId: newSessionId.trim() })
      setNewSessionId('')
      await fetchSessions()
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membuat session')
    } finally {
      setLoading(false)
    }
  }

  const handleReconnect = async (sessionId) => {
    try {
      await api.post(`/sessions/${sessionId}/reconnect`)
      await fetchSessions()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal reconnect')
    }
  }

  const handleDelete = async (sessionId) => {
    if (!window.confirm(`Hapus session "${sessionId}"?`)) return
    try {
      await api.delete(`/sessions/${sessionId}`)
      if (modalSession?.sessionId === sessionId) setModalSession(null)
      await fetchSessions()
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal hapus session')
    }
  }

  const handleShowQR = (session) => {
    setModalSession(session)
  }

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Sessions</h2>

      <form
        onSubmit={handleCreate}
        className="mb-6 flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row"
      >
        <input
          type="text"
          value={newSessionId}
          onChange={(e) => setNewSessionId(e.target.value)}
          placeholder="session-id (huruf, angka, _ atau -)"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-blue-300"
        >
          {loading ? 'Membuat...' : 'Buat Session'}
        </button>
      </form>

      {error && (
        <div className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      {sessions.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500">
          Belum ada session. Buat session baru untuk mulai.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sessions.map((s) => (
            <SessionCard
              key={s.sessionId}
              session={s}
              onShowQR={handleShowQR}
              onReconnect={handleReconnect}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <QRModal
        open={Boolean(modalSession)}
        onClose={() => setModalSession(null)}
        qr={modalSession?.qr}
        sessionId={modalSession?.sessionId}
      />
    </div>
  )
}
