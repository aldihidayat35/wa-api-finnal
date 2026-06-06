// Middleware: validasi JWT Bearer token.
// Dipakai untuk semua endpoint di bawah /api/sessions dan /api/messages.
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { errorResponse } from '../utils/response.js'

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return errorResponse(res, 'Token tidak ditemukan. Silakan login terlebih dahulu.', 401)
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET)
    req.user = { username: decoded.username }
    next()
  } catch (err) {
    return errorResponse(res, 'Token tidak valid atau sudah kedaluwarsa.', 401)
  }
}
