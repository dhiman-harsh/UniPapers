import CategoryCard from './CategoryCard'

const ITEMS = [
  { title: 'BCA', subtitle: 'Bachelor of Computer Applications', to: '/papers?program=bca' },
  { title: 'B.Tech', subtitle: 'Engineering & Computing', to: '/papers?program=btech' },
  { title: 'B.Sc', subtitle: 'Sciences & Life Sciences', to: '/papers?program=bsc' },
  { title: 'AEC / SEC', subtitle: 'Ability & Skill Courses', to: '/papers?course=sec' },
]

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h2 className="text-xl font-bold text-slate-900">Browse by Program & Course</h2>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <CategoryCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  )
}