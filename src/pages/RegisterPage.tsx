import { Eye, EyeOff, Lock, Mail, UserRound } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDemoContext } from '../context/useDemoContext'
import { signUpWithSupabase } from '../lib/supabase'

function RegisterPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { setSession } = useDemoContext()

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()

    if (!name.trim() || !email.includes('@') || password.length < 8) {
      setError('Please complete every field with a valid email and password of 8+ characters.')
      return
    }

    setIsSubmitting(true)
    setError('')
    setNotice('')

    const { data, error: submitError } = await signUpWithSupabase(email, password, name.trim())

    if (submitError) {
      setError(submitError.message)
      setIsSubmitting(false)
      return
    }

    if (data.session?.user) {
      const user = data.session.user
      setSession({
        name: user.user_metadata?.full_name || name.trim(),
        email: user.email || email,
      })
      navigate('/profile')
      setIsSubmitting(false)
      return
    }

    setNotice('Account created. Check your email to confirm the registration and continue signing in.')
    setIsSubmitting(false)
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="eyebrow">Create account</div>
        <h1>Join SHARQ</h1>
        <p>Use your real Supabase account to create a creator profile and start publishing.</p>

        <form onSubmit={onSubmit} className="auth-form">
          <label>
            <span>Full name</span>
            <div className="input-with-icon">
              <UserRound size={16} />
              <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Nova Kade" required />
            </div>
          </label>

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
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Secure password" required />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {error && <div className="status-message status-message--error">{error}</div>}
          {notice && <div className="status-message status-message--success">{notice}</div>}

          <button type="submit" className="primary-button" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div className="auth-switch">
          Already a member?
          <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
