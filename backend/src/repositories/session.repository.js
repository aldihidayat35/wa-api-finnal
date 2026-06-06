// Repository untuk tabel sessions. Field phoneNumber optional,
// pakai spread `...(phoneNumber && ...)` agar tidak overwrite dengan null
// saat update status tanpa membawa phone.
import prisma from '../config/prisma.js'

export const findBySessionId = (sessionId) =>
  prisma.session.findUnique({ where: { sessionId } })

export const findAll = () =>
  prisma.session.findMany({ orderBy: { createdAt: 'desc' } })

export const upsert = ({ sessionId, status, phoneNumber = null }) =>
  prisma.session.upsert({
    where: { sessionId },
    update: { status, ...(phoneNumber !== null && { phoneNumber }) },
    create: { sessionId, status, phoneNumber },
  })

export const updateStatus = (sessionId, status) =>
  prisma.session.update({ where: { sessionId }, data: { status } })

export const updatePhoneNumber = (sessionId, phoneNumber) =>
  prisma.session.update({ where: { sessionId }, data: { phoneNumber } })

export const updateLastConnectedAt = (sessionId, lastConnectedAt) =>
  prisma.session.update({ where: { sessionId }, data: { lastConnectedAt } })

export const updateReconnectAttempts = (sessionId, reconnectAttempts) =>
  prisma.session.update({
    where: { sessionId },
    data: { reconnectAttempts },
  })

export const remove = (sessionId) =>
  prisma.session.delete({ where: { sessionId } })
