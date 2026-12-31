import { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowBigUp, Download, Flag } from 'lucide-react'
import Spinner from '../components/Spinner'
import { authContext } from '../../context/Auth.jsx'
import { fetchPaperById, reportPaper, toggleUpvote, trackDownload } from '../lib/papersStore'

export default function IndividualPaper() {
  const { id } = useParams()
  const { token, logout } = useContext(authContext)
  const [paper, setPaper] = useState(null)
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetchPaperById(id)
      .then(setPaper)
      .catch(() => setPaper(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <Spinner />
  if (!paper) return <div className="p-10 text-center text-sm text-slate-500">Paper not found.</div>

  const handleUpvote = async () => {
    if (!token) return setMsg('Please sign in to upvote.')
    try {
      const res = await toggleUpvote(id, token, logout)
      setPaper((prev) => ({ ...prev, upvotes: res.upvotes }))
    } catch (err) {
      setMsg(err.message)
    }
  }

  const handleDownload = async (url) => {
    try {
      const res = await trackDownload(id)
      setPaper((prev) => ({ ...prev, downloads: res.downloads }))
    } catch {}
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleReport = async () => {
    const reason = window.prompt('Why are you reporting this paper?')
    if (!reason) return
    try {
      await reportPaper(id, reason, token)
      setMsg('Report submitted for admin review.')
    } catch (err) {
      setMsg(err.message)
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
        <div>
          <p className="text-xs font-semibold uppercase text-blue-600">
            {paper.program} · {paper.course} · Sem {paper.semester} · {paper.year}
          </p>
          <h1 className="mt-1 text-2xl font-bold uppercase text-slate-900">{paper.subjectName}</h1>
          <p className="mt-1 text-xs text-slate-500">
            Uploaded by {paper.uploadedBy?.fullName || 'Student'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUpvote}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium hover:bg-slate-50"
          >
            <ArrowBigUp size={18} /> {paper.upvotes || 0}
          </button>
          <button
            type="button"
            onClick={handleReport}
            className="inline-flex items-center gap-1 rounded-xl border border-rose-200 px-3.5 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50"
          >
            <Flag size={15} /> Report
          </button>
        </div>
      </div>

      {msg && (
        <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm text-blue-800">
          {msg}
        </div>
      )}

      <div className="mt-6 space-y-4">
        {(paper.paperUrl || []).map((url, idx) => (
          <div key={url} className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">Page / File {idx + 1}</span>
              <button
                type="button"
                onClick={() => handleDownload(url)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Download size={14} /> Open & Track ({paper.downloads || 0})
              </button>
            </div>
            <iframe src={url} title={`Paper ${idx + 1}`} className="h-[520px] w-full rounded-xl border border-slate-100" />
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link to="/papers" className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to all papers
        </Link>
      </div>
    </div>
  )
}