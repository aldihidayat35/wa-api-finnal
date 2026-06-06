// Load & validasi environment variables.
// Dipanggil dari server.js (top-of-file: import 'dotenv/config').
import 'dotenv/config'

const required = [
  'PORT',
  'CLIENT_URL',
  'JWT_SECRET',
  'DATABASE_URL',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD',
]

for (const key of required) {
  if (!process.env[key]) {
    console.error(`[env] Missing required env var: ${key}`)
    process.exit(1)
  }
}

export const env = {
  PORT: Number(process.env.PORT),
  CLIENT_URL: process.env.CLIENT_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  DATABASE_URL: process.env.DATABASE_URL,
  ADMIN_USERNAME: process.env.ADMIN_USERNAME,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
}
