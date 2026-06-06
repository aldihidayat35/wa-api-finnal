export default function QRModal({ open, onClose, qr, sessionId }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Scan QR WhatsApp</h2>
            <p className="text-sm text-gray-500">
              Session: <span className="font-mono">{sessionId}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex min-h-[260px] items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 p-4">
          {qr ? (
            <img src={qr} alt="QR Code" className="h-64 w-64" />
          ) : (
            <p className="text-sm text-gray-500">QR belum tersedia, tunggu sebentar...</p>
          )}
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Buka WhatsApp di HP → Setelan → Perangkat Tertaut → Tautkan Perangkat.
        </p>

        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
