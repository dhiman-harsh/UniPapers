import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

// /**
//  * @param {string} abbr  - Course abbreviation, e.g. "BA", "BCA"
//  * @param {string} name  - Full form, e.g. "Bachelor of Arts"
//  * @param {string} [to]  - Optional link. Card is clickable only if provided.
//  * @param {number} [count] - Optional paper count, shown at bottom.
//  */
const CategoryCard = ({ abbr, name, to, count }) => {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="text-2xl font-semibold tracking-tight text-slate-900">
          {abbr}
        </span>
        {to && (
          <ArrowUpRight
            size={16}
            strokeWidth={2}
            className="mt-1 shrink-0 text-slate-300 group-hover:text-blue-600"
          />
        )}
      </div>

      <p className="mt-1 text-sm text-slate-500">{name}</p>

      {/* {count !== undefined && (
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          {count} {count === 1 ? "paper" : "papers"}
        </p>
      )} */}
    </>
  )

  const baseClass =
    "group flex flex-col border border-slate-200 border-l-4 border-l-blue-600 bg-white p-5 rounded-lg " +
    (to ? "hover:border-slate-300 hover:border-l-blue-700" : "")

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {content}
      </Link>
    )
  }

  return <div className={baseClass}>{content}</div>
}

export default CategoryCard