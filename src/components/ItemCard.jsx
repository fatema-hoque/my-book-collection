import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'

export function Rating({ value }) {
  return (
    <span className="rating" aria-label={`Rated ${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={16} fill={n <= Math.round(value) ? 'currentColor' : 'none'} />
      ))}
      <b>{value}</b>
    </span>
  )
}

export default function ItemCard({ book }) {
  return (
    <article className="card">
      <img src={book.image} alt={`Cover of ${book.title}`} />
      <span className="tag">{book.category}</span>
      <h3>{book.title}</h3>
      <p className="muted">{book.author}, {book.year}</p>
      <Rating value={book.rating} />
      <Link to={`/items/${book.id}`} className="btn">View Details</Link>
    </article>
  )
}
