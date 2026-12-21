import { Link } from "react-router-dom"
import { ArrowUpRight, Calendar } from "lucide-react"

// /**
//  * @param {string} title    - Paper/subject name
//  * @param {string} program  - e.g. "BA", "BCA", "B.Com"
//  * @param {string} [course] - e.g. "AEC", "SEC", "VOC", "VAC"
//  * @param {number|string} semester
//  * @param {number|string} year
//  * @param {string} linkTo
//  */
const PaperCard = ({ title, program, course, semester, year, linkTo }) => {
  return (
    <Link
      to={linkTo}
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-blue-200 hover:shadow-md"
    >
      {/* Top: badges + arrow */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {program}
          </span>
          {course && (
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-600">
              {course}
            </span>
          )}
        </div>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600">
          <ArrowUpRight size={15} strokeWidth={2.25} />
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-4 line-clamp-2 text-base font-semibold leading-snug text-slate-900 group-hover:text-blue-700">
        {title}
      </h3>

      {/* Footer */}
      <div className="mt-auto pt-5">
        <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Calendar size={13} className="text-slate-400" />
            Sem {semester}
          </span>
          <span className="h-3 w-px bg-slate-200" />
          <span className="text-xs font-medium text-slate-500">{year}</span>
        </div>
      </div>
    </Link>
  )
}

export default PaperCard