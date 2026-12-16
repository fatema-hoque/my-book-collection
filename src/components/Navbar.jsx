import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BookOpen, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="navbar">
      <nav className="container nav-inner">
        <Link to="/" className="logo" onClick={close}><BookOpen /> My Book Collection</Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/items" onClick={close}>Books</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
        </div>
      </nav>
    </header>
  )
}
