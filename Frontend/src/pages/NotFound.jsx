import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-4xl font-bold text-slate-900">404</h1>
      <p className="mt-2 text-sm text-slate-500">Page not found.</p>
      <Link to="/" className="mt-5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
        Back Home
      </Link>
    </div>
  )
}