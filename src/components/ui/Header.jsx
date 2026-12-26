import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  const link = ({ isActive }) => `text-sm font-semibold ${isActive ? 'text-brand' : 'text-muted hover:text-ink'}`
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
      <Link to="/" className="flex items-center gap-2 text-lg font-extrabold">
        <img src="/favicon.svg" alt="" className="size-7" /> Folio
      </Link>
      <nav className="flex gap-6">
        <NavLink to="/templates" className={link}>Templates</NavLink>
        <NavLink to="/my-resumes" className={link}>My resumes</NavLink>
      </nav>
    </header>
  )
}
