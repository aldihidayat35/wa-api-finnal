# CLAUDE.md

Instruksi kerja ringkas untuk AI agent di repo Baileys. Dimuat di awal setiap sesi.

**Baca juga** (sesuai urutan):

1. **[AGENTS.md](AGENTS.md)** — sumber kebenaran untuk layout, code style, pola idiomatis, commit, etika AI. CLAUDE.md *tidak* menduplikasi isinya.
2. **[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)** § AI Policy — aturan kontribusi AI-assisted.
3. **[SECURITY.md](SECURITY.md)** — disclosure vuln (jangan dipost publik).

## Identitas proyek

Baileys: TypeScript WebSocket client untuk protokol WhatsApp Web. Library, bukan aplikasi.

- **Runtime**: Node ≥ 20, ESM, Yarn 4 (Corepack — jangan Yarn 1).
- **Build**: `tsc` + `tsc-esm-fix`. Output ke `lib/`.
- **Test**: Jest (`ts-jest` ESM preset). Unit/integration di `src/__tests__/`, e2e perlu mock server `bartender`.
- **Lint**: ESLint flat config + Prettier. `tsc` jalan duluan di `yarn lint`.
- **Public surface**: `src/index.ts` + `src/Types/**`. Perubahan di sini = breaking change, perlu rilis mayor.

## Gates CI/CD

Empat workflow aktif di `.github/workflows/`. **AI tidak boleh menyatakan "selesai" tanpa gate yang relevan hijau** (lihat checklist di bawah).

| Gate | Workflow trigger | Lokal equivalent | Wajib saat |
|---|---|---|---|
| Type-check + lint | `lint.yml` (push/PR) | `yarn lint` | selalu |
| Unit + integration | `test.yml` (push/PR) | `yarn test` | selalu |
| Build artifact | `build.yml` (push/PR) | `yarn build` | perubahan menyentuh `Types/**` atau `src/index.ts` |
| E2E | `e2e.yml` (push ke master/develop) | `yarn test:e2e` (perlu mock server) | perubahan handler stanza/koneksi; e2e bisa dilewati lokal asal dijelaskan di PR |

Jika e2e tidak dijalankan lokal, **sebutkan alasannya di PR description** — bukan diam-diam.

## Alur kerja AI

Untuk setiap perubahan non-trivial, ikuti urutan ini:

1. **Baca konteks dulu** — buka file target, test-nya (`src/__tests__/<area>/<file>.test.ts`), dan 1 handler tetangga. Untuk perubahan protokol, baca juga `Utils/decode-wa-message.ts` atau stanza handler yang relevan. *Read before write* — repo ini punya invariasi protokol yang halus, grep-and-replace akan membuat berantakan.
2. **Rencana** — `TodoWrite` untuk >3 langkah. Untuk perubahan arsitektural atau public-API, pakai `EnterPlanMode` dulu, jangan langsung edit.
3. **Edit sesuai pola AGENTS.md** — `import type` untuk type-only (TS `verbatimModuleSyntax` aktif), optional chain di atas null ladder, `Boom` dengan `statusCode` untuk error yang recoverable, structured logging `{ obj }, 'msg'` (obj pertama, msg terakhir, error di `err`).
4. **Verifikasi lokal** — `yarn lint && yarn test`. `yarn build` hanya jika menyentuh Types/index. Lihat checklist di bawah.
5. **Commit** — conventional commits (`feat`, `fix`, `chore`, `test`, scoped: `feat(socket): ...`). Branch: `fix/...`, `feat/...`. Jangan amend commit yang sudah di-push.
6. **PR description** — disclose AI use (satu baris, contoh: *"Drafted with Claude Code, reviewed and tested by me."*), jelaskan pemicu sisi WhatsApp untuk perubahan wire-level, flag perubahan keamanan/auth/crypto.

## Guardrails (JANGAN)

Daftar ringkas. Untuk konteks lengkap lihat AGENTS.md § "What not to touch without coordination" dan CODE_OF_CONDUCT.md § AI Policy.

- **Refactor saat bug fix.** "Stay in scope" — perbaikan bug tidak perlu cleanup sekelilingnya.
- **Sentuh tanpa konfirmasi**: `libsignal/*` (crypto), `Defaults/baileys-version.json` (diurus workflow `update-version`), `WAProto/**` (generated, regenerate via `npm run gen:protobuf`), `package.json#resolutions` (patch security advisory).
- **Ubah `Types/**` atau `src/index.ts`** sebagai bagian dari perubahan yang tidak terkait — itu breaking change.
- **Paste secrets ke prompt/alat**: `baileys_auth_info/`, `.env`, token signing, nomor telepon user, isi pesan produksi. Treat sebagai setara SSH private key.
- **Halluinasikan detail protokol** — stanza shape, attribute name, error code harus diverifikasi terhadap fixture, test, atau `WAProto`/`Utils/decode-wa-message.ts`. *Hallucinated protocol details are a security issue* (CODE_OF_CONDUCT.md).
- **Commit `yarn.lock` yang berganti ribuan baris** untuk perubahan `package.json` satu baris — artinya salah package manager. Pakai Corepack + Yarn 4.
- **Bypass hooks** (`--no-verify`, `--no-gpg-sign`) kecuali user minta eksplisit. Investigasi *kenapa* hook gagal, jangan shortcut.
- **Mass-generate** issues, PRs, atau comment dengan AI tanpa supervise (CODE_OF_CONDUCT.md § 6).

## Verifikasi pra-klaim

Sebelum menyatakan "selesai", semua poin harus hijau:

