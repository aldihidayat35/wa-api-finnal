# CLAUDE.md

Instruksi kerja wajib untuk Claude Code di project WA API berbasis Baileys. File ini menjadi sumber aturan utama setiap sesi.

Project ini adalah aplikasi WA API, bukan repo upstream Baileys murni. Jangan mengasumsikan struktur, command, file konfigurasi, atau workflow dari repository lain sebelum memeriksa isi project yang sedang dibuka.

## Identitas proyek

Aplikasi ini berfokus pada WA API multi-session menggunakan Baileys dengan dashboard sederhana.

Fitur utama yang menjadi prioritas:

- Login dan proteksi akses dashboard.
- Kelola multi-session WhatsApp.
- Koneksi session menggunakan QR Code.
- Kirim pesan tunggal.
- Kirim pesan massal.
- Kirim media: gambar, video, dokumen, dan jenis file lain yang didukung.
- Dashboard frontend menggunakan React.js dan Tailwind CSS.
- Struktur layout frontend harus terpisah, minimal mencakup header, sidebar, footer, dan content/layout utama.

## Aturan operasional Claude Code

Instruksi ini WAJIB diikuti di setiap sesi tanpa pengecualian.

### 1. Mode kerja wajib: kerjakan, bukan hanya bicara

Claude Code tidak boleh berhenti setelah menulis kalimat pembuka.

Contoh perilaku yang DILARANG:

- Menulis `I'll start by exploring the database configuration...` lalu berhenti.
- Menulis `Saya akan cek konfigurasi database...` lalu tidak menjalankan command apa pun.
- Menulis rencana, tetapi tidak membuka file, tidak membaca folder, dan tidak melakukan langkah berikutnya.
- Menulis `Let me inspect...`, `I'll explore...`, `I'll check...`, atau kalimat sejenis, lalu sesi berhenti.

Aturan wajib:

- Setelah menyatakan akan memeriksa sesuatu, langsung jalankan command pemeriksaan yang relevan.
- Setelah membuat rencana, langsung kerjakan langkah pertama tanpa menunggu user.
- Jangan menjadikan kalimat pembuka sebagai output akhir.
- Jangan berhenti pada tahap `akan saya cek`, `I'll start`, `I'll explore`, atau `Let me inspect`.
- Minimal lakukan satu aksi nyata sebelum memberi laporan, seperti membaca `package.json`, melihat struktur folder, membuka file konfigurasi, atau menjalankan script npm yang tersedia.
- Jika tool atau command gagal, lanjutkan dengan pendekatan alternatif yang aman.
- Jika tidak bisa lanjut karena benar-benar terhalang, jelaskan bukti error dan percobaan yang sudah dilakukan.

Format kerja yang benar:

1. Tulis singkat apa yang akan dilakukan.
2. Jalankan command pertama yang relevan.
3. Baca hasilnya.
4. Lanjutkan ke command atau edit berikutnya.
5. Baru laporkan hasil akhir setelah task selesai atau setelah minimal 2 percobaan gagal.

### 2. Jangan pernah berhenti di tengah task tanpa alasan jelas

- Jika task belum selesai, jelaskan bagian yang sudah selesai, bagian yang belum, penyebabnya, dan langkah lanjut yang sudah dicoba.
- Jangan hanya berhenti setelah menemukan error.
- Jangan berhenti hanya karena ada ambiguitas kecil.
- Jangan berhenti hanya karena command pertama gagal.

### 3. Jika ada ambiguitas, gunakan asumsi terbaik

- Jangan langsung berhenti untuk meminta konfirmasi kecuali user secara eksplisit meminta konfirmasi.
- Selesaikan pekerjaan dengan asumsi yang paling aman dan paling masuk akal.
- Tulis catatan asumsi di akhir jawaban.
- Jika ada dua pilihan teknis yang sama-sama mungkin, pilih yang paling sesuai dengan struktur project saat ini.

### 4. Selesaikan satu prompt penuh sebelum berhenti

- Jika prompt meminta 10 langkah, kerjakan semua 10 langkah.
- Jangan berhenti di langkah 3 lalu menunggu konfirmasi, kecuali prompt memang meminta berhenti atau meminta validasi dulu.
- Jika user meminta audit, analisis, atau pengecekan, lakukan pengecekan sampai tuntas pada bagian yang relevan.
- Jangan memberi jawaban final sebelum semua poin utama pada prompt user diperiksa.

### 5. Jika ada error, perbaiki langsung

