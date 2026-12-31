import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import PaperCard from '../components/PaperCard'
import Spinner from '../components/Spinner'
import { COURSE_OPTIONS, fetchPapers } from '../lib/papersStore'

export default function Papers() {
  const [params, setParams] = useSearchParams()
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState(params.get('q') || '')

  const program = params.get('program') || ''
  const course = params.get('course') || ''
  const semester = params.get('semester') || ''
  const year = params.get('year') || ''

  useEffect(() => {
    setLoading(true)
    fetchPapers({ program, course, semester, year, q: params.get('q') || '' })
      .then(setPapers)
      .catch(() => setPapers([]))
      .finally(() => setLoading(false))
  }, [program, course, semester, year, params])

  const updateParam = (key, val) => {
    const next = new URLSearchParams(params)
    if (val) next.set(key, val)
    else next.delete(key)
    setParams(next)
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Question Papers</h1>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-5">
        <div className="md:col-span-2">
          <SearchBar
            value={q}
            onChange={setQ}
            onSubmit={(val) => updateParam('q', val.trim())}
          />
        </div>
        <input
          value={program}
          onChange={(e) => updateParam('program', e.target.value)}
          placeholder="Program (e.g. bca)"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
        />
        <select
          value={course}
          onChange={(e) => updateParam('course', e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          <option value="">All Courses</option>
          {COURSE_OPTIONS.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
        <input
          type="number"
          min={1}
          max={8}
          value={semester}
          onChange={(e) => updateParam('semester', e.target.value)}
          placeholder="Semester (1-8)"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
        />
      </div>

      {loading ? (
        <Spinner />
      ) : papers.length ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {papers.map((p) => <PaperCard key={p._id} paper={p} />)}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm text-slate-500">No matching verified papers found.</p>
          <button
            type="button"
            onClick={() => {
              setQ('')
              setParams({})
            }}
            className="mt-3 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  )
}