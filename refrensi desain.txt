# DESAIN.md — Design System WA API Manager

Dokumen ini menjadi pedoman utama untuk Claude Code agar seluruh tampilan aplikasi **WA API Manager** konsisten mengikuti tema pada referensi gambar: dashboard modern, bersih, profesional, dominan putih, hijau WhatsApp, aksen teal gelap, rounded corner, soft shadow, dan layout admin yang rapi.

> Gunakan file ini sebagai konteks wajib setiap kali membuat, mengubah, atau memperbaiki UI. Di Claude Code, panggil dengan: `@desain.md`.

---

## 1. Identitas Visual

Aplikasi ini adalah sistem manajemen pesan WhatsApp Business API. Nuansa desain harus terasa:

- Profesional dan modern.
- Ringan, bersih, dan tidak ramai.
- Mirip dashboard SaaS premium.
- Berbasis komponen reusable.
- Fokus pada keterbacaan data, chat, status, dan aktivitas sistem.

Hindari desain yang terlalu ramai, terlalu banyak warna, terlalu banyak gradasi, shadow berlebihan, atau elemen dekoratif yang tidak perlu.

---

## 2. Prinsip Desain Utama

1. **Clean SaaS Dashboard**  
   Gunakan banyak ruang kosong, border tipis, card putih, dan background abu-abu sangat muda.

2. **WhatsApp Inspired, Not WhatsApp Clone**  
   Gunakan warna hijau sebagai aksen utama, tetapi tetap buat tampilan seperti aplikasi manajemen profesional.

3. **Consistent Component System**  
   Semua tombol, input, card, badge, tabel, list, dan panel harus menggunakan style yang sama.

4. **Rounded + Soft**  
   Komponen menggunakan sudut membulat sedang, border halus, dan shadow ringan.

5. **Readable First**  
   Ukuran font, jarak, dan kontras harus nyaman dibaca di dashboard.

---

## 3. Palet Warna

Gunakan warna berikut sebagai token utama. Jangan membuat warna baru sembarangan kecuali benar-benar diperlukan.

### Brand / Primary

| Nama | Hex | Kegunaan |
|---|---:|---|
| Primary Green | `#10B981` | Tombol utama, badge connected, aksen aktif |
| Primary Dark | `#059669` | Hover tombol utama, highlight sidebar |
| Success | `#22C55E` | Status sukses/connected |
| Success Soft | `#DCFCE7` | Background badge sukses |

### Dark Teal / Sidebar

| Nama | Hex | Kegunaan |
|---|---:|---|
| Teal Dark | `#0F2D3A` | Sidebar utama |
| Teal Deep | `#082833` | Sidebar gradient gelap |
| Teal Black | `#05202A` | Area paling gelap/sidebar hover |

### Neutral / Surface

| Nama | Hex | Kegunaan |
|---|---:|---|
| Background | `#F7F9FB` | Background halaman |
| Surface | `#FFFFFF` | Card, panel, modal |
| Border | `#E5E7EB` | Border card/input |
| Border Soft | `#EEF2F7` | Border sangat halus |
| Text Primary | `#111827` | Judul dan teks utama |
| Text Secondary | `#667085` | Subtitle, meta, timestamp |
| Text Muted | `#98A2B3` | Placeholder, teks kecil |

### State Colors

| Nama | Hex | Kegunaan |
|---|---:|---|
| Danger | `#EF4444` | Error, gagal, hapus |
| Danger Soft | `#FEE2E2` | Badge error |
| Warning | `#F59E0B` | Pending, perhatian |
| Warning Soft | `#FEF3C7` | Badge pending |
| Info | `#3B82F6` | Informasi |
| Info Soft | `#DBEAFE` | Badge info |

---

## 4. Typography

Gunakan font utama:

