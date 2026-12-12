import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FileText, Clock, CheckCircle2, XCircle, Eye, ArrowRight,
} from 'lucide-react'

const initialPapers = [
  { id: 1, title: 'Attention Is All You Need', author: 'Ashish Vaswani', category: 'Machine Learning', date: 'Dec 10, 2025', status: 'approved' },
  { id: 2, title: 'A Survey on Retrieval-Augmented Generation', author: 'Priya Sharma', category: 'NLP', date: 'Dec 09, 2025', status: 'pending' },
  { id: 3, title: 'Scaling Laws for Neural Language Models', author: 'Jared Kaplan', category: 'Machine Learning', date: 'Dec 08, 2025', status: 'approved' },
  { id: 4, title: 'Segment Anything in Medical Images', author: 'Jun Ma', category: 'Computer Vision', date: 'Dec 07, 2025', status: 'pending' },
  { id: 5, title: 'On the Dangers of Stochastic Parrots', author: 'Emily Bender', category: 'Ethics', date: 'Dec 06, 2025', status: 'rejected' },
  { id: 6, title: 'Denoising Diffusion Probabilistic Models', author: 'Jonathan Ho', category: 'Generative AI', date: 'Dec 05, 2025', status: 'approved' },
]

function StatusBadge({ status }) {
  const styles = {
    approved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    rejected: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  }
  const labels = { approved: 'Approved', pending: 'Pending', rejected: 'Hidden' }
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {labels[status]}
    </span>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-label="Toggle visibility"
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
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
  const [papers, setPapers] = useState(initialPapers)

  const approved = papers.filter((p) => p.status === 'approved').length
  const pending = papers.filter((p) => p.status === 'pending').length
  const rejected = papers.filter((p) => p.status === 'rejected').length

  const toggleStatus = (id) => {
    setPapers((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'approved' ? 'rejected' : 'approved' }
          : p
      )
    )
  }

  const stats = [
    { label: 'Total Papers', value: papers.length, icon: FileText, bg: 'bg-slate-100', fg: 'text-slate-600' },
    { label: 'Pending Review', value: pending, icon: Clock, bg: 'bg-amber-100', fg: 'text-amber-600' },
    { label: 'Approved', value: approved, icon: CheckCircle2, bg: 'bg-emerald-100', fg: 'text-emerald-600' },
    { label: 'Hidden', value: rejected, icon: XCircle, bg: 'bg-rose-100', fg: 'text-rose-600' },
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview of your platform's papers and activity.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, bg, fg }) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">
                  {value}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${bg} ${fg}`}
              >
                <Icon size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent papers table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-800">
              Recent Submissions
            </h2>
            <p className="text-xs text-slate-500">
              Approve or hide papers before they go live.
            </p>
          </div>
          <Link
            to="/admin/papers"
            className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3 font-medium">Paper</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Visible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {papers.map((paper) => (
                <tr key={paper.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">{paper.title}</p>
                    <p className="text-xs text-slate-500">{paper.author}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {paper.category}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {paper.date}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={paper.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Toggle
                        checked={paper.status === 'approved'}
                        onChange={() => toggleStatus(paper.id)}
                      />
                      <Link
                        to={`/papers/${paper.id}`}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <Eye size={16} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}