- [ ] `yarn lint` — 0 error
- [ ] `yarn test` — semua hijau
- [ ] `yarn build` — hijau (jika menyentuh `src/index.ts` atau `src/Types/**`)
- [ ] Test baru ditambahkan untuk API/protokol baru, diletakkan di `src/__tests__/<area>/` (colocate, name by behavior)
- [ ] `git status` bersih dari `baileys_auth_info/`, `.env`, `mitm_*.db`, atau session state

Untuk perubahan wire-level (handler stanza, decode, retry, signal): jelaskan di PR description apa pemicu sisi WhatsApp — reviewer tidak bisa selalu reproduce perilaku protokol.

## Susunan folder & file

Layout repo ini *tidak* mengikuti domain/application/infrastructure — Baileys adalah library protokol, layer dipisah per **kepedulian protokol** (socket, signal, binary, types). Saat menambah kode, letakkan di direktori yang sesuai perannya:

```
.
├── src/                    # Source — semua kode runtime
│   ├── Socket/             # Layer transport: chat, grup, newsletter, bisnis, USync
│   │   ├── Client/         # WebSocket transport (jangan depend ke atas layer)
│   │   ├── messages-send.ts    # Outbound: encode, retry, ack
│   │   ├── messages-recv.ts    # Inbound: decode, dispatch ke ev
│   │   └── socket.ts           # Orchestrator — makeWASocket()
│   ├── Signal/             # Crypto Signal Protocol (libsignal wrapper)
│   │   ├── libsignal.ts        # Session/sender-key bridging
│   │   ├── lid-mapping.ts      # LID ↔ PN resolution
│   │   └── Group/              # Group sender-key state
│   ├── Utils/              # Utilitas lintas-kepedulian (decode, retry, media, auth)
│   ├── Types/              # PUBLIC surface — perubahan di sini = breaking
│   ├── WABinary/           # Encoder/decoder node biner protokol
│   ├── WAM/                # Format WAM (binary catalog)
│   ├── WAUSync/            # Protokol USync (query device/contact/LID)
│   ├── Defaults/           # Konstanta (WA Web version, default config)
│   ├── index.ts            # Entry point publik
│   └── __tests__/          # Test, mirror struktur src/
│
├── WAProto/                # Generated protobuf bindings — JANGAN edit manual
├── Example/                # Reference implementation (example.ts)
├── proto-extract/          # Tooling: refresh proto dari WA Web
├── scripts/                # Repo automation (version bumps)
├── docs/                   # typedoc output
├── .github/workflows/      # CI: lint, test, build, e2e, release
├── AGENTS.md               # Detail (gaya, pola, etika) — sumber kebenaran
├── CLAUDE.md               # File ini (AI workflow + gates ringkas)
├── package.json            # Deps + scripts (Yarn 4 / Corepack)
├── tsconfig.json           # Strict TS, verbatimModuleSyntax
├── eslint.config.mts       # Flat ESLint + Prettier
└── jest.config.ts          # ts-jest ESM preset
```

### Aturan peletakan kode

- **Handler stanza baru** (CB: handler, IQ response) → `src/Socket/<domain>.ts` atau ekstensi file yang ada. Co-locate dengan handler tetangga yang mirip.
- **Decode/encode biner baru** → `src/WABinary/` (encoder/decoder/accessor). Kalau protokol baru (bukan WABinary), cek dulu apakah masuk `WAM/` atau `WAUSync/`.
- **Tipe publik baru** → `src/Types/<Nama>.ts`, lalu re-export dari `src/Types/index.ts`. Setiap perubahan Types = perubahan semver mayor.
- **Utilitas stateless lintas-domain** (helper, transformer, generator) → `src/Utils/<nama>.ts`. Kalau hanya dipakai 1 file, simpan inline.
- **Crypto/Signal** → `src/Signal/`. Modul ini *high-risk* — sentuh hanya dengan konfirmasi user (lihat guardrails).
- **Konstanta default** (timeout, retry count, version) → `src/Defaults/index.ts`.
- **Test** → `src/__tests__/<area>/<mirror-paths>.test.ts`. Path test mirror path source: `src/Foo/bar.ts` → `src/__tests__/Foo/bar.test.ts`.
- **Contoh/reference** → `Example/example.ts`. Bukan tempat untuk fitur baru.
- **Auto-generated** (proto, lib output, coverage) → *tidak* diedit manual. WAProto: regenerate via `npm run gen:protobuf`. `lib/`: output `yarn build` (jangan commit).

### Larangan peletakan

- **Jangan** taruh logika protokol di `src/index.ts` — itu barrel re-export, bukan module kode.
- **Jangan** dependensi *naik*: `WABinary/`, `Defaults/`, `Types/` tidak boleh import dari `Socket/`, `Signal/`, `Utils/`. Layer bawah tidak tahu layer atas.
- **Jangan** taruh handler event di `Example/`. Contoh hanya untuk demo publik, bukan live code path.
- **Jangan** buat folder baru di `src/` tanpa alasan — ekstensi folder yang ada dulu, atau diskusi di PR.

## Referensi cepat

- **Setup/install**: `corepack enable && yarn install` — AGENTS.md § Setup.
- **Daily commands**: tabel lengkap di AGENTS.md § Daily commands.
- **Pola kode**: AGENTS.md § Idiomatic patterns (errors, logging, JIDs, binary nodes, IQ, bracket cleanup).
- **Commit/PR**: AGENTS.md § Commits and PRs.
- **Tanya**: Discord `https://discord.gg/WeJM5FP9GG`, wiki `https://baileys.wiki`, security lihat SECURITY.md.
