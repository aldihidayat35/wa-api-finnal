import { QrCode, RotateCw, Trash2, Phone } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import StatusBadge from './StatusBadge'

export default function SessionCard({ session, onShowQR, onReconnect, onDelete }) {
  const canShowQR = session.status === 'qr' && session.qr
  const canReconnect = session.status === 'disconnected' || session.status === 'logged_out'

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-mono text-sm font-semibold text-app-text">
            {session.sessionId}
          </h3>
          <div className="mt-2 space-y-1">
            <p className="flex items-center gap-1.5 text-xs text-app-muted">
              <Phone className="h-3.5 w-3.5" strokeWidth={2} />
              {session.phoneNumber ? `+${session.phoneNumber}` : 'Nomor belum terhubung'}
            </p>
            {session.lastConnectedAt && (
              <p className="text-xs text-app-muted">
                Terakhir terhubung:{' '}
                <span className="text-app-text">
                  {new Date(session.lastConnectedAt).toLocaleString('id-ID')}
                </span>
              </p>
            )}
          </div>
        </div>
        <StatusBadge status={session.status} />
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-app-borderSoft pt-4">
        <Button
          variant="secondary"
          onClick={() => onShowQR(session)}
          disabled={!canShowQR}
          className="px-3 py-1.5 text-xs"
        >
          <QrCode className="h-3.5 w-3.5" strokeWidth={2} />
          Tampilkan QR
        </Button>
        <Button
          variant="primary"
          onClick={() => onReconnect(session.sessionId)}
          disabled={!canReconnect}
          className="px-3 py-1.5 text-xs"
        >
          <RotateCw className="h-3.5 w-3.5" strokeWidth={2} />
          Reconnect
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(session.sessionId)}
          className="px-3 py-1.5 text-xs"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
          Hapus
        </Button>
      </div>
    </Card>
  )
}