```css
font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Skala Font

| Elemen | Size | Weight | Keterangan |
|---|---:|---:|---|
| Page Title | 24px | 700 | Judul halaman seperti “Message Center” |
| Section Title | 16px | 700 | Judul card/panel |
| Card Title | 14px | 600 | Judul kecil pada card |
| Body | 14px | 400–500 | Teks utama |
| Small Text | 12px | 400–500 | Timestamp, meta, label |
| Badge | 11–12px | 600 | Status kecil |

Aturan:

- Jangan gunakan terlalu banyak variasi ukuran font.
- Gunakan font weight `600` untuk label penting.
- Gunakan `Text Secondary` untuk deskripsi dan meta.
- Timestamp pada chat/list menggunakan ukuran kecil dan warna muted.

---

## 5. Radius, Shadow, dan Border

### Border Radius

| Token | Value | Kegunaan |
|---|---:|---|
| `rounded-sm` | 6px | Badge kecil |
| `rounded-md` | 8px | Input, button kecil |
| `rounded-lg` | 12px | Card kecil, chat bubble |
| `rounded-xl` | 16px | Panel besar |
| `rounded-2xl` | 20px | Container utama/modal |

### Shadow

Gunakan shadow ringan saja.

```css
--shadow-soft: 0 4px 16px rgba(15, 23, 42, 0.06);
--shadow-card: 0 8px 24px rgba(15, 23, 42, 0.08);
```

Aturan:

- Card utama cukup pakai border + shadow sangat halus.
- Jangan gunakan shadow hitam pekat.
- Jangan gunakan efek glow berlebihan.

---

## 6. Struktur Layout Utama

Layout aplikasi harus menggunakan pola:

```txt
┌─────────────────────────────────────────────────────┐
│ Header / Topbar                                      │
├──────────────┬───────────────────────┬──────────────┤
│ Sidebar      │ Area Konten Utama      │ Detail Panel  │
│              │                        │ optional      │
└──────────────┴───────────────────────┴──────────────┘
```

### Ukuran Layout Desktop

- Sidebar: `260px`.
- Header: `72px`.
- Main content padding: `24px`.
- Card gap: `16px` sampai `24px`.
- Detail panel chat: `300px` sampai `360px`.

### Background Layout

- Body/background halaman: `#F7F9FB`.
- Card dan panel: `#FFFFFF`.
- Border antar panel: `#E5E7EB`.

---

## 7. Sidebar

Sidebar adalah elemen identitas utama. Gunakan background dark teal.

### Style Sidebar

```tsx
<aside className="w-64 min-h-screen bg-[#0F2D3A] text-white border-r border-white/10">
```

Boleh menggunakan gradasi halus:

```tsx
className="bg-gradient-to-b from-[#0F2D3A] to-[#05202A]"
```

### Logo Area

- Logo/icon WhatsApp dalam lingkaran hijau.
- Nama aplikasi: `WA API` atau `WA API MANAGER`.
- Subtitle kecil: `Sistem manajemen pesan WhatsApp Business API`.

### Menu Item

Default:

```tsx
className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white"
```

Active:

```tsx
className="bg-[#10B981] text-white shadow-sm"
```

Aturan:

- Icon ukuran `18px` sampai `20px`.
- Jarak antar menu `6px` sampai `8px`.
- Menu aktif harus jelas tetapi tidak berlebihan.
- Logout berada di bagian bawah sidebar.

---

## 8. Header / Topbar

Header harus simpel dan fungsional.

### Isi Header

- Tombol hamburger/sidebar toggle.
- Judul halaman besar.
- Subtitle halaman pendek.
- API status badge.
- Notification icon.
- User profile dropdown.

### Style Header

```tsx
<header className="h-[72px] bg-white border-b border-[#E5E7EB] px-6 flex items-center justify-between">
```

### API Status Badge

```tsx
<span className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
  <span className="h-2 w-2 rounded-full bg-green-500" />
  API Status: Connected
</span>
```

---

## 9. Card dan Panel

Semua panel menggunakan style dasar berikut:

```tsx
className="rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_4px_16px_rgba(15,23,42,0.06)]"
```

### Header Card

```tsx
<div className="flex items-center justify-between border-b border-[#EEF2F7] px-5 py-4">
  <h3 className="text-sm font-bold text-[#111827]">Judul Card</h3>
</div>
```

### Body Card

```tsx
<div className="p-5">
  {/* content */}
</div>
```

Aturan:

- Gunakan padding `16px–20px`.
- Gunakan border tipis, bukan background gelap.
- Card tidak boleh terlalu penuh.

---

## 10. Button

### Primary Button

```tsx
<button className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#059669] disabled:cursor-not-allowed disabled:opacity-60">
  Tombol Utama
</button>
```

### Secondary Button

```tsx
<button className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-sm font-semibold text-[#111827] transition hover:bg-[#F7F9FB]">
  Tombol Sekunder
</button>
```

### Danger Button

```tsx
<button className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EF4444] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600">
  Hapus
</button>
```

