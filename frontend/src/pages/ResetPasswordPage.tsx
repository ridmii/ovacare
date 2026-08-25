import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, KeyRound, Lock, CheckCircle, AlertCircle, Loader2, ArrowLeft } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'
import { GradientButton } from '../components/GradientButton'
import { FloatingElements } from '../components/FloatingElements'

interface ResetPasswordPageProps {
  setActivePage: (page: string) => void
}

export function ResetPasswordPage({ setActivePage }: ResetPasswordPageProps) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const params = new URLSearchParams(window.location.search)
  const token = params.get('token') || ''
  const email = params.get('email') || ''

  const API_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:5000'

  useEffect(() => {
    if (!token || !email) {
      setError('Invalid or missing reset link. Please request a new one.')
    }
  }, [token, email])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!newPassword || newPassword.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token, newPassword }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Reset failed')
      setSuccess(true)
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#f8f7ff] via-[#fff7fb] to-[#eef7ff] px-4 py-12 sm:px-6 lg:px-8">
      <button
        onClick={() => setActivePage('login')}
        className="absolute left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/50 text-ovacare-navy shadow-sm backdrop-blur-md transition hover:bg-white/80 sm:left-8 sm:top-8"
        aria-label="Back to login"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <FloatingElements variant="purple" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-sm items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <GlassCard className="p-8" glow>
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-ovacare-purple to-ovacare-deep text-white shadow-lg">
              <KeyRound className="h-5 w-5" />
            </div>

            {success ? (
              <div>
                <div className="mb-4 flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-6 w-6" />
                  <h2 className="text-xl font-bold">Password updated!</h2>
                </div>
                <p className="mb-6 text-sm text-ovacare-gray">
                  Your password has been changed successfully. You can now log in with your new password.
                </p>
                <GradientButton
                  className="w-full justify-center py-2.5"
                  onClick={() => setActivePage('login')}
                >
                  Go to Sign In
                </GradientButton>
              </div>
            ) : (
              <>
                <h2 className="mb-1 text-2xl font-bold text-ovacare-navy">Reset your password</h2>
                <p className="mb-5 text-sm text-ovacare-gray">
                  Enter a new password for <strong>{email || 'your account'}</strong>.
                </p>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {error}
                  </motion.div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-ovacare-navy">New password</label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        autoFocus
                        className="block w-full rounded-2xl border border-gray-200 bg-white/70 py-2 pl-12 pr-12 text-ovacare-navy outline-none transition focus:border-transparent focus:ring-2 focus:ring-ovacare-purple"
                      />
                      <button
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-600"
                        onClick={() => setShowPassword((s) => !s)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-ovacare-navy">Confirm password</label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat new password"
                        className="block w-full rounded-2xl border border-gray-200 bg-white/70 py-2 pl-12 pr-4 text-ovacare-navy outline-none transition focus:border-transparent focus:ring-2 focus:ring-ovacare-purple"
                      />
                    </div>
                  </div>

                  <GradientButton
                    className="mt-2 w-full justify-center py-2.5"
                    type="submit"
                    disabled={loading || !token || !email}
                  >
                    {loading ? <Loader2 className="mx-auto h-5 w-5 animate-spin" /> : 'Update Password'}
                  </GradientButton>
                </form>

                <div className="mt-4 text-center">
                  <button
                    onClick={() => setActivePage('login')}
                    className="text-sm text-ovacare-gray transition hover:text-ovacare-navy"
                  >
                    Back to Sign In
                  </button>
                </div>
              </>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
