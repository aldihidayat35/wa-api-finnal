import { useEffect, useState } from 'react'
import { Bell, BellOff, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import socket from '../socket/socket'
import { removeToken } from '../utils/auth'

export default function Header() {
  const navigate = useNavigate()
  const [connected, setConnected] = useState(socket.connected)

  useEffect(() => {
    const onConnect = () => setConnected(true)
    const onDisconnect = () => setConnected(false)
    socket.on('connect', onConnect)
    socket.on('disconnect', onDisconnect)
    return () => {
      socket.off('connect', onConnect)
      socket.off('disconnect', onDisconnect)
    }
  }, [])

  const handleLogout = () => {
    removeToken()
    navigate('/login', { replace: true })
  }

  return (
    <header className="flex h-[72px] items-center justify-between border-b border-app-border bg-white px-6">
      <div>
        <h1 className="text-base font-bold text-app-text">Dashboard Overview</h1>
        <p className="mt-0.5 text-xs text-app-muted">
          Ringkasan aktivitas & status sistem WhatsApp API
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
            connected
              ? 'border-green-100 bg-green-50 text-green-700'
              : 'border-red-100 bg-red-50 text-red-700'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              connected ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
          API Status: {connected ? 'Connected' : 'Disconnected'}
        </span>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-app-border bg-white text-app-muted transition hover:bg-app-bg hover:text-app-text"
          aria-label="Notifications"
        >
          {connected ? (
            <Bell className="h-[18px] w-[18px]" strokeWidth={2} />
          ) : (
            <BellOff className="h-[18px] w-[18px]" strokeWidth={2} />
          )}
        </button>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
        >
          <LogOut className="h-[16px] w-[16px]" strokeWidth={2} />
          Logout
        </button>
      </div>
    </header>
  )
}
