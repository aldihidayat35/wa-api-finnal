import StatusBadge from './StatusBadge'

export default function SessionCard({ session, onShowQR, onReconnect, onDelete }) {
  const canShowQR = session.status === 'qr' && session.qr
  const canReconnect = session.status === 'disconnected' || session.status === 'logged_out'

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-mono text-sm font-semibold text-gray-900">
            {session.sessionId}
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            {session.phoneNumber ? (
              <span>Phone: +{session.phoneNumber}</span>
            ) : (
              <span>Phone: -</span>
            )}
          </p>
          {session.lastConnectedAt && (
            <p className="text-xs text-gray-500">
              Last connected: {new Date(session.lastConnectedAt).toLocaleString('id-ID')}
            </p>
          )}
        </div>
        <StatusBadge status={session.status} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => onShowQR(session)}
          disabled={!canShowQR}
          className="rounded-md bg-yellow-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-yellow-600 disabled:cursor-not-allowed disabled:bg-yellow-300"
        >
          Tampilkan QR
        </button>
        <button
          onClick={() => onReconnect(session.sessionId)}
          disabled={!canReconnect}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          Reconnect
        </button>
        <button
          onClick={() => onDelete(session.sessionId)}
          className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
        >
          Hapus
        </button>
      </div>
    </div>
  )
}