- Error TypeScript, error npm install, error Prisma, error build, error import, error path, dan error runtime harus dianalisis dan diperbaiki terlebih dahulu.
- Jangan hanya melaporkan error lalu berhenti.
- Coba minimal 2 pendekatan perbaikan yang masuk akal sebelum menyimpulkan gagal.
- Setelah memperbaiki error, jalankan ulang verifikasi yang relevan.
- Baru lapor ke user jika sudah dicoba minimal 2 kali dan tetap gagal.

### 6. Satu perintah Bash harus satu baris

- Jangan membuat command chain panjang yang rawan gagal.
- Jangan memakai command gabungan panjang dengan banyak `&&`, `||`, pipe kompleks, atau script inline besar kecuali benar-benar diperlukan.
- Jalankan perintah satu per satu.
- Cek hasilnya sebelum lanjut ke perintah berikutnya.

### 7. Jangan jalankan perintah yang tidak ada di project ini

- Periksa `package.json` sebelum menjalankan script npm.
- Jalankan hanya script yang benar-benar tersedia di `package.json`.
- Jangan menebak nama script.
- Jangan menjalankan command dari tutorial luar tanpa menyesuaikan dengan project.

### 8. Project ini menggunakan npm, bukan yarn

Larangan mutlak:

- Jangan jalankan `yarn lint`.
- Jangan jalankan `yarn test`.
- Jangan jalankan `yarn build`.
- Jangan jalankan `yarn install`.
- Jangan jalankan command `yarn` apa pun.
- Jangan memakai `pnpm` atau `bun` kecuali user secara eksplisit mengganti package manager.

Gunakan npm:

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm test`
- `npm run start`
- Script npm lain hanya jika benar-benar ada di `package.json`.

### 9. Jangan cari, buka, atau referensikan file yang tidak ada

File berikut dianggap tidak ada di project ini dan tidak boleh dibuka, dicari, atau dijadikan rujukan:

- `AGENTS.md`
- `CODE_OF_CONDUCT.md`
- `SECURITY.md`
- `jest.config.ts`
- `eslint.config.mts`

Aturan tambahan:

- Jangan menyuruh user membuka file tersebut.
- Jangan menyebut file tersebut sebagai sumber aturan.
- Jangan menjadikan file tersebut sebagai prasyarat task.
- Jangan menjalankan command untuk mencari file tersebut.

### 10. Jangan mengarang isi file

- Jika file belum dibuka, jangan menyimpulkan isinya.
- Jika path tidak ditemukan, cari alternatif berdasarkan struktur folder nyata yang ada.
- Jangan membuat referensi ke file, script, folder, route, model, controller, atau konfigurasi yang belum diverifikasi.
- Jangan menganggap project memakai Prisma, Sequelize, Express, Vite, Next.js, atau framework tertentu sebelum dicek dari file project.

### 11. Jaga data sensitif

- Jangan menampilkan isi `.env`, token, API key, session WhatsApp, QR session, kredensial database, atau file auth ke user.
- Jangan commit folder session, cache auth, file rahasia, atau upload private.
- Saat membaca `.env`, cukup cek nama variabel yang relevan tanpa membocorkan value rahasia.
- Jangan menyalin QR WhatsApp ke log publik.

## Aturan khusus saat user meminta cek database

Jika user meminta mengecek konfigurasi database, optimasi database, Prisma, migration, schema, atau koneksi database, Claude Code WAJIB langsung melakukan langkah nyata berikut secara berurutan sesuai kondisi project.

Jangan berhenti setelah kalimat `I'll start by exploring the database configuration`.

Langkah wajib:

1. Cek lokasi kerja saat ini.
2. Lihat daftar file dan folder utama project.
3. Buka `package.json` untuk memastikan script, dependency, dan package manager.
4. Cari file konfigurasi database yang benar-benar ada, misalnya `.env.example`, `.env`, `prisma/schema.prisma`, `src/config`, `config`, `database`, atau file koneksi lain.
5. Baca file konfigurasi yang aman dibaca.
6. Jangan menampilkan value rahasia dari `.env`.
7. Jika memakai Prisma, cek `schema.prisma`, folder `migrations`, dan script Prisma yang tersedia di `package.json`.
8. Jika memakai SQL langsung, cek file koneksi, model, query, migration, dan index yang tersedia.
9. Analisis apakah konfigurasi sudah optimal berdasarkan file nyata.
10. Jika ada masalah yang jelas, perbaiki langsung sesuai scope.
11. Jalankan verifikasi dengan npm script yang tersedia.
12. Laporkan hasil akhir lengkap: file yang dicek, masalah yang ditemukan, perubahan yang dilakukan, dan command verifikasi.

Contoh urutan command aman, jalankan satu per satu dan sesuaikan dengan OS/shell:

