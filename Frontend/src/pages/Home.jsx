import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar'
import Categories from '../components/Categories'
import PaperCard from '../components/PaperCard'
import Spinner from '../components/Spinner'
import { fetchPapers } from '../lib/papersStore'

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [papers, setPapers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPapers()
      .then((list) => setPapers(list.slice(0, 6)))
      .catch(() => setPapers([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            Verified PYQ Archive
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Find past exam papers in seconds
          </h1>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Search verified question papers by subject, program, semester, and year.
          </p>
          <div className="mt-6">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={(q) => navigate(`/papers${q ? `?q=${encodeURIComponent(q)}` : ''}`)}
            />
          </div>
        </div>
      </section>

      <Categories />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <h2 className="text-xl font-bold text-slate-900">Top Verified Papers</h2>
        {loading ? (
          <Spinner />
        ) : papers.length ? (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {papers.map((p) => <PaperCard key={p._id} paper={p} />)}
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-500">No verified papers yet.</p>
        )}
      </section>
    </div>
  )
}