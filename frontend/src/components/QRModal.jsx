import { X } from 'lucide-react'
import Button from './ui/Button'

export default function QRModal({ open, onClose, qr, sessionId }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-card">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-base font-bold text-app-text">Scan QR WhatsApp</h2>
            <p className="mt-0.5 text-sm text-app-muted">
              Session: <span className="font-mono text-app-text">{sessionId}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-app-muted transition hover:bg-app-bg hover:text-app-text"
            aria-label="Close"
          >
            <X className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>

        <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-dashed border-app-border bg-app-bg p-4">
          {qr ? (
            <img src={qr} alt="QR Code" className="h-64 w-64" />
          ) : (
            <p className="text-sm text-app-muted">QR belum tersedia, tunggu sebentar...</p>
          )}
        </div>

        <p className="mt-4 text-xs text-app-muted">
          Buka WhatsApp di HP → <strong>Setelan</strong> →{' '}
          <strong>Perangkat Tertaut</strong> → <strong>Tautkan Perangkat</strong>.
        </p>

        <div className="mt-5 flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </div>
    </div>
  )
}
