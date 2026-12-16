import { Link } from 'react-router-dom'
import books from '../data/items'
import ItemCard from '../components/ItemCard'

export default function Home() {
  const featured = [...books].sort((a, b) => b.rating - a.rating).slice(0, 3)
  return (
    <>
      <section className="hero">
        <div>
          <h1>Welcome to My Book Collection</h1>
          <p>Stories that stay with you and ideas that change how you think, all on one shelf.</p>
          <Link to="/items" className="btn">Explore Collection</Link>
          <p><strong>{books.length}</strong> books on the shelf</p>
        </div>
        <div className="shelf" aria-hidden="true">
          {featured.map((b) => <img key={b.id} src={b.image} alt="" />)}
        </div>
      </section>
      <section>
        <h2>Featured books</h2>
        <div className="grid">{featured.map((b) => <ItemCard key={b.id} book={b} />)}</div>
      </section>
    </>
  )
}
