const STATUS_STYLES = {
  connected: 'bg-green-100 text-green-800 ring-green-200',
  connecting: 'bg-blue-100 text-blue-800 ring-blue-200',
  qr: 'bg-yellow-100 text-yellow-800 ring-yellow-200',
  disconnected: 'bg-red-100 text-red-800 ring-red-200',
  logged_out: 'bg-gray-200 text-gray-700 ring-gray-300',
}

const STATUS_LABELS = {
  connected: 'Connected',
  connecting: 'Connecting',
  qr: 'Waiting QR',
  disconnected: 'Disconnected',
  logged_out: 'Logged Out',
}

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || 'bg-gray-100 text-gray-700 ring-gray-200'
  const label = STATUS_LABELS[status] || status || 'Unknown'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style}`}
    >
      {label}
    </span>
  )
}
