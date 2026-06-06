// Normalisasi nomor HP → string digit saja, tanpa +, spasi, strip, kurung, atau dot.
export const normalizePhoneNumber = (input) => {
  if (typeof input !== 'string') return ''
  return input.replace(/[^0-9]/g, '')
}

// Konversi digit ke JID WhatsApp.
// Contoh: "6281234567890" -> "6281234567890@s.whatsapp.net"
export const toJid = (normalizedNumber) => {
  return `${normalizedNumber}@s.whatsapp.net`
}

// Gabungan: input user → JID siap pakai.
export const phoneToJid = (input) => {
  const normalized = normalizePhoneNumber(input)
  if (!normalized) return null
  return toJid(normalized)
}