Aturan:

- Jangan gunakan tombol dengan warna acak.
- Tombol utama hanya untuk aksi utama halaman.
- Icon button berbentuk kotak rounded atau lingkaran dengan border halus.

---

## 11. Input, Search, Select, dan Textarea

### Input Default

```tsx
<input className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] outline-none transition placeholder:text-[#98A2B3] focus:border-[#10B981] focus:ring-4 focus:ring-green-100" />
```

### Search Input

```tsx
<div className="relative">
  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
  <input className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-9 pr-3 text-sm outline-none focus:border-[#10B981] focus:ring-4 focus:ring-green-100" placeholder="Cari nomor atau nama..." />
</div>
```

Aturan:

- Focus state harus hijau lembut.
- Placeholder menggunakan warna muted.
- Input jangan terlalu tinggi.

---

## 12. Badge / Status

Gunakan badge kecil, rounded, dan soft background.

### Connected

```tsx
<span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
  Connected
</span>
```

### Disconnected

```tsx
<span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
  Disconnected
</span>
```

### Pending

```tsx
<span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
  Pending
</span>
```

---

## 13. Message Center Layout

Message Center adalah halaman inti. Gunakan 3 kolom:

```txt
Daftar Chat | Area Percakapan | Detail Kontak
```

### Grid Desktop

```tsx
<div className="grid h-[calc(100vh-104px)] grid-cols-[320px_1fr_340px] gap-4">
```

### Kolom Daftar Chat

- Panel putih rounded.
- Header: `Daftar Chat` + menu titik tiga.
- Search input.
- Filter dropdown.
- List kontak dengan avatar, nama, preview pesan, waktu, unread badge.

Chat item default:

```tsx
<div className="flex cursor-pointer gap-3 rounded-xl px-3 py-3 transition hover:bg-[#F7F9FB]">
```

Chat item active:

```tsx
className="bg-green-50 border border-green-100"
```

Unread badge:

```tsx
<span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#10B981] px-1.5 text-[11px] font-bold text-white">2</span>
```

### Area Percakapan

Panel percakapan harus memiliki:

- Header kontak.
- Status connected.
- Tombol call/video/more.
- Body chat dengan background putih/abu lembut.
- Chat bubble masuk dan keluar.
- Composer input di bawah.

Chat bubble masuk:

```tsx
<div className="max-w-[70%] rounded-2xl rounded-tl-md border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#111827] shadow-sm">
```

Chat bubble keluar:

```tsx
<div className="ml-auto max-w-[70%] rounded-2xl rounded-tr-md bg-green-50 px-4 py-3 text-sm text-[#111827] border border-green-100">
```

Composer:

```tsx
<div className="border-t border-[#EEF2F7] bg-white p-4">
  <div className="flex items-center gap-3">
    <input className="h-11 flex-1 rounded-xl border border-[#E5E7EB] px-4 text-sm outline-none focus:border-[#10B981] focus:ring-4 focus:ring-green-100" placeholder="Ketik pesan..." />
    <button className="h-11 w-11 rounded-xl bg-[#10B981] text-white hover:bg-[#059669]">
      {/* send icon */}
    </button>
  </div>
</div>
```

### Detail Kontak

Panel detail kontak berisi:

- Avatar dan nomor kontak.
- Negara/lokasi kecil.
- Session dan status.
- Statistik: pesan masuk, pesan keluar, media, belum dibaca.
- Riwayat media.
- Aktivitas sistem.

Gunakan card kecil grid 2 kolom untuk statistik.

```tsx
<div className="grid grid-cols-2 gap-3">
  <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
    <p className="text-xs text-[#667085]">Pesan Masuk</p>
    <p className="mt-1 text-2xl font-bold text-[#111827]">128</p>
  </div>
</div>
```

---

## 14. Media Card

Untuk gambar, video, dokumen, dan audio di chat, gunakan card kecil dengan preview dan metadata.

### File / Document Card

```tsx
<div className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-3">
  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-500 text-xs font-bold text-white">PDF</div>
  <div className="min-w-0 flex-1">
    <p className="truncate text-sm font-semibold text-[#111827]">proposal.pdf</p>
    <p className="text-xs text-[#667085]">PDF • 1.8 MB • 5 halaman</p>
  </div>
</div>
```

### Video Card

- Gunakan thumbnail dengan overlay play icon.
- Durasi di kanan bawah.
- Jangan membuat player terlalu besar di chat.

