import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authContext } from '../../context/Auth.jsx'

export default function Signup() {
  const { signup, loginWithGoogle, loading } = useContext(authContext)
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await signup({ fullName: fullName.trim(), email: email.trim(), password })
      navigate(res?.requiresVerification ? '/verify-email' : '/profile', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8">
        <h1 className="text-2xl font-bold text-slate-900">Create account</h1>
        {error && <p className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="University email" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (8+ chars)" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          <button disabled={loading} className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
            {loading ? 'Creating...' : 'Sign up'}
          </button>
        </form>
        <button
          type="button"
          onClick={async () => {
            try {
              await loginWithGoogle({ email: 'student.google@university.edu', fullName: 'Google Student', googleId: `g_${Date.now()}` })
              navigate('/profile', { replace: true })
            } catch (err) {
              setError(err.message)
            }
          }}
          className="mt-3 w-full rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Sign up with Google
        </button>
        <p className="mt-5 text-center text-sm text-slate-500">
          Already registered? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  )
}