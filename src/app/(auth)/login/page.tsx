'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedTheme = window.localStorage.getItem('dompetku_theme')
        setIsDark(savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches)
      } catch (error: unknown) {
        console.warn('Gagal memuat preferensi tema DuitPad.', error)
      }
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const responseText = await res.text()
      let data: { error?: string } | null = null
      if (responseText) {
        try {
          data = JSON.parse(responseText) as { error?: string }
        } catch {
          data = null
        }
      }

      if (!res.ok) {
        throw new Error(data?.error || 'Username atau password salah')
      }

      router.push('/dashboard')
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      className={`${isDark ? 'dark' : ''} flex min-h-screen items-center justify-center bg-slate-50 bg-[radial-gradient(at_0%_0%,rgba(186,230,253,0.7),transparent_50%),radial-gradient(at_100%_0%,rgba(221,214,254,0.65),transparent_50%),radial-gradient(at_50%_100%,rgba(209,250,229,0.55),transparent_50%)] bg-fixed px-4 py-8 text-slate-800 antialiased transition-colors dark:bg-[#090d16] dark:bg-[radial-gradient(at_0%_0%,rgba(99,102,241,0.22),transparent_50%),radial-gradient(at_100%_15%,rgba(16,185,129,0.16),transparent_50%),radial-gradient(at_50%_100%,rgba(30,41,59,0.85),transparent_60%)] dark:text-slate-100`}
    >
      <section className="w-full max-w-md rounded-3xl p-6 app-glass sm:p-8">
        <header className="border-b border-slate-200/70 pb-5 dark:border-slate-700/70">
          <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">DuitPad</p>

          <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">Selamat datang kembali</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Masuk untuk melanjutkan ke akunmu.</p>
        </header>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-700 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-300">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="username" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Username</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              required
              className="block w-full rounded-xl border border-slate-200/80 bg-white/65 px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white/90 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-slate-900/45 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900/70"
              placeholder="Masukkan username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                className="block w-full rounded-xl border border-slate-200/80 bg-white/65 py-3 pl-3.5 pr-24 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white/90 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-slate-900/45 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900/70"
                placeholder="Masukkan password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                className="absolute inset-y-0 right-2 flex items-center rounded-lg px-2 text-xs font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200"
              >
                {showPassword ? 'Sembunyikan' : 'Tampilkan'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/15 transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300/60 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
            {loading ? 'Memproses...' : 'Masuk'}
          </button>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            Belum punya akun?{' '}
            <Link href="/register" className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
              Daftar
            </Link>
          </p>
        </form>
      </section>
    </main>
  )
}