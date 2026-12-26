import { Link } from 'react-router-dom'
import Header from '../components/ui/Header'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="px-5 py-24 text-center">
        <h1 className="text-3xl font-extrabold">Page not found</h1>
        <p className="mt-2 text-muted">This page or resume does not exist in this browser.</p>
        <Link to="/my-resumes" className="btn-primary mt-6">Open my resumes</Link>
      </main>
    </>
  )
}
