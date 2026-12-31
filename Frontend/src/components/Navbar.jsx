import { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Upload, User, LogOut } from 'lucide-react'
import { authContext } from '../../context/Auth.jsx'

export default function Navbar() {
  const { isLoggedIn, user, logout } = useContext(authContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <img src="/unipapers-ulogo.png" alt="Unipapers" className="h-8 w-8 object-contain" />
          <span>Uni<span className="text-blue-600">Papers</span></span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium">
          <NavLink
            to="/papers"
            className={({ isActive }) =>
              isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
            }
          >
            Browse Papers
          </NavLink>
          <Link
            to="/papers/upload"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-white hover:bg-blue-700"
          >
            <Upload size={15} /> Upload
          </Link>
          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-slate-700 hover:bg-slate-50"
              >
                <User size={15} /> {user?.fullName?.split(' ')[0] || 'Profile'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-xl border border-slate-200 px-3.5 py-2 text-slate-700 hover:bg-slate-50"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}