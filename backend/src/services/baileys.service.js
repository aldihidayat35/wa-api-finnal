// Baileys Service: mengelola multi-session WhatsApp.
//
// State flow:
//   connecting -> (qr) -> qr -> (scan) -> open/connected
//                                    -> (close, !loggedOut) -> disconnected -> (auto-reconnect)
//                                    -> (close, loggedOut) -> logged_out -> hapus folder & Map
//
// Penyimpanan data:
// - `sock` (instance WebSocket) di Map (tidak bisa di DB, tidak serializable).
// - Metadata (status, phone, timestamps, reconnect attempts) di tabel `sessions`.
//   Service tetap simpan copy di entry Map untuk akses cepat + emit realtime yang
//   konsisten dengan state in-memory; tiap perubahan juga di-upsert/update ke DB.
import makeWASocket, {
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore,
  DisconnectReason,
} from '@whiskeysockets/baileys'
import path from 'node:path'
import fs from 'node:fs'
import fsp from 'fs-extra'
import { fileURLToPath } from 'node:url'
import P from 'pino'
import qrcode from 'qrcode'
import * as sessionRepo from '../repositories/session.repository.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Folder tempat Baileys menyimpan creds per session.
// Path absolut supaya tidak bergantung pada CWD.
export const SESSIONS_DIR = path.resolve(__dirname, '..', 'sessions')

// In-memory store untuk sock + cache metadata (sumber utama metadata = DB).
const sessions = new Map()

// Logger (quiet by default, tapi tidak silent supaya error masih kelihatan).
const logger = P({
  level: process.env.BAILEYS_LOG_LEVEL || 'info',
  transport:
    process.env.NODE_ENV === 'production'
      ? undefined
      : { target: 'pino-pretty', options: { colorize: true } },
})

// =========================
// Helpers
// =========================

const clearQrTimer = (entry) => {
  if (entry.qrTimer) {
    clearTimeout(entry.qrTimer)
    entry.qrTimer = null
  }
}

const removeSessionFolder = async (sessionId) => {
  const dir = path.join(SESSIONS_DIR, sessionId)
  try {
    if (await fsp.pathExists(dir)) {
      await fsp.remove(dir)
    }
  } catch (err) {
    logger.error({ err, sessionId }, 'gagal menghapus folder session')
  }
}

// Bungkus DB call agar error tidak crash handler (realtime harus tetap emit).
const safeDb = (promise, label) =>
  promise.catch((err) => logger.error({ err, label }, 'DB sync error'))

// =========================
// Connection handler
// =========================

