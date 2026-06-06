import { useEffect, useState } from 'react'
import api from '../api/axios'

export default function TestMessage() {
  const [sessions, setSessions] = useState([])
  const [sessionId, setSessionId] = useState('')
  const [number, setNumber] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await api.get('/sessions')
        const list = res.data?.data || []
        setSessions(list)
        if (list.length && !sessionId) {
          setSessionId(list[0].sessionId)
        }
      } catch (err) {
        console.error('Failed to fetch sessions:', err)
      }
    }
    fetchSessions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const connectedSessions = sessions.filter((s) => s.status === 'connected')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback(null)
    setLoading(true)
    try {
      const res = await api.post('/messages/send-test', {
        sessionId,
        number,
        message,
      })
      setFeedback({ type: 'success', text: res.data?.message || 'Pesan terkirim' })
      setMessage('')
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Gagal kirim pesan',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Test Message</h2>

      {connectedSessions.length === 0 && (
        <div className="mb-4 rounded-md bg-yellow-50 px-3 py-2 text-sm text-yellow-800">
          Belum ada session yang connected. Buat & scan QR dulu di menu Sessions.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">Session</label>
          <select
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">-- pilih session --</option>
            {sessions.map((s) => (
              <option key={s.sessionId} value={s.sessionId} disabled={s.status !== 'connected'}>
                {s.sessionId} ({s.status})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Nomor Tujuan</label>
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="6281234567890"
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <p className="mt-1 text-xs text-gray-500">
            Format internasional, contoh: 6281234567890 (tanpa +).
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Pesan</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {feedback && (
          <div
            className={`rounded-md px-3 py-2 text-sm ${
              feedback.type === 'success'
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {feedback.text}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || connectedSessions.length === 0}
          className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {loading ? 'Mengirim...' : 'Kirim Test'}
        </button>
      </form>
    </div>
  )
}
