// Repository untuk tabel users. Thin wrapper di atas PrismaClient
// agar service/controller tidak import Prisma langsung.
import prisma from '../config/prisma.js'

export const findByUsername = (username) =>
  prisma.user.findUnique({ where: { username } })

export const findById = (id) =>
  prisma.user.findUnique({ where: { id } })
