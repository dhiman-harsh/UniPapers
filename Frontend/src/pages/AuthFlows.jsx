import { useContext, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { apiRequest } from '../lib/api'
import { authContext } from '../../context/Auth.jsx'

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const res = await apiRequest('/auth/forgot-password', { method: 'POST', body: { email } })
    setMsg(res.message)
  }

  return (
    <div className="mx-auto my-12 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7">
      <h1 className="text-xl font-bold text-slate-900">Forgot Password</h1>
      {msg && <p className="mt-3 rounded-xl bg-blue-50 p-3 text-sm text-blue-800">{msg}</p>}
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Account email" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        <button className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white">Send Reset Link</button>
      </form>
    </div>
  )
}

export function ResetPassword() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [token, setToken] = useState(params.get('token') || '')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    await apiRequest('/auth/reset-password', { method: 'POST', body: { token, password } })
    setMsg('Password updated. Redirecting...')
    setTimeout(() => navigate('/login'), 1000)
  }

  return (
    <div className="mx-auto my-12 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7">
      <h1 className="text-xl font-bold text-slate-900">Reset Password</h1>
      {msg && <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{msg}</p>}
      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input required value={token} onChange={(e) => setToken(e.target.value)} placeholder="Reset token" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password (8+ chars)" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        <button className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white">Update Password</button>
      </form>
    </div>
  )
}

export function VerifyEmail() {
  const { token, refreshMe, logout } = useContext(authContext)
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')

  const resend = async () => {
    const res = await apiRequest('/auth/send-verification', { method: 'POST', token, onUnauthorized: logout })
    setMsg(res.message)
  }

  const verify = async (e) => {
    e.preventDefault()
    await apiRequest('/auth/verify-email', { method: 'POST', token, body: { code }, onUnauthorized: logout })
    await refreshMe()
    navigate('/profile', { replace: true })
  }

  return (
    <div className="mx-auto my-12 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7">
      <h1 className="text-xl font-bold text-slate-900">Verify Email</h1>
      {msg && <p className="mt-3 rounded-xl bg-blue-50 p-3 text-sm text-blue-800">{msg}</p>}
      <form onSubmit={verify} className="mt-4 space-y-3">
        <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="6-digit code" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        <button className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white">Verify</button>
      </form>
      <button type="button" onClick={resend} className="mt-3 w-full text-xs font-semibold text-blue-600 hover:underline">
        Resend code
      </button>
    </div>
  )
}