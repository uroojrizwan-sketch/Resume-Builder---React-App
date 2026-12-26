import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Templates from './pages/Templates'
import Builder from './pages/Builder'
import MyResumes from './pages/MyResumes'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/templates" element={<Templates />} />
      <Route path="/builder/:id" element={<Builder />} />
      <Route path="/my-resumes" element={<MyResumes />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