### Audio Card

- Icon mic hijau.
- Waveform sederhana.
- Durasi kecil.

---

## 15. Tabel dan Data List

Tabel harus ringan dan tidak terlalu padat.

```tsx
<table className="w-full text-sm">
  <thead className="bg-[#F7F9FB] text-xs font-semibold uppercase text-[#667085]">
  </thead>
  <tbody className="divide-y divide-[#EEF2F7]">
  </tbody>
</table>
```

Aturan:

- Header tabel background abu muda.
- Row hover `#F7F9FB`.
- Gunakan badge untuk status.
- Action button kecil dengan icon.

---

## 16. Icon

Gunakan icon outline seperti `lucide-react`.

Rekomendasi icon:

- Dashboard: `LayoutDashboard`
- Sessions: `Users` atau `QrCode`
- Message Center: `MessageCircle`
- Message Logs: `FileText`
- Media Library: `Image`
- Kontak: `UserRound`
- Pengaturan: `Settings`
- Logout: `LogOut`
- Kirim: `Send`
- Upload: `Upload`
- Download: `Download`

Aturan icon:

- Ukuran umum: `18px` atau `20px`.
- Stroke width: `1.75` sampai `2`.
- Jangan campur icon solid, 3D, emoji berlebihan, atau ilustrasi random.

---

## 17. Tailwind Theme Extension

Tambahkan token berikut pada `tailwind.config.js` jika project menggunakan Tailwind.

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#10B981',
          dark: '#059669',
        },
        teal: {
          dark: '#0F2D3A',
          deep: '#082833',
          black: '#05202A',
        },
        app: {
          bg: '#F7F9FB',
          surface: '#FFFFFF',
          border: '#E5E7EB',
          borderSoft: '#EEF2F7',
          text: '#111827',
          muted: '#667085',
          placeholder: '#98A2B3',
        },
      },
      boxShadow: {
        soft: '0 4px 16px rgba(15, 23, 42, 0.06)',
        card: '0 8px 24px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '20px',
      },
    },
  },
  plugins: [],
};
```

---

## 18. Struktur Komponen React yang Disarankan

Gunakan struktur yang rapi agar desain konsisten.

```txt
src/
├─ components/
│  ├─ layout/
│  │  ├─ AppLayout.tsx
│  │  ├─ Sidebar.tsx
│  │  ├─ Header.tsx
│  │  └─ Footer.tsx
│  ├─ ui/
│  │  ├─ Button.tsx
│  │  ├─ Input.tsx
│  │  ├─ Card.tsx
│  │  ├─ Badge.tsx
│  │  ├─ Avatar.tsx
│  │  ├─ IconButton.tsx
│  │  └─ EmptyState.tsx
│  └─ chat/
│     ├─ ChatList.tsx
│     ├─ ChatItem.tsx
│     ├─ ChatWindow.tsx
│     ├─ ChatBubble.tsx
│     ├─ MessageComposer.tsx
│     ├─ MediaMessageCard.tsx
│     └─ ContactDetailPanel.tsx
├─ pages/
│  ├─ Dashboard.tsx
│  ├─ Sessions.tsx
│  ├─ MessageCenter.tsx
│  ├─ MessageLogs.tsx
│  ├─ MediaLibrary.tsx
│  ├─ Contacts.tsx
│  └─ Settings.tsx
└─ styles/
   └─ globals.css
```

---

## 19. Reusable Class Pattern

Gunakan class pattern ini agar konsisten.

### Page Wrapper

```tsx
<div className="min-h-screen bg-app-bg text-app-text">
```

### Panel

```tsx
<div className="rounded-2xl border border-app-border bg-white shadow-soft">
```

### Section Header

```tsx
<div className="flex items-center justify-between border-b border-app-borderSoft px-5 py-4">
```

### Muted Text

```tsx
<p className="text-sm text-app-muted">
```

### Active Nav

```tsx
className="bg-brand-green text-white"
```

---

## 20. Responsive Rules

### Desktop

- Gunakan 3 kolom untuk Message Center.
- Detail panel tampil di kanan.
- Sidebar selalu tampil.

### Tablet

- Sidebar boleh collapse.
- Detail panel bisa pindah ke bawah atau drawer.
- Chat list dan chat window tetap prioritas.

### Mobile

- Tampilkan satu panel per layar.
- Daftar chat → klik → masuk chat window.
- Detail kontak tampil sebagai bottom sheet/drawer.
- Sidebar menjadi drawer.

Gunakan breakpoint:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 21. Empty State, Loading, dan Error

### Empty State

- Gunakan icon outline besar 40–48px.
- Teks judul pendek.
- Deskripsi kecil warna muted.
- Tombol aksi opsional.

### Loading

- Gunakan skeleton abu muda.
- Jangan gunakan spinner besar di semua tempat.
- Untuk chat/list, gunakan skeleton row.

### Error

- Gunakan card/panel dengan border merah soft.
- Pesan error harus jelas dan singkat.
- Sediakan tombol retry jika perlu.

---

## 22. Do and Don't

### Do

- Gunakan warna primary hijau `#10B981` secara konsisten.
- Gunakan sidebar dark teal.
- Gunakan card putih + border halus.
- Gunakan radius besar dan shadow lembut.
- Gunakan icon outline konsisten.
- Gunakan spacing rapi.
- Gunakan komponen reusable.

### Don't

- Jangan membuat desain terlalu ramai.
- Jangan menggunakan banyak warna neon.
- Jangan menggunakan background gradient pada semua card.
- Jangan membuat shadow terlalu tebal.
- Jangan mencampur banyak jenis font.
- Jangan menggunakan emoji berlebihan pada UI utama.
- Jangan mengubah style komponen secara berbeda-beda antar halaman.

---

## 23. Instruksi Wajib untuk Claude Code

Saat membuat atau memperbaiki UI, ikuti instruksi ini:

1. Selalu baca dan patuhi `DESAIN.md` ini.
2. Gunakan Tailwind CSS untuk styling utama.
3. Gunakan React component reusable, jangan duplikasi style berulang tanpa alasan.
4. Semua halaman harus menggunakan `AppLayout` yang sama.
5. Sidebar, header, card, button, input, badge, dan table harus konsisten.
6. Jangan membuat palet warna baru di luar token yang sudah didefinisikan.
7. Jangan membuat UI terlihat seperti template gratis yang ramai.
8. Fokus pada tampilan SaaS admin modern seperti referensi gambar.
9. Jika membuat halaman baru, gunakan struktur: header halaman, card statistik, area konten utama, dan tabel/list jika diperlukan.
10. Pastikan tampilan responsive minimal untuk desktop dan mobile.

---

## 24. Prompt Singkat untuk Claude Code

Gunakan prompt ini saat meminta Claude membuat UI:

```txt
Ikuti aturan desain pada @desain.md. Buat tampilan React + Tailwind yang konsisten dengan tema WA API Manager: sidebar dark teal, primary green #10B981, background #F7F9FB, card putih rounded-2xl border halus shadow-soft, font Inter, icon outline lucide-react, layout SaaS admin modern, clean, profesional, dan tidak ramai. Jangan gunakan warna atau style di luar design system. Pastikan komponen reusable dan responsive.
```

---

## 25. Checklist Sebelum UI Dianggap Selesai

Sebelum menyelesaikan task UI, pastikan:

- [ ] Warna sesuai token.
- [ ] Font menggunakan Inter.
- [ ] Sidebar konsisten.
- [ ] Header konsisten.
- [ ] Semua card menggunakan border/radius/shadow yang sama.
- [ ] Button primary/secondary/danger konsisten.
- [ ] Input punya focus ring hijau.
- [ ] Badge status menggunakan soft background.
- [ ] Icon menggunakan lucide outline.
- [ ] Layout responsive.
- [ ] Tidak ada warna random.
- [ ] Tidak ada shadow berlebihan.
- [ ] Spacing rapi dan tidak terlalu padat.

---

## 26. Contoh Halaman yang Harus Menjadi Acuan

Acuan utama adalah halaman **Message Center** dengan karakter berikut:

- Sidebar gelap di kiri.
- Header putih di atas.
- Card daftar chat di kiri.
- Area percakapan di tengah.
- Detail kontak dan aktivitas sistem di kanan.
- Chat bubble keluar menggunakan hijau soft.
- Status connected menggunakan hijau.
- Media card sederhana dengan preview kecil.
- Semua elemen memakai border tipis dan rounded corner.

Desain halaman lain seperti Dashboard, Sessions, Logs, Media Library, Kontak, dan Pengaturan harus mengikuti bahasa visual yang sama.
