import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange }) {
  return (
    <label className="search">
      <Search size={18} />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title or author" aria-label="Search by title or author" />
    </label>
  )
}