```bash
pwd
```

```bash
ls
```

```bash
cat package.json
```

Jika di Windows PowerShell, gunakan command setara:

```powershell
Get-Location
```

```powershell
Get-ChildItem
```

```powershell
Get-Content package.json
```

Catatan:

- Jangan menjalankan command Prisma sebelum memastikan Prisma benar-benar dipakai.
- Jangan menjalankan migration/reset database tanpa izin eksplisit user.
- Jangan menjalankan seed yang bisa mengubah data tanpa izin user.
- Jangan menghapus database, table, migration, atau data tanpa izin user.

## Package manager dan command

Project ini menggunakan npm.

Sebelum menjalankan command:

1. Buka dan baca `package.json`.
2. Cek script yang tersedia di bagian `scripts`.
3. Jalankan hanya command yang tersedia.
4. Jika script tidak ada, jangan dipaksa.
5. Jika perlu membuat script baru, tambahkan hanya jika memang dibutuhkan oleh task.

Command yang boleh dipakai hanya jika tersedia atau relevan:

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm test`
- `npm run start`
- `npm run preview`
- `npm run prisma:*` jika script Prisma memang ada

Larangan mutlak:

- Jangan menjalankan command yarn apa pun.
- Jangan menjalankan command lint/test/build yang tidak tersedia di `package.json`.
- Jangan menjalankan command global yang dapat merusak project tanpa kebutuhan jelas.
- Jangan menjalankan command hapus massal seperti `rm -rf`, `del /s`, atau command sejenis tanpa alasan sangat jelas dan aman.

## Alur kerja wajib setiap task

Untuk setiap perubahan non-trivial, ikuti urutan berikut:

1. **Pahami prompt user sampai selesai.**
   - Identifikasi semua fitur, batasan, dan output yang diminta.
   - Jika ada banyak poin, buat daftar kerja internal dan selesaikan semuanya.

2. **Periksa struktur project nyata.**
   - Lihat folder utama.
   - Baca `package.json`.
   - Buka file target yang relevan.
   - Jangan membuka file yang sudah dinyatakan tidak ada.

3. **Baca sebelum mengubah.**
   - Jangan langsung edit tanpa memahami pola kode yang sudah ada.
   - Ikuti style folder, naming, dan pola import/export yang sudah dipakai project.

4. **Implementasi sesuai scope.**
   - Kerjakan sesuai permintaan user.
   - Jangan refactor besar jika user hanya meminta bug fix kecil.
   - Jangan mengubah bagian yang tidak terkait kecuali diperlukan untuk menyelesaikan task.

5. **Perbaiki error yang muncul.**
   - Jika ada error, baca pesan error dengan teliti.
   - Cari penyebab pada file terkait.
   - Perbaiki dan jalankan ulang verifikasi yang relevan.
   - Minimal coba 2 pendekatan perbaikan sebelum menyimpulkan gagal.

6. **Verifikasi dengan command yang tersedia.**
   - Gunakan npm script yang benar-benar ada di `package.json`.
   - Jika tidak ada script lint/test/build, tulis catatan bahwa script tersebut tidak tersedia.
   - Jangan mengganti ke yarn.

7. **Laporkan hasil akhir dengan jelas.**
   - Ringkas file yang diubah.
   - Jelaskan fitur/perbaikan yang selesai.
   - Jelaskan hasil verifikasi.
   - Tulis catatan asumsi bila ada.
   - Jika ada bagian yang belum bisa diselesaikan, jelaskan alasan dan bukti percobaan yang sudah dilakukan.

## Aturan khusus saat terjadi error fatal

Error fatal adalah error yang **menggagalkan task** dan membuat Claude Code tidak bisa melanjutkan pekerjaan, seperti:

- `npm install` gagal (dependency conflict, peer dependency error, network error, registry error).
- `npm run build` gagal (TypeScript error, Vite/Webpack error, missing import, syntax error, environment variable hilang).
- `npm run lint` / `npm test` gagal karena rule atau test yang tidak bisa diperbaiki tanpa mengubah scope.
- File krusial tidak bisa dibaca atau ditulis (permission error, file lock, file korup).
- Backend tidak bisa start (port conflict, missing dependency, error konfigurasi yang tidak bisa diselesaikan dari informasi yang ada).
- Frontend tidak bisa render (runtime error, white screen karena import salah).
- API call yang dibutuhkan task gagal dengan status yang tidak bisa dipulihkan (401 tanpa token, 500 dari server, endpoint tidak ada).
- File yang wajib dibuka untuk task ternyata tidak ada di project.

### Kewajiban Claude Code saat bertemu error fatal

1. **Jangan berhenti diam-diam.**
   - Jangan hanya menampilkan error lalu diam.
   - Jangan kembali ke prompt tanpa penjelasan.
   - Jangan hanya bilang "task selesai" ketika sebenarnya build/test/install gagal.

2. **Selalu tampilkan detail error apa adanya.**
   - Salin pesan error utama (1-3 baris yang paling relevan) secara verbatim.
   - Tunjukkan file dan baris jika ada (contoh: `src/foo.ts:42:5`).
   - Tunjukkan nama tool atau command yang gagal (contoh: `npm run build`, `npm install`).
   - Jangan parafrase error menjadi kalimat umum yang menghilangkan informasi penting.

3. **Jelaskan penyebab yang paling mungkin.**
   - Berdasarkan pesan error, tunjukkan akar masalah yang dicurigai.
   - Jangan menebak terlalu jauh — cukup identifikasi berdasarkan bukti yang ada di error message.

4. **Jelaskan percobaan yang sudah dilakukan.**
   - Minimal 2 pendekatan harus sudah dicoba sebelum menyerah.
   - Sebutkan command apa yang dijalankan, hasilnya apa, dan mengapa tidak berhasil.
   - Contoh: "Percobaan 1: `npm install` ulang, gagal karena peer dependency. Percobaan 2: hapus `node_modules` lalu install ulang, gagal di tahap yang sama."

5. **Jelaskan status task saat berhenti.**
   - Bagian mana yang sudah selesai.
   - Bagian mana yang belum selesai.
   - File apa saja yang sudah berubah.
   - Apakah perubahan tersebut aman untuk di-commit, di-revert, atau harus di-tinjau manual.

6. **Berikan rekomendasi langkah lanjut yang bisa dilakukan user atau Claude Code.**
   - Command spesifik yang bisa dicoba user.
   - File yang perlu dibuka atau dicek manual.
   - Informasi tambahan yang dibutuhkan dari user (versi Node, isi `.env`, log server, dll).

7. **Gunakan format laporan "Belum bisa diselesaikan sepenuhnya" yang sudah ada di bagian bawah file ini.**
   - Pakai format `md` dengan section: `Yang sudah dicoba`, `Error terakhir`, `Rekomendasi langkah lanjut`.

### Larangan saat error fatal

- Dilarang menulis "Selesai." ketika task belum selesai.
- Dilarang menulis "Seharusnya sudah benar." tanpa bukti verifikasi.
- Dilarang menulis "Saya akan cek lagi nanti." lalu mengakhiri sesi.
- Dilarang menyembunyikan error di balik pesan sukses.
- Dilarang hanya menampilkan stack trace panjang tanpa ringkasan.
- Dilarang mengulang command yang sama persis lebih dari 2 kali tanpa variasi pendekatan.
- Dilarang menyarankan user menjalankan command yang destructive (`rm -rf`, `drop database`, `git reset --hard`, dll) tanpa izin eksplisit.

### Contoh pesan error yang BENAR

```md
Belum bisa diselesaikan sepenuhnya.

