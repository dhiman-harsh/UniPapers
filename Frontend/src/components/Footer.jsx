import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} UniPapers. Verified student archive.</p>
        <div className="flex items-center gap-5">
          <Link to="/papers" className="hover:text-slate-900">Papers</Link>
          <Link to="/papers/upload" className="hover:text-slate-900">Upload</Link>
          <Link to="/admin/login" className="hover:text-slate-900">Admin</Link>
        </div>
      </div>
    </footer>
  )
}