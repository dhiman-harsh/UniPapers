import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Layout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const showBackButton = pathname !== '/'

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="relative flex flex-1 flex-col">
        {showBackButton && (
          <div className="mx-auto w-full max-w-7xl px-4 pt-4 sm:px-6">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-600"
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </button>
          </div>
        )}
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}