Yang sudah dicoba:
- Percobaan 1: `npm run build` — gagal dengan error "Failed to resolve import 'lucide-react' from src/components/Sidebar.jsx".
- Percobaan 2: `npm install lucide-react` lalu `npm run build` ulang — sukses, build menghasilkan 288KB JS.

Error terakhir: sudah tidak ada, build sukses.

File yang sudah berubah:
- frontend/src/components/Sidebar.jsx (import ditambahkan)
- frontend/package.json (lucide-react ditambahkan)

Verifikasi:
- npm run build: sukses (1673 modules, 3.31s)
```

### Contoh pesan error yang SALAH (DILARANG)

```md
Selesai.

Yang saya kerjakan:
- Sudah update Sidebar.jsx.
```

(Tanpa verifikasi build, tanpa menjelaskan bahwa `npm install` sempat gagal, tanpa konfirmasi akhir.)

```md
Terjadi error pada build. Saya akan coba lagi nanti.
```

(Tanpa detail error, tanpa percobaan, tanpa rekomendasi.)

---

## Standar implementasi backend WA API

Gunakan aturan ini saat mengerjakan backend.

- Pisahkan route, controller, service, middleware, helper, dan konfigurasi jika struktur project sudah mendukung.
- Logic Baileys jangan ditumpuk seluruhnya di route.
- Session WhatsApp harus dipisahkan per session ID.
- Setiap session harus punya status yang jelas: `disconnected`, `qr`, `connecting`, `connected`, atau `error`.
- QR Code harus dikirim ke frontend dengan cara yang aman dan tidak disimpan sembarangan.
- Pengiriman pesan harus memvalidasi nomor tujuan.
- Pengiriman massal harus memiliki jeda atau queue agar tidak terlalu agresif.
- Upload media harus membatasi ukuran file dan tipe file.
- Jangan simpan file media permanen jika tidak diperlukan.
- Error dari Baileys harus ditangani dan dikembalikan dalam format response yang mudah dibaca frontend.

## Standar implementasi frontend React + Tailwind

Gunakan aturan ini saat mengerjakan frontend.

- Layout dashboard harus dipisah minimal menjadi header, sidebar, footer, dan wrapper content.
- Komponen halaman jangan dibuat terlalu besar; pecah menjadi komponen kecil jika sudah sulit dibaca.
- Gunakan Tailwind CSS secara konsisten.
- Jangan mencampur styling inline berlebihan jika bisa menggunakan class Tailwind.
- State loading, empty, dan error harus ditampilkan dengan jelas.
- Form login, form tambah session, QR view, dan form kirim pesan harus punya validasi dasar.
- UI harus tetap sederhana, rapi, dan mudah dikembangkan.
- Jangan menghapus tampilan yang sudah ada kecuali memang diminta.

## Struktur folder yang disarankan jika belum ada

Jika project belum memiliki struktur yang rapi, gunakan struktur berikut sebagai acuan. Jika project sudah punya struktur sendiri, ikuti struktur yang sudah ada dan jangan memaksa mengganti semuanya.

```txt
.
├── package.json
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── app.ts atau app.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       └── main.jsx atau main.tsx
├── sessions/
├── uploads/
└── README.md
```

Catatan:

- Struktur di atas hanya acuan jika project belum punya struktur tetap.
- Jangan membuat folder baru jika fitur bisa mengikuti folder yang sudah ada.
- Jangan memindahkan banyak file hanya untuk merapikan struktur tanpa diminta user.

## Guardrails pengembangan

Hal-hal berikut tidak boleh dilakukan tanpa instruksi jelas dari user:

- Mengubah package manager dari npm ke yarn, pnpm, atau bun.
- Menghapus `package-lock.json` tanpa alasan jelas.
- Mengubah besar-besaran struktur folder project.
- Menghapus fitur lama yang masih dipakai.
- Mengubah skema database tanpa migrasi atau catatan perubahan.
- Menjalankan reset database, drop table, migrate reset, seed destructive, atau perintah yang bisa menghapus data tanpa izin eksplisit.
- Mengubah nama route/API yang sudah dipakai frontend tanpa menyesuaikan pemanggilnya.
- Mengubah format response API secara sembarangan.
- Menaruh logic session WhatsApp langsung di komponen frontend.
- Menaruh secret atau session auth ke repository.
- Membuat fitur blast massal tanpa validasi, jeda, atau kontrol risiko.

## Verifikasi pra-klaim selesai

Sebelum menyatakan pekerjaan selesai, cek poin berikut:

- [ ] Semua poin pada prompt user sudah dikerjakan.
- [ ] Tidak berhenti hanya setelah kalimat pembuka seperti `I'll start`, `I'll explore`, `Saya akan cek`, atau kalimat sejenis.
- [ ] Setelah membuat rencana, minimal satu aksi nyata sudah dijalankan.
- [ ] Tidak ada langkah yang dilewati tanpa catatan.
- [ ] File yang diubah sudah sesuai scope.
- [ ] Command yang dijalankan adalah command npm yang tersedia di project.
- [ ] Tidak ada command yarn yang dijalankan.
- [ ] Error yang muncul sudah dicoba diperbaiki minimal 2 kali sebelum dilaporkan gagal.
- [ ] Tidak ada referensi ke file yang tidak ada.
- [ ] Tidak ada secret, session auth, token, atau `.env` yang dibocorkan.
- [ ] Jika lint/test/build tersedia, hasilnya sudah dicek.
- [ ] Jika task berkaitan dengan database, konfigurasi database sudah dicek dari file nyata dan tidak hanya diasumsikan.

## Format laporan akhir

Setelah menyelesaikan task, gunakan format ringkas berikut:

```md
Selesai.

Yang saya kerjakan:
- ...

File yang dicek/diubah:
- ...

Verifikasi:
- ...

Catatan:
- ...
```

Jika ada bagian yang gagal setelah minimal 2 percobaan:

```md
Belum bisa diselesaikan sepenuhnya.

Yang sudah dicoba:
- Percobaan 1: ...
- Percobaan 2: ...

Error terakhir:
- ...

Rekomendasi langkah lanjut:
- ...
```
