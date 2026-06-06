// Singleton PrismaClient. Disimpan di globalThis saat dev agar
// hot-reload (nodemon) tidak membuat koneksi baru tiap restart.
import { PrismaClient } from '@prisma/client'

const prisma =
  globalThis.__prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalThis.__prisma = prisma
}

export default prisma
