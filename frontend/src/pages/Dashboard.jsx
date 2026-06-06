import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  CheckCircle2,
  WifiOff,
  QrCode,
  Activity,
  Inbox,
  Lightbulb,
  Smartphone,
  Clock,
  ServerCog,
} from 'lucide-react'
import api from '../api/axios'
import socket from '../socket/socket'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'

const STAT_CARDS = [
  {
    key: 'total',
    label: 'Total Sessions',
    icon: Users,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    valueColor: 'text-app-text',
  },
  {
    key: 'connected',
    label: 'Connected',
    icon: CheckCircle2,
    iconBg: 'bg-green-50',
    iconColor: 'text-brand-green',
    valueColor: 'text-brand-green',
  },
  {
    key: 'disconnected',
    label: 'Disconnected',
    icon: WifiOff,
    iconBg: 'bg-red-50',
    iconColor: 'text-red-500',
    valueColor: 'text-red-500',
  },
  {
    key: 'qr',
    label: 'Waiting QR',
    icon: QrCode,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    valueColor: 'text-amber-600',
  },
]

export default function Dashboard() {
  const [sessions, setSessions] = useState([])
  const [socketConnected, setSocketConnected] = useState(socket.connected)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await api.get('/sessions')
        setSessions(res.data?.data || [])
        setLastUpdate(new Date())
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

    const onConnect = () => setSocketConnected(true)
    const onDisconnect = () => setSocketConnected(false)
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)

    return () => {
      events.forEach((ev) => socket.off(ev, fetchSessions))
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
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

  const hasSessions = sessions.length > 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-app-text">Dashboard</h2>
        <p className="mt-1 text-sm text-app-muted">
          Ringkasan session WhatsApp Business Anda
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.key} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-app-muted">{card.label}</p>
                  <p
                    className={`mt-3 text-3xl font-bold ${card.valueColor}`}
                  >
                    {counts[card.key]}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg}`}
                >
                  <Icon className={`h-5 w-5 ${card.iconColor}`} strokeWidth={2} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {!hasSessions && (
        <Card className="p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-app-bg">
              <Inbox className="h-8 w-8 text-app-placeholder" strokeWidth={1.75} />
            </div>
            <h3 className="mt-4 text-base font-semibold text-app-text">
              Belum ada session
            </h3>
            <p className="mt-1 max-w-sm text-sm text-app-muted">
              Buat session baru dari menu Sessions untuk mulai menghubungkan akun
              WhatsApp Anda.
            </p>
            <Link to="/sessions" className="mt-5">
              <Button variant="primary">Buka Sessions</Button>
            </Link>
          </div>
        </Card>
      )}

      <Card>
        <div className="flex items-center gap-3 border-b border-app-borderSoft px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50">
            <Activity className="h-5 w-5 text-brand-green" strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-text">Informasi Sistem</h3>
            <p className="text-xs text-app-muted">Status API dan ringkasan server</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-app-borderSoft bg-app-bg p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-app-muted">
              <ServerCog className="h-3.5 w-3.5" strokeWidth={2} />
              API Status
            </div>
            <div className="mt-2">
              {socketConnected ? (
                <Badge tone="success" dot>
                  Connected
                </Badge>
              ) : (
                <Badge tone="danger" dot>
                  Disconnected
                </Badge>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-app-borderSoft bg-app-bg p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-app-muted">
              <Users className="h-3.5 w-3.5" strokeWidth={2} />
              Total Session
            </div>
            <p className="mt-2 text-2xl font-bold text-app-text">{counts.total}</p>
          </div>

          <div className="rounded-xl border border-app-borderSoft bg-app-bg p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-app-muted">
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2} />
              Session Aktif
            </div>
            <p className="mt-2 text-2xl font-bold text-brand-green">
              {counts.connected}
            </p>
          </div>

          <div className="rounded-xl border border-app-borderSoft bg-app-bg p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-app-muted">
              <QrCode className="h-3.5 w-3.5" strokeWidth={2} />
              Menunggu QR
            </div>
            <p className="mt-2 text-2xl font-bold text-amber-600">{counts.qr}</p>
          </div>

          <div className="rounded-xl border border-app-borderSoft bg-app-bg p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-app-muted">
              <WifiOff className="h-3.5 w-3.5" strokeWidth={2} />
              Session Terputus
            </div>
            <p className="mt-2 text-2xl font-bold text-red-500">
              {counts.disconnected}
            </p>
          </div>

          <div className="rounded-xl border border-app-borderSoft bg-app-bg p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-app-muted">
              <Clock className="h-3.5 w-3.5" strokeWidth={2} />
              Terakhir Diperbarui
            </div>
            <p className="mt-2 text-sm font-semibold text-app-text">
              {lastUpdate.toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </p>
            <p className="mt-0.5 text-[11px] text-app-placeholder">
              {lastUpdate.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50">
            <Lightbulb className="h-5 w-5 text-amber-600" strokeWidth={2} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-app-text">Tips Penggunaan</h3>
            <p className="mt-1 text-sm text-app-muted">
              Pantau semua session WhatsApp Anda di menu{' '}
              <strong className="text-app-text">Sessions</strong>, dan coba kirim
              pesan test dari menu{' '}
              <strong className="text-app-text">Test Message</strong>. Status API di
              header akan otomatis ter-update mengikuti koneksi socket.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-app-muted">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-app-bg px-2.5 py-1">
                <Smartphone className="h-3.5 w-3.5" strokeWidth={2} />
                Multi-device
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-app-bg px-2.5 py-1">
                <Activity className="h-3.5 w-3.5" strokeWidth={2} />
                Realtime via socket
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-app-bg px-2.5 py-1">
                <ServerCog className="h-3.5 w-3.5" strokeWidth={2} />
                v1.0.0
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
