// Seed admin dari .env. Idempotent: pakai upsert, jadi bisa dijalankan
// berulang tanpa error. Password di-hash bcrypt (rounds 10).
import 'dotenv/config'
import prisma from '../src/config/prisma.js'
import { hashPassword } from '../src/lib/password.js'

const seed = async () => {
  const username = process.env.ADMIN_USERNAME
  const password = process.env.ADMIN_PASSWORD

  if (!username || !password) {
    console.error('[seed] ADMIN_USERNAME/ADMIN_PASSWORD belum di .env')
    process.exit(1)
  }

  const passwordHash = await hashPassword(password)
  const user = await prisma.user.upsert({
    where: { username },
    update: { passwordHash },
    create: { username, passwordHash, role: 'admin' },
  })

  console.log(`[seed] admin upserted: ${user.username} (role=${user.role})`)
}

seed()
  .catch((e) => {
    console.error('[seed] error:', e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
