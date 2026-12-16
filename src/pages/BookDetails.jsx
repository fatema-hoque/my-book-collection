import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import books from '../data/items'
import { Rating } from '../components/ItemCard'
import NotFound from './NotFound'

export default function BookDetails() {
  const { id } = useParams()
  const book = books.find((b) => String(b.id) === id)
  if (!book) return <NotFound />

  return (
    <section>
      <Link to="/items" className="btn"><ArrowLeft size={18} /> Back to Books</Link>
      <div className="panel details">
        <img src={book.image} alt={`Cover of ${book.title}`} />
        <div>
          <span className="tag">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="muted">by {book.author}</p>
          <p>Published in {book.year}</p>
          <Rating value={book.rating} />
          <p>{book.description}</p>
        </div>
      </div>
    </section>
  )
}