const handleConnectionUpdate = async (sessionId, update, io) => {
  const entry = sessions.get(sessionId)
  if (!entry) return

  const { connection, lastDisconnect, qr } = update

  // QR baru diterima
  if (qr) {
    try {
      const qrImage = await qrcode.toDataURL(qr)
      entry.status = 'qr'
      entry.qr = qrImage

      safeDb(sessionRepo.updateStatus(sessionId, 'qr'), 'updateStatus(qr)')

      io.emit('session:qr', {
        sessionId,
        status: 'qr',
        qr: qrImage,
      })

      // Auto-clear QR dari state setelah 60 detik (QR Baileys biasanya expire ~60s).
      clearQrTimer(entry)
      entry.qrTimer = setTimeout(() => {
        const e = sessions.get(sessionId)
        if (e && e.status === 'qr') {
          e.qr = null
        }
      }, 60_000)

      logger.info({ sessionId }, 'QR baru tersedia')
    } catch (err) {
      logger.error({ err, sessionId }, 'gagal generate QR image')
    }
  }

  // Koneksi berhasil terbuka
  if (connection === 'open') {
    clearQrTimer(entry)
    entry.status = 'connected'
    entry.lastConnectedAt = new Date()
    entry.reconnectAttempts = 0

    // sock.user.id format: "6281234567890:123@s.whatsapp.net"
    try {
      const userId = entry.sock?.user?.id
      if (userId) {
        entry.phoneNumber = userId.split(':')[0].split('@')[0]
      }
    } catch {
      // Abaikan — phoneNumber tetap null
    }

    safeDb(
      sessionRepo
        .findBySessionId(sessionId)
        .then((row) =>
          sessionRepo.upsert({
            sessionId,
            status: 'connected',
            phoneNumber: entry.phoneNumber,
          }).then(() =>
            sessionRepo.updateLastConnectedAt(sessionId, entry.lastConnectedAt)
          )
        )
        .then(() => sessionRepo.updateReconnectAttempts(sessionId, 0)),
      'updateConnected'
    )

    io.emit('session:connected', {
      sessionId,
      status: 'connected',
      phoneNumber: entry.phoneNumber,
      lastConnectedAt: entry.lastConnectedAt.toISOString(),
    })

    logger.info(
      { sessionId, phoneNumber: entry.phoneNumber },
      'session connected'
    )
  }

  // Koneksi tertutup
  if (connection === 'close') {
    const statusCode = lastDisconnect?.error?.output?.statusCode
    const isLoggedOut = statusCode === DisconnectReason.loggedOut

    clearQrTimer(entry)
    entry.qr = null

    if (isLoggedOut) {
      // User logout dari HP -> hapus credential & folder, bersihkan dari Map & DB.
      entry.status = 'logged_out'
      try {
        if (entry.sock) {
          await entry.sock.logout().catch(() => {})
          entry.sock.end(undefined)
        }
      } catch {
        // Abaikan
      }
      sessions.delete(sessionId)
      await removeSessionFolder(sessionId)
      safeDb(sessionRepo.remove(sessionId), 'remove(logged_out)')

      io.emit('session:logged_out', {
        sessionId,
        status: 'logged_out',
      })

      logger.warn({ sessionId }, 'session logged out, credential dihapus')
    } else {
      // Disconnect biasa (koneksi putus, restart WA, dll) -> auto-reconnect dengan backoff.
      entry.status = 'disconnected'
      safeDb(sessionRepo.updateStatus(sessionId, 'disconnected'), 'updateStatus(disconnected)')

      io.emit('session:disconnected', {
        sessionId,
        status: 'disconnected',
        reason: statusCode,
      })
      logger.info({ sessionId, statusCode }, 'session disconnected')

      // Cegah infinite loop: maksimal 5 attempts, delay 3s × attempt.
      entry.reconnectAttempts = (entry.reconnectAttempts || 0) + 1
      safeDb(
        sessionRepo.updateReconnectAttempts(sessionId, entry.reconnectAttempts),
        'updateReconnectAttempts'
      )
      if (entry.reconnectAttempts <= 5) {
        const delay = 3000 * entry.reconnectAttempts
        logger.info(
          { sessionId, attempt: entry.reconnectAttempts, delay },
          'auto-reconnect terjadwal'
        )
        setTimeout(() => {
          if (sessions.has(sessionId)) {
            startSock(sessionId, io).catch((err) =>
              logger.error({ err, sessionId }, 'auto-reconnect gagal')
            )
          }
        }, delay)
      } else {
        logger.warn(
          { sessionId },
          'auto-reconnect dihentikan setelah 5 attempts, gunakan endpoint /reconnect'
        )
      }
    }
  }
}

// =========================
// Start socket
// =========================

const startSock = async (sessionId, io) => {
  const sessionDir = path.join(SESSIONS_DIR, sessionId)

  // Pastikan folder ada
  await fsp.ensureDir(sessionDir)

  const { state, saveCreds } = await useMultiFileAuthState(sessionDir)
  const { version, isLatest } = await fetchLatestBaileysVersion()

  logger.debug(
    { sessionId, version: version.join('.'), isLatest },
    'menggunakan WA version'
  )

  const sock = makeWASocket({
    version,
    logger,
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, logger),
    },
    // Tidak pakai browser custom — default sudah cukup untuk QR.
    printQRInTerminal: false,
  })

  // Simpan / update entry di Map
  const existing = sessions.get(sessionId)
  sessions.set(sessionId, {
    sock,
    status: 'connecting',
    qr: null,
    phoneNumber: existing?.phoneNumber || null,
    lastConnectedAt: existing?.lastConnectedAt || null,
    createdAt: existing?.createdAt || new Date(),
    reconnectAttempts: existing?.reconnectAttempts || 0,
    qrTimer: null,
  })

  // Simpan creds setiap update
  sock.ev.on('creds.update', saveCreds)

  // Handle perubahan koneksi
  sock.ev.on('connection.update', (update) =>
    handleConnectionUpdate(sessionId, update, io)
  )

  return sessions.get(sessionId)
}

