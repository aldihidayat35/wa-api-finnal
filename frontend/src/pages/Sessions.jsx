import { useEffect, useState } from 'react'
import { Plus, AlertCircle, Inbox } from 'lucide-react'
import api from '../api/axios'
import socket from '../socket/socket'
import SessionCard from '../components/SessionCard'
import QRModal from '../components/QRModal'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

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
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-app-text">Sessions</h2>
        <p className="mt-1 text-sm text-app-muted">
          Kelola semua session WhatsApp yang terhubung ke API
        </p>
      </div>

      <Card>
        <form onSubmit={handleCreate} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label htmlFor="sessionId" className="sr-only">
              Session ID
            </label>
            <input
              id="sessionId"
              type="text"
              value={newSessionId}
              onChange={(e) => setNewSessionId(e.target.value)}
              placeholder="session-id (huruf, angka, _ atau -)"
              className="h-10 w-full rounded-xl border border-app-border bg-white px-3 text-sm text-app-text outline-none transition placeholder:text-app-placeholder focus:border-brand-green focus:ring-4 focus:ring-green-100"
            />
          </div>
          <Button type="submit" disabled={loading} variant="primary">
            <Plus className="h-4 w-4" strokeWidth={2} />
            {loading ? 'Membuat...' : 'Buat Session'}
          </Button>
        </form>
      </Card>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
          <span>{error}</span>
        </div>
      )}

      {sessions.length === 0 ? (
        <Card className="p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-app-bg">
              <Inbox className="h-8 w-8 text-app-placeholder" strokeWidth={1.75} />
            </div>
            <h3 className="mt-4 text-base font-semibold text-app-text">
              Belum ada session
            </h3>
            <p className="mt-1 max-w-sm text-sm text-app-muted">
              Buat session baru untuk mulai menghubungkan akun WhatsApp Business Anda.
            </p>
          </div>
        </Card>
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
