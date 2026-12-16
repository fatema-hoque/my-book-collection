import { BookOpen } from 'lucide-react'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <p className="logo"><BookOpen /> My Book Collection</p>
      <p>A small shelf of books worth reading again.</p>
      <p>© {year} My Book Collection</p>
    </footer>
  )
}
