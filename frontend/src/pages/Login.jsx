import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MessageCircle,
  User,
  Lock,
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Shield,
  Zap,
  Activity,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import api from '../api/axios'
import { setToken } from '../utils/auth'

const FEATURES = [
  {
    icon: Zap,
    title: 'Multi-session Realtime',
    desc: 'Kelola banyak akun WhatsApp sekaligus dengan update status langsung.',
  },
  {
    icon: Shield,
    title: 'Akses Aman & Terbatas',
    desc: 'Dilindungi autentikasi token dan route guard untuk setiap halaman dashboard.',
  },
  {
    icon: Activity,
    title: 'Monitoring Sistem',
    desc: 'Pantau status API, session aktif, dan aktivitas sistem secara langsung.',
  },
]

function BrandMark({ tone = 'light' }) {
  const textColor = tone === 'light' ? 'text-white' : 'text-app-text'
  const muted = tone === 'light' ? 'text-white/60' : 'text-app-muted'
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-green shadow-soft">
        <MessageCircle className="h-6 w-6 text-white" strokeWidth={2} />
      </div>
      <div>
        <p className={`text-base font-bold leading-tight ${textColor}`}>
          WA API Manager
        </p>
        <p className={`text-xs ${muted}`}>WhatsApp Business API</p>
      </div>
    </div>
  )
}

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { username, password })
      const token = res.data?.data?.token
      if (!token) throw new Error('Token tidak diterima dari server')
      setToken(token)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-app-bg font-sans">
      <div className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-teal-dark p-12 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-green/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-brand-green/10 blur-3xl" />

        <div className="relative">
          <BrandMark tone="light" />
        </div>

        <div className="relative space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
              WhatsApp Gateway &middot; Powered by Baileys
            </div>
            <h1 className="text-3xl font-bold leading-tight tracking-tight">
              Kelola session WhatsApp
              <br />
              <span className="text-brand-green">dalam satu dashboard.</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              Sistem manajemen pesan WhatsApp Business API yang modern, aman,
              dan siap pakai untuk kebutuhan blast, customer service, maupun
              integrasi aplikasi Anda.
            </p>
          </div>

          <div className="space-y-3">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 ring-1 ring-inset ring-brand-green/30">
                  <Icon className="h-4 w-4 text-brand-green" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/60">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between text-xs text-white/40">
          <p>
            &copy; {new Date().getFullYear()} WA API Manager &middot; Built with
            Baileys
          </p>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-brand-green" />
            <span>System Operational</span>
          </div>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center bg-app-bg p-6 lg:p-12">
        <div className="pointer-events-none absolute inset-0 opacity-[0.4]">
          <div className="absolute right-1/4 top-1/4 h-72 w-72 rounded-full bg-brand-green/5 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 h-72 w-72 rounded-full bg-teal-dark/5 blur-3xl" />
        </div>

        <div className="relative w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <BrandMark tone="dark" />
          </div>

          <div className="mb-8 hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">
              Masuk
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-app-text">
              Selamat datang kembali
            </h2>
            <p className="mt-1 text-sm text-app-muted">
              Masuk untuk melanjutkan ke dashboard WA API Manager.
            </p>
          </div>

          <div className="rounded-2xl border border-app-border bg-white p-8 shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="username"
                  className="mb-1.5 block text-sm font-semibold text-app-text"
                >
                  Username
                </label>
                <div className="group relative">
                  <User
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-app-placeholder transition group-focus-within:text-brand-green"
                    strokeWidth={2}
                  />
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="Masukkan username"
                    autoFocus
                    className="h-10 w-full rounded-xl border border-app-border bg-white pl-9 pr-3 text-sm text-app-text outline-none transition placeholder:text-app-placeholder focus:border-brand-green focus:ring-4 focus:ring-green-100"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-app-text"
                  >
                    Password
                  </label>
                </div>
                <div className="group relative">
                  <Lock
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-app-placeholder transition group-focus-within:text-brand-green"
                    strokeWidth={2}
                  />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Masukkan password"
                    className="h-10 w-full rounded-xl border border-app-border bg-white pl-9 pr-10 text-sm text-app-text outline-none transition placeholder:text-app-placeholder focus:border-brand-green focus:ring-4 focus:ring-green-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-app-muted transition hover:bg-app-bg hover:text-app-text"
                    aria-label={
                      showPassword
                        ? 'Sembunyikan password'
                        : 'Tampilkan password'
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={2} />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={2} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm text-red-700"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    strokeWidth={2}
                  />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-brand-green px-4 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    <span>Logging in...</span>
                  </>
                ) : (
                  <>
                    <span>Login</span>
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-app-muted">
            Dengan login, Anda menyetujui penggunaan sistem sesuai kebijakan
            yang berlaku.
          </p>
        </div>
      </div>
    </div>
  )
}
