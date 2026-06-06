// Controller untuk session WhatsApp.
// Metadata (status, phone, timestamps) sekarang dari DB (bukan Map).
import * as baileysService from '../services/baileys.service.js'
import * as sessionRepo from '../repositories/session.repository.js'
import { successResponse, errorResponse } from '../utils/response.js'
import { isValidSessionId } from '../utils/sessionId.js'

// GET /api/sessions -> list semua session dari DB
export const list = async (req, res) => {
  const rows = await sessionRepo.findAll()
  return successResponse(res, 'Berhasil mengambil daftar session', rows)
}

// POST /api/sessions -> buat session baru (DB row + start sock)
export const create = async (req, res) => {
  const { sessionId } = req.body || {}

  if (!sessionId) {
    return errorResponse(res, 'sessionId wajib diisi.', 400)
  }
  if (!isValidSessionId(sessionId)) {
    return errorResponse(
      res,
      'sessionId hanya boleh huruf, angka, dash, dan underscore (maks 50 karakter).',
      400
    )
  }

  const io = req.app.locals.io

  try {
    const { entry, created } = await baileysService.createSession(sessionId, io)
    return successResponse(
      res,
      created ? 'Session berhasil dibuat. Silakan scan QR.' : 'Session sudah ada.',
      {
        sessionId,
        status: entry.status,
        phoneNumber: entry.phoneNumber,
        lastConnectedAt: entry.lastConnectedAt,
        createdAt: entry.createdAt,
      },
      created ? 201 : 200
    )
  } catch (err) {
    return errorResponse(res, `Gagal membuat session: ${err.message}`, 500)
  }
}

// POST /api/sessions/:sessionId/reconnect -> reconnect
export const reconnect = async (req, res) => {
  const { sessionId } = req.params
  const io = req.app.locals.io

  if (!isValidSessionId(sessionId)) {
    return errorResponse(res, 'sessionId tidak valid.', 400)
  }

  try {
    const entry = await baileysService.reconnectSession(sessionId, io)
    return successResponse(
      res,
      'Reconnect dimulai. Silakan tunggu QR atau status connected.',
      { sessionId, status: entry.status }
    )
  } catch (err) {
    return errorResponse(res, `Gagal reconnect: ${err.message}`, 500)
  }
}

// DELETE /api/sessions/:sessionId -> logout & hapus session
export const remove = async (req, res) => {
  const { sessionId } = req.params
  const io = req.app.locals.io

  if (!isValidSessionId(sessionId)) {
    return errorResponse(res, 'sessionId tidak valid.', 400)
  }

  const existed = await baileysService.deleteSession(sessionId, io)
  if (!existed) {
    return successResponse(
      res,
      'Session tidak ditemukan di memori (folder sudah dihapus jika ada).'
    )
  }
  return successResponse(res, 'Session berhasil dihapus.')
}
