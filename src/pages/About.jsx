import books, { categories } from '../data/items'

export default function About() {
  const average = books.reduce((sum, b) => sum + b.rating, 0) / books.length
  const stats = [
    ['Books', books.length],
    ['Categories', categories.length],
    ['Average rating', average.toFixed(2)],
    ['Oldest publication', Math.min(...books.map((b) => b.year))],
  ]
  return (
    <section>
      <h1>About the collection</h1>
      <div className="panel">
        <p>This collection brings together fiction, fantasy, finance and self-help books.</p>
        <h2>Why this website</h2>
        <p>It makes the shelf easy to browse: search, filter and sort to find your next read.</p>
      </div>
      <div className="stats">
        {stats.map(([label, value]) => (
          <div className="panel" key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
    </section>
  )
}
