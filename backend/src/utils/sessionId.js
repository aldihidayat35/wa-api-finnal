// Validasi sessionId: hanya huruf, angka, dash, underscore. Panjang 1-50.
const SESSION_ID_REGEX = /^[a-zA-Z0-9_-]+$/
const MAX_LENGTH = 50

export const isValidSessionId = (id) => {
  if (typeof id !== 'string') return false
  if (id.length < 1 || id.length > MAX_LENGTH) return false
  return SESSION_ID_REGEX.test(id)
}
