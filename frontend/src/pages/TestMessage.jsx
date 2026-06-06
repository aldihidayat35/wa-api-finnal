import { useEffect, useState } from 'react'
import { Send, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react'
import api from '../api/axios'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const inputClass =
  'h-10 w-full rounded-xl border border-app-border bg-white px-3 text-sm text-app-text outline-none transition placeholder:text-app-placeholder focus:border-brand-green focus:ring-4 focus:ring-green-100'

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
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-app-text">Test Message</h2>
        <p className="mt-1 text-sm text-app-muted">
          Kirim pesan percakapan ke nomor WhatsApp untuk menguji session yang
          terhubung
        </p>
      </div>

      {connectedSessions.length === 0 && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2.5 text-sm text-amber-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
          <span>
            Belum ada session yang <strong>connected</strong>. Buat & scan QR dulu
            di menu Sessions.
          </span>
        </div>
      )}

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label className="block text-sm font-semibold text-app-text">Session</label>
            <select
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
              required
              className={`${inputClass} mt-1.5`}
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
            <label className="block text-sm font-semibold text-app-text">Nomor Tujuan</label>
            <input
              type="text"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="6281234567890"
              required
              className={`${inputClass} mt-1.5`}
            />
            <p className="mt-1.5 text-xs text-app-muted">
              Format internasional, contoh: <span className="font-mono">6281234567890</span> (tanpa +).
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-app-text">Pesan</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              required
              className={`${inputClass} mt-1.5 h-auto py-2.5`}
            />
          </div>

          {feedback && (
            <div
              className={`flex items-start gap-2 rounded-xl border px-3 py-2.5 text-sm ${
                feedback.type === 'success'
                  ? 'border-green-100 bg-green-50 text-green-700'
                  : 'border-red-100 bg-red-50 text-red-700'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <Button
            type="submit"
            disabled={loading || connectedSessions.length === 0}
            variant="primary"
            className="w-full"
          >
            <Send className="h-4 w-4" strokeWidth={2} />
            {loading ? 'Mengirim...' : 'Kirim Test'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
