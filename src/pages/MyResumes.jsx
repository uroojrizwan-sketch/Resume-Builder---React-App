import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-hot-toast'
import { Copy, Trash2, Upload, Plus, Pencil } from 'lucide-react'
import Header from '../components/ui/Header'
import ScaledSheet from '../components/preview/ScaledSheet'
import { actions } from '../features/resumeSlice'
import { normalizeResume } from '../data/schema'
import useCreateResume from './useCreateResume'

export default function MyResumes() {
  const list = useSelector((s) => s.resumes.list)
  const dispatch = useDispatch()
  const create = useCreateResume()

  const importFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!data?.personal || !data?.sections) throw new Error()
      dispatch(actions.added(normalizeResume(data)))
      toast.success('Resume imported')
    } catch {
      toast.error('That file is not a Folio backup. Choose a .json file made with "Backup".')
    }
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-extrabold">My resumes</h1>
          <div className="flex gap-2">
            <label className="btn-ghost focus-within:ring-2 focus-within:ring-brand"><Upload size={16} /> Import backup
              <input type="file" accept=".json,application/json" className="sr-only" onChange={importFile} />
            </label>
            <button className="btn-primary" onClick={() => create()}><Plus size={16} /> New resume</button>
          </div>
        </div>
        {!list.length && <p className="rounded-2xl bg-white p-10 text-center text-muted">No resumes yet. Create a new one or import a backup file.</p>}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <article key={r.id} className="min-w-0 rounded-2xl bg-white p-4">
              <Link to={`/builder/${r.id}`} aria-label={`Edit ${r.label}`} className="block h-72 overflow-hidden rounded-lg border border-line">
                <div inert><ScaledSheet resume={r} /></div>
              </Link>
              <h2 className="mt-3 truncate font-bold">{r.label}</h2>
              <p className="text-xs text-muted">Edited {new Date(r.updatedAt).toLocaleDateString()}</p>
              <div className="mt-3 flex items-center gap-1">
                <Link className="btn-ghost mr-auto" to={`/builder/${r.id}`}><Pencil size={14} /> Edit</Link>
                <button className="icon-btn" aria-label="Duplicate" onClick={() => { dispatch(actions.added(normalizeResume({ ...r, label: `${r.label} copy` }))); toast.success('Duplicated') }}><Copy size={18} /></button>
                <button className="icon-btn hover:text-red-600" aria-label="Delete" onClick={() => confirm(`Delete "${r.label}"? This cannot be undone.`) && dispatch(actions.removed(r.id))}><Trash2 size={18} /></button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
