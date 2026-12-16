import { useState } from 'react'
import books, { categories } from '../data/items'
import ItemCard from '../components/ItemCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'

const sorters = {
  title: (a, b) => a.title.localeCompare(b.title),
  rating: (a, b) => b.rating - a.rating,
  year: (a, b) => b.year - a.year,
}

export default function Items() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('title')

  const query = search.trim().toLowerCase()
  // filter() returns a new array, so sorting it leaves the data unchanged
  const results = books
    .filter((b) => category === 'All' || b.category === category)
    .filter((b) => `${b.title}\n${b.author}`.toLowerCase().includes(query))
    .sort(sorters[sort])

  const reset = () => { setSearch(''); setCategory('All') }

  return (
    <section>
      <h1>My Book Collection</h1>
      <div className="toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort books">
          <option value="title">Alphabetical</option>
          <option value="rating">Highest rating</option>
          <option value="year">Newest publications</option>
        </select>
      </div>
      <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
      <p className="muted" role="status">Showing {results.length} of {books.length} books</p>
      {results.length ? (
        <div className="grid">{results.map((b) => <ItemCard key={b.id} book={b} />)}</div>
      ) : (
        <div className="panel">
          <p>No books match your search.</p>
          <button className="btn" onClick={reset}>Clear filters</button>
        </div>
      )}
    </section>
  )
}