// =========================
// Public API
// =========================

// Inisialisasi: restore semua session yang punya creds tersimpan di disk.
// Untuk tiap folder dengan creds.json: upsert row DB (default status 'connecting'),
// lalu start sock. Metadata di-update lagi saat event connection pertama.
export const init = async (io) => {
  if (!(await fsp.pathExists(SESSIONS_DIR))) {
    await fsp.ensureDir(SESSIONS_DIR)
    logger.info({ dir: SESSIONS_DIR }, 'folder sessions dibuat')
    return
  }

  const entries = await fsp.readdir(SESSIONS_DIR)
  let restored = 0

  for (const sessionId of entries) {
    const dir = path.join(SESSIONS_DIR, sessionId)
    const stat = await fsp.stat(dir).catch(() => null)
    if (!stat || !stat.isDirectory()) continue

    // Hanya restore folder yang punya creds.json
    const credsFile = path.join(dir, 'creds.json')
    if (!(await fsp.pathExists(credsFile))) continue

    try {
      // Upsert row DB (kalau sudah ada, biarkan status dari DB; kalau belum, default 'connecting')
      const existing = await sessionRepo.findBySessionId(sessionId)
      if (!existing) {
        await sessionRepo.upsert({ sessionId, status: 'connecting' })
      }
      await startSock(sessionId, io)
      restored += 1
      logger.info({ sessionId }, 'session di-restore dari disk')
    } catch (err) {
      logger.error({ err, sessionId }, 'gagal restore session')
    }
  }

  if (restored > 0) {
    logger.info({ restored }, `restored ${restored} session dari disk`)
  }
}

// Buat session baru. Idempotent: kalau sudah ada di Map, return existing.
export const createSession = async (sessionId, io) => {
  if (sessions.has(sessionId)) {
    return { entry: sessions.get(sessionId), created: false }
  }
  // Upsert row DB dulu (default 'connecting'), supaya konsisten
  await sessionRepo.upsert({ sessionId, status: 'connecting' })
  const entry = await startSock(sessionId, io)
  return { entry, created: true }
}

// Hapus session: logout, tutup socket, hapus folder, hapus dari Map, hapus dari DB.
export const deleteSession = async (sessionId, io) => {
  const entry = sessions.get(sessionId)
  if (!entry) {
    // Mungkin folder masih ada di disk walau Map sudah bersih
    await removeSessionFolder(sessionId)
    await sessionRepo.remove(sessionId).catch((err) => {
      // Row mungkin tidak ada di DB, abaikan P2025 (record not found)
      if (err.code !== 'P2025') throw err
    })
    return false
  }

  clearQrTimer(entry)

  try {
    if (entry.sock) {
      await entry.sock.logout().catch(() => {})
      entry.sock.end(undefined)
    }
  } catch {
    // Abaikan — best effort
  }

  sessions.delete(sessionId)
  await removeSessionFolder(sessionId)
  await sessionRepo.remove(sessionId).catch((err) => {
    if (err.code !== 'P2025') throw err
  })

  io.emit('session:logged_out', {
    sessionId,
    status: 'logged_out',
  })

  return true
}

// Reconnect session: cocok untuk status 'disconnected' atau 'logged_out' (jika creds masih ada).
export const reconnectSession = async (sessionId, io) => {
  const existing = sessions.get(sessionId)
  if (existing) {
    clearQrTimer(existing)
    try {
      if (existing.sock) existing.sock.end(undefined)
    } catch {
      // Abaikan
    }
    sessions.delete(sessionId)
  }

  // Pastikan row DB ada (kalau sebelumnya di-delete, buat ulang)
  await sessionRepo.upsert({ sessionId, status: 'connecting' })

  return startSock(sessionId, io)
}

// Ambil entry lengkap (sock + metadata) untuk controller message.
export const getSession = (sessionId) => {
  const entry = sessions.get(sessionId)
  if (!entry) return null
  return {
    sock: entry.sock,
    sessionId,
    status: entry.status,
    phoneNumber: entry.phoneNumber,
    lastConnectedAt: entry.lastConnectedAt ? entry.lastConnectedAt.toISOString() : null,
    createdAt: entry.createdAt ? entry.createdAt.toISOString() : null,
  }
}
