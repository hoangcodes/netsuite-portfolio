import { Link, NavLink } from 'react-router-dom'
import Container from '@/components/layout/Container.jsx'

export default function Header() {
  const navClass = ({ isActive }) =>
    `transition-colors hover:text-ink ${isActive ? 'text-ink' : ''}`

  return (
    <header className="py-5">
      <Container>
        <nav className="flex items-center justify-between text-sm">
          <Link
            to="/"
            className="font-medium tracking-tight hover:text-accent"
          >
            NS
          </Link>
          <div className="flex items-center gap-6 text-ink-muted">
            <NavLink to="/" end className={navClass}>
              Work
            </NavLink>
            <NavLink to="/recognition" className={navClass}>
              Recognition
            </NavLink>
          </div>
        </nav>
      </Container>
    </header>
  )
}
