// Draws a simple SVG cover, so images work offline and never break
function cover(lines, author, from, to) {
  const title = lines.map((t, i) => `<text x="150" y="${150 + i * 40}" font-size="32" font-weight="bold">${t}</text>`).join('')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="440" viewBox="0 0 300 440"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="300" height="440" fill="url(#g)"/><rect x="18" y="18" width="264" height="404" fill="none" stroke="#fff" opacity=".5"/><g fill="#fff" text-anchor="middle" font-family="Georgia,serif">${title}<text x="150" y="385" font-size="18">${author}</text></g></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const book = (id, title, author, category, year, rating, lines, colors, description) =>
  ({ id, title, author, category, year, rating, description, image: cover(lines, author, ...colors) })

const books = [
  book(1, 'The Alchemist', 'Paulo Coelho', 'Fiction', 1988, 4.5, ['The', 'Alchemist'], ['#d97706', '#7c2d12'],
    'Santiago, a young shepherd, travels from Spain to the Egyptian desert in search of treasure, and learns to listen to his heart along the way.'),
  book(2, 'Atomic Habits', 'James Clear', 'Self-help', 2018, 4.8, ['Atomic', 'Habits'], ['#0f766e', '#134e4a'],
    'A practical guide to building good habits and breaking bad ones through small, consistent changes that compound over time.'),
  book(3, 'Harry Potter', 'J.K. Rowling', 'Fantasy', 1997, 4.9, ['Harry', 'Potter'], ['#7654df', '#1e1b4b'],
    'An orphaned boy discovers he is a wizard and begins his first year at Hogwarts, where friendship and danger await.'),
  book(4, 'Rich Dad Poor Dad', 'Robert Kiyosaki', 'Finance', 1997, 4.6, ['Rich Dad', 'Poor Dad'], ['#6d28d9', '#be185d'],
    'Lessons about money, assets and financial independence, told through the contrasting advice of two father figures.'),
  book(5, 'The Psychology of Money', 'Morgan Housel', 'Finance', 2020, 4.7, ['The', 'Psychology', 'of Money'], ['#15803d', '#14532d'],
    'Short stories showing how behaviour, patience and emotion shape financial decisions more than technical knowledge does.'),
  book(6, 'Think and Grow Rich', 'Napoleon Hill', 'Self-help', 1937, 4.4, ['Think and', 'Grow Rich'], ['#b91c1c', '#450a0a'],
    'A classic on goal setting, persistence and mindset, drawn from the author’s study of successful people.'),
]

export const categories = [...new Set(books.map((b) => b.category))]
export default books
