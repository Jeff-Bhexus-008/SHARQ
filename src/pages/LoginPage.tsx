import { Eye, EyeOff, Lock, Mail } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDemoContext } from '../context/useDemoContext'
import { resetPasswordForSupabase, signInWithSupabase } from '../lib/supabase'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isResetting, setIsResetting] = useState(false)
  const navigate = useNavigate()
  const { setSession } = useDemoContext()

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()

    if (!email.includes('@') || password.length < 8) {
      setError('Enter a valid email and a password with at least 8 characters.')
      return
    }

    setIsSubmitting(true)
    setError('')
    setNotice('')

    const { data, error: submitError } = await signInWithSupabase(email, password)

    if (submitError) {
      setError(submitError.message)
      setIsSubmitting(false)
      return
    }

    const user = data.user
    setSession({
      name: user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'SHARQ User',
      email: user?.email || email,
    })
    navigate('/profile')
    setIsSubmitting(false)
  }

  const onResetPassword = async () => {
    if (!email.includes('@')) {
      setError('Enter a valid email before requesting a password reset.')
      return
    }

    setIsResetting(true)
    setError('')
    setNotice('')

    const { error: resetError } = await resetPasswordForSupabase(email)

    if (resetError) {
      setError(resetError.message)
      setIsResetting(false)
      return
    }

    setNotice('Password reset email sent. Check your inbox for the next step.')
    setIsResetting(false)
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="eyebrow">Welcome back</div>
        <h1>Sign in to SHARQ</h1>
        <p>Use your Supabase account to access your profile and creator tools.</p>

        <form onSubmit={onSubmit} className="auth-form">
          <label>
            <span>Email</span>
            <div className="input-with-icon">
              <Mail size={16} />
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="hello@sharq.app" required />
            </div>
          </label>

          <label>
            <span>Password</span>
            <div className="input-with-icon">
              <Lock size={16} />
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" required />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {error && <div className="status-message status-message--error">{error}</div>}
          {notice && <div className="status-message status-message--success">{notice}</div>}

          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="auth-switch">
          <button type="button" className="secondary-button" onClick={onResetPassword} disabled={isResetting}>
            {isResetting ? 'Sending reset email...' : 'Forgot password?'}
          </button>
        </div>

        <div className="auth-switch">
          New to SHARQ?
          <Link to="/register">Create an account</Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
