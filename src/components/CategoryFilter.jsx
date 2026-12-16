export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="chips" role="group" aria-label="Filter by category">
      {['All', ...categories].map((c) => (
        <button key={c} className={c === selected ? 'chip active' : 'chip'}
          aria-pressed={c === selected} onClick={() => onSelect(c)}>{c}</button>
      ))}
    </div>
  )
}
