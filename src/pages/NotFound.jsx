import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="panel">
      <h1>Page not found</h1>
      <p>That page or book isn’t on our shelf.</p>
      <Link to="/" className="btn">Go home</Link>
    </section>
  )
}
