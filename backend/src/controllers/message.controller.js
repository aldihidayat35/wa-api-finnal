// Controller untuk test kirim pesan teks.
import * as baileysService from '../services/baileys.service.js'
import { successResponse, errorResponse } from '../utils/response.js'
import { isValidSessionId } from '../utils/sessionId.js'
import { phoneToJid } from '../utils/phone.js'

// POST /api/messages/send-test
// Body: { sessionId, number, message }
export const sendTest = async (req, res) => {
  const { sessionId, number, message } = req.body || {}

  if (!sessionId) return errorResponse(res, 'sessionId wajib diisi.', 400)
  if (!isValidSessionId(sessionId)) {
    return errorResponse(res, 'sessionId tidak valid.', 400)
  }
  if (!number || typeof number !== 'string') {
    return errorResponse(res, 'Nomor tujuan wajib diisi.', 400)
  }
  if (!message || typeof message !== 'string' || !message.trim()) {
    return errorResponse(res, 'Pesan wajib diisi.', 400)
  }

  const session = baileysService.getSession(sessionId)
  if (!session) {
    return errorResponse(res, `Session '${sessionId}' tidak ditemukan.`, 404)
  }
  if (session.status !== 'connected') {
    return errorResponse(
      res,
      `Session '${sessionId}' belum connected (saat ini: ${session.status}). Tidak bisa kirim pesan.`,
      400
    )
  }

  const jid = phoneToJid(number)
  if (!jid) {
    return errorResponse(res, 'Nomor tujuan tidak valid.', 400)
  }

  try {
    await session.sock.sendMessage(jid, { text: message })
    return successResponse(res, 'Pesan berhasil dikirim', {
      sessionId,
      to: jid,
    })
  } catch (err) {
    return errorResponse(res, `Gagal mengirim pesan: ${err.message}`, 500)
  }
}
