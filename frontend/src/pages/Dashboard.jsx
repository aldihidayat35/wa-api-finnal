import { useEffect, useState } from 'react'
import api from '../api/axios'
import socket from '../socket/socket'

const STAT_CARDS = [
  { key: 'total', label: 'Total Sessions', color: 'bg-blue-50 text-blue-700' },
  { key: 'connected', label: 'Connected', color: 'bg-green-50 text-green-700' },
  { key: 'disconnected', label: 'Disconnected', color: 'bg-red-50 text-red-700' },
  { key: 'qr', label: 'Waiting QR', color: 'bg-yellow-50 text-yellow-700' },
]

export default function Dashboard() {
  const [sessions, setSessions] = useState([])

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await api.get('/sessions')
        setSessions(res.data?.data || [])
      } catch (err) {
        console.error('Failed to fetch sessions:', err)
      }
    }
    fetchSessions()

    const events = [
      'session:qr',
      'session:connected',
      'session:disconnected',
      'session:logged_out',
    ]
    events.forEach((ev) => socket.on(ev, fetchSessions))

    return () => {
      events.forEach((ev) => socket.off(ev, fetchSessions))
    }
  }, [])

  const counts = sessions.reduce(
    (acc, s) => {
      acc.total += 1
      if (s.status === 'connected') acc.connected += 1
      if (s.status === 'disconnected') acc.disconnected += 1
      if (s.status === 'qr') acc.qr += 1
      return acc
    },
    { total: 0, connected: 0, disconnected: 0, qr: 0 }
  )

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Dashboard</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card) => (
          <div
            key={card.key}
            className={`rounded-lg border border-gray-200 bg-white p-5 shadow-sm`}
          >
            <p className="text-sm font-medium text-gray-500">{card.label}</p>
            <p className={`mt-2 text-3xl font-bold ${card.color.split(' ')[1]}`}>
              {counts[card.key]}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900">Selamat Datang</h3>
        <p className="mt-2 text-sm text-gray-600">
          Pantau semua session WhatsApp Anda di menu <strong>Sessions</strong>, dan coba kirim
          pesan test dari menu <strong>Test Message</strong>.
        </p>
      </div>
    </div>
  )
}
