// Controller untuk autentikasi admin.
// User lookup dari DB, password di-compare bcrypt (hash dari kolom password_hash).
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import * as userRepo from '../repositories/user.repository.js'
import { comparePassword } from '../lib/password.js'
import { successResponse, errorResponse } from '../utils/response.js'

export const login = async (req, res) => {
  const { username, password } = req.body || {}

  if (!username || !password) {
    return errorResponse(res, 'Username dan password wajib diisi.', 400)
  }

  const user = await userRepo.findByUsername(username)
  // Pesan generik agar tidak leak apakah username ada atau tidak.
  const invalidMsg = 'Username atau password salah.'

  if (!user) {
    return errorResponse(res, invalidMsg, 401)
  }

  const ok = await comparePassword(password, user.passwordHash)
  if (!ok) {
    return errorResponse(res, invalidMsg, 401)
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return successResponse(res, 'Login berhasil', {
    token,
    user: { id: user.id, username: user.username, role: user.role },
  })
}
