import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FileText, Clock, CheckCircle2, XCircle, Eye, ArrowRight,
} from 'lucide-react'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function StatusBadge({ status }) {
  const normalized = status === 'verified' ? 'approved' : status
  const styles = {
    approved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    rejected: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  }
  const labels = { approved: 'Approved', pending: 'Pending', rejected: 'Hidden' }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        styles[normalized] || styles.pending
      }`}
    >
      {labels[normalized] || 'Pending'}
    </span>
  )
}

function Toggle({ checked, disabled, onChange }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onChange}
      aria-label="Toggle visibility"
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-60 ${
        checked ? 'bg-emerald-500' : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

export default function AdminHome() {
  const [papers, setPapers] = useState(null)
  const [busyId, setBusyId] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const sessionId = localStorage.getItem('sessionId')
    if (!sessionId) {
      navigate('/admin/login', { replace: true })
      return
    }

    let active = true
    ;(async () => {
      try {
        const response = await fetch(`${API_BASE}/admin/queue`, {
          headers: { id: sessionId },
        })
        if (response.status === 401) {
          localStorage.removeItem('sessionId')
          navigate('/admin/login', { replace: true })
          return
        }
        const result = await response.json()
        if (!active) return
        if (result.success) {
          setPapers(Array.isArray(result.papers) ? result.papers : [])
        } else {
          navigate('/admin/login', { replace: true })
        }
      } catch (err) {
        if (active) alert(`ERROR: ${err.message}`)
      }
    })()

    return () => {
      active = false
    }
  }, [navigate])

  const toggleStatus = async (paper) => {
    const sessionId = localStorage.getItem('sessionId')
    const isApproved = paper.status === 'verified' || paper.approved
    const nextStatus = isApproved ? 'rejected' : 'verified'
    const id = paper._id

    setBusyId(id)
    try {
      const res = await fetch(`${API_BASE}/admin/papers/${id}/moderate`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          id: sessionId || '',
        },
        body: JSON.stringify({ status: nextStatus }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setPapers((prev) =>
          (prev || []).map((p) => (p._id === id ? data.paper : p))
        )
      }
    } finally {
      setBusyId(null)
    }
  }

  const stats = useMemo(() => {
    const list = papers || []
    const pending = list.filter((p) => p.status === 'pending').length
    const approved = list.filter((p) => p.status === 'verified' || p.approved).length
    const rejected = list.filter((p) => p.status === 'rejected').length
    return [
      { label: 'Total Queue', value: list.length, icon: FileText, bg: 'bg-slate-100', fg: 'text-slate-600' },
      { label: 'Pending Review', value: pending, icon: Clock, bg: 'bg-amber-100', fg: 'text-amber-600' },
      { label: 'Approved', value: approved, icon: CheckCircle2, bg: 'bg-emerald-100', fg: 'text-emerald-600' },
      { label: 'Hidden', value: rejected, icon: XCircle, bg: 'bg-rose-100', fg: 'text-rose-600' },
    ]
  }, [papers])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview of pending submissions and flagged papers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, bg, fg }) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${bg} ${fg}`}>
                <Icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-800">Recent Submissions</h2>
            <p className="text-xs text-slate-500">Approve or hide papers before they go live.</p>
          </div>
          <Link
            to="/admin/papers"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">Paper</th>
                <th className="px-6 py-3 font-medium">Course & Semester</th>
                <th className="px-6 py-3 font-medium">Reports</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Visible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {papers ? (
                papers.length ? (
                  papers.map((paper) => {
                    const isApproved = paper.status === 'verified' || paper.approved
                    const uploader =
                      typeof paper.uploadedBy === 'object'
                        ? paper.uploadedBy?.fullName || paper.uploadedBy?.email
                        : paper.uploadedBy
                    return (
                      <tr key={paper._id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4">
                          <p className="font-medium uppercase text-slate-800">{paper.subjectName}</p>
                          <p className="text-xs text-slate-500">{uploader || 'Contributor'}</p>
                        </td>
                        <td className="px-6 py-4 text-sm uppercase text-slate-600">
                          {paper.program} · Sem {paper.semester}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {paper.reports?.length || 0}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={paper.status || (isApproved ? 'verified' : 'pending')} />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Toggle
                              checked={isApproved}
                              disabled={busyId === paper._id}
                              onChange={() => toggleStatus(paper)}
                            />
                            <Link
                              to={`/papers/${paper._id}`}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                              <Eye size={16} />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                      No pending or reported papers in queue.
                    </td>
                  </tr>
                )
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-sm text-slate-500">
                    Loading...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}