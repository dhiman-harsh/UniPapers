import { Link } from 'react-router-dom'
import { ArrowBigUp, Download, FileText } from 'lucide-react'

export default function PaperCard({ paper }) {
  return (
    <Link
      to={`/papers/${paper._id}`}
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
    >
      <div>
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-blue-600">
          <span className="uppercase">{paper.program} · Sem {paper.semester}</span>
          <span>{paper.year}</span>
        </div>
        <h3 className="mt-2 text-base font-semibold uppercase text-slate-900 line-clamp-2">
          {paper.subjectName}
        </h3>
        <p className="mt-1 text-xs uppercase text-slate-500">
          {paper.course || 'other'} · {paper.examType || 'End Sem'}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1">
          <FileText size={14} /> {paper.paperUrl?.length || 1} file(s)
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <ArrowBigUp size={15} /> {paper.upvotes || 0}
          </span>
          <span className="inline-flex items-center gap-1">
            <Download size={14} /> {paper.downloads || 0}
          </span>
        </div>
      </div>
    </Link>
  )
}