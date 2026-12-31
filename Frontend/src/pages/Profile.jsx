import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authContext } from '../../context/Auth.jsx'
import { apiRequest } from '../lib/api'

export default function Profile() {
  const { user, token, setUser, logout } = useContext(authContext)
  const navigate = useNavigate()
  const [fullName, setFullName] = useState(user?.fullName || '')
  const [program, setProgram] = useState(user?.program || 'BCA')
  const [semester, setSemester] = useState(user?.semester || 1)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [msg, setMsg] = useState('')

  const saveProfile = async (e) => {
    e.preventDefault()
    const res = await apiRequest('/auth/profile', {
      method: 'PATCH',
      token,
      body: { fullName, program, semester: Number(semester) },
      onUnauthorized: logout,
    })
    setUser(res.user)
    setMsg('Profile updated.')
  }

  const uploadAvatar = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const fd = new FormData()
    fd.append('avatar', file)
    const res = await apiRequest('/auth/avatar', {
      method: 'POST',
      token,
      body: fd,
      isForm: true,
      onUnauthorized: logout,
    })
    setUser(res.user)
    setMsg('Avatar updated.')
  }

  const changePassword = async (e) => {
    e.preventDefault()
    await apiRequest('/auth/change-password', {
      method: 'POST',
      token,
      body: { currentPassword, newPassword },
      onUnauthorized: logout,
    })
    setCurrentPassword('')
    setNewPassword('')
    setMsg('Password changed.')
  }

  const deleteAccount = async () => {
    const password = window.prompt('Enter password to confirm account deletion:')
    if (password === null) return
    await apiRequest('/auth/account', {
      method: 'DELETE',
      token,
      body: { password },
      onUnauthorized: logout,
    })
    await logout()
    navigate('/signup', { replace: true })
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10">
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatarUrl || '/unipapers-ulogo.png'}
            alt="Avatar"
            className="h-16 w-16 rounded-full border border-slate-200 object-cover"
          />
          <div>
            <h1 className="text-xl font-bold text-slate-900">{user?.fullName || 'Student'}</h1>
            <p className="text-sm text-slate-500">{user?.email}</p>
            <p className="text-xs text-blue-600">
              Reputation: {user?.reputation || 0} · {user?.emailVerified ? 'Verified' : 'Unverified'}
            </p>
          </div>
        </div>
        {!user?.emailVerified && (
          <Link to="/verify-email" className="rounded-xl bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-700">
            Verify email
          </Link>
        )}
      </div>

      {msg && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{msg}</p>}

      <form onSubmit={saveProfile} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">Edit Profile</h2>
        <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <input value={program} onChange={(e) => setProgram(e.target.value)} placeholder="Program" className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm" />
          <input type="number" min={1} max={8} value={semester} onChange={(e) => setSemester(e.target.value)} className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm" />
        </div>
        <label className="block text-xs font-medium text-slate-600">
          Upload Avatar
          <input type="file" accept="image/*" onChange={uploadAvatar} className="mt-1 block text-xs" />
        </label>
        <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Save Changes</button>
      </form>

      <form onSubmit={changePassword} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">Change Password</h2>
        <input type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Current password" className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm" />
        <input type="password" required minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password (8+ chars)" className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm" />
        <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Update Password</button>
      </form>

      <div className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/50 p-5">
        <span className="text-sm text-rose-700">Delete account permanently</span>
        <button type="button" onClick={deleteAccount} className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white">
          Delete Account
        </button>
      </div>
    </div>
  )
}