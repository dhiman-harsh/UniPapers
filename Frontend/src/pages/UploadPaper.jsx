import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { authContext } from '../../context/Auth.jsx'
import { COURSE_OPTIONS, uploadPaper } from '../lib/papersStore'

export default function UploadPaper() {
  const { token, isLoggedIn, logout } = useContext(authContext)
  const [form, setForm] = useState({
    subjectName: '',
    program: 'bca',
    course: 'core',
    semester: '1',
    year: String(new Date().getFullYear()),
    examType: 'End Sem',
  })
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [duplicateId, setDuplicateId] = useState('')
  const [success, setSuccess] = useState('')

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900">Sign in required</h1>
        <p className="mt-2 text-sm text-slate-500">Login to upload question papers.</p>
        <Link to="/login" className="mt-4 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white">
          Go to Login
        </Link>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setDuplicateId('')
    setSuccess('')

    if (!files.length) return setError('Please attach at least one PDF or image.')

    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.append(k, v))
    files.forEach((f) => fd.append('files', f))

    setLoading(true)
    try {
      await uploadPaper(fd, token, logout)
      setSuccess('Paper submitted for admin verification.')
      setFiles([])
    } catch (err) {
      setError(err.message)
      if (err.data?.duplicate && err.data?.existingId) {
        setDuplicateId(err.data.existingId)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-7">
        <h1 className="text-2xl font-bold text-slate-900">Upload Question Paper</h1>
        <p className="mt-1 text-sm text-slate-500">Duplicate files are automatically blocked via SHA-256.</p>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
            {error}
            {duplicateId && (
              <Link to={`/papers/${duplicateId}`} className="ml-2 font-semibold underline">
                View existing paper
              </Link>
            )}
          </div>
        )}
        {success && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input
            required
            value={form.subjectName}
            onChange={(e) => setForm({ ...form, subjectName: e.target.value })}
            placeholder="Subject name (e.g. Operating Systems)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              value={form.program}
              onChange={(e) => setForm({ ...form, program: e.target.value })}
              placeholder="Program (bca, btech)"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              {COURSE_OPTIONS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <input
              type="number"
              min={1}
              max={8}
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="number"
              min={2000}
              max={2035}
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={form.examType}
              onChange={(e) => setForm({ ...form, examType: e.target.value })}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option>End Sem</option>
              <option>Mid Sem</option>
              <option>Practical</option>
              <option>Practical / End</option>
            </select>
          </div>
          <input
            type="file"
            multiple
            accept="application/pdf,image/*"
            onChange={(e) => setFiles(Array.from(e.target.files || []))}
            className="w-full rounded-xl border border-slate-200 p-2.5 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? 'Uploading...' : 'Submit for verification'}
          </button>
        </form>
      </div>
    </div>
  )
}