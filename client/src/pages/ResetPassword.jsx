import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '../components/atoms/Button'
import { useAuth } from '../context/AuthContext'

export default function ResetPassword() {
  const [params] = useSearchParams()
  const { resetPassword } = useAuth()
  const token = useMemo(() => params.get('token') || '', [params])
  const email = useMemo(() => params.get('email') || '', [params])

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [done, setDone] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setStatus('loading')
    try {
      await resetPassword({ email, token, password })
      setDone(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Reset link is invalid or has expired.')
    } finally {
      setStatus('idle')
    }
  }

  const missing = !token || !email

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-warm-cream rounded-card p-6 shadow-soft">
        <h1 className="font-display text-3xl text-ink mb-2">Reset password</h1>
        <p className="font-body text-sm text-slate mb-6">
          Choose a new password for your account.
        </p>

        {missing ? (
          <p role="alert" className="text-sm text-error font-body">
            This reset link is incomplete. Request a new one from the sign-in dialog.
          </p>
        ) : done ? (
          <div className="space-y-4">
            <p className="text-sm font-body text-ink">Password reset successful.</p>
            <Link to="/" className="inline-block font-body text-deep-rose underline">
              Return to home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="text-sm font-body text-slate">Email</label>
              <input
                id="reset-email"
                type="email"
                value={email}
                readOnly
                className="w-full mt-1 bg-white border border-latte rounded-xl px-4 py-3 font-body text-ink/70"
              />
            </div>
            <div>
              <label htmlFor="new-password" className="text-sm font-body text-slate">New password</label>
              <input
                id="new-password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 bg-white border border-latte rounded-xl px-4 py-3 font-body text-ink focus:outline-none focus:border-deep-rose"
              />
            </div>
            <div>
              <label htmlFor="confirm-password" className="text-sm font-body text-slate">Confirm password</label>
              <input
                id="confirm-password"
                type="password"
                required
                minLength={8}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full mt-1 bg-white border border-latte rounded-xl px-4 py-3 font-body text-ink focus:outline-none focus:border-deep-rose"
              />
            </div>
            {error && <p role="alert" className="text-sm text-error font-body">{error}</p>}
            <Button type="submit" variant="primary" className="w-full" disabled={status === 'loading'}>
              {status === 'loading' ? 'Resetting…' : 'Reset password'}
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}
