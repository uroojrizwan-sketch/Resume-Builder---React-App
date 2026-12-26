import { useDispatch } from 'react-redux'
import { toast } from 'react-hot-toast'
import { ImagePlus, Trash2 } from 'lucide-react'
import { actions } from '../../features/resumeSlice'
import { resizeImage } from '../../utils/helpers'
import Field from './Field'

const FIELDS = [
  ['name', 'Full name', 'Your name'], ['title', 'Job title', 'Frontend Developer'],
  ['email', 'Email', 'you@example.com', 'email'], ['phone', 'Phone', '+92 3xx xxxxxxx', 'tel'],
  ['location', 'City, country', 'Haripur, Pakistan'], ['github', 'GitHub', 'github.com/you'],
  ['linkedin', 'LinkedIn', 'linkedin.com/in/you'], ['website', 'Website', 'yoursite.com'],
]

export default function PersonalForm({ resume }) {
  const dispatch = useDispatch()
  const set = (field) => (value) => dispatch(actions.personalChanged({ id: resume.id, field, value }))
  const p = resume.personal

  const upload = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try { set('photo')(await resizeImage(file)) } catch (err) { toast.error(err.message) }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        {p.photo && <img src={p.photo} alt="Your photo" className="size-14 rounded-full object-cover" />}
        <label className="btn-ghost focus-within:ring-2 focus-within:ring-brand">
          <ImagePlus size={16} /> {p.photo ? 'Change photo' : 'Add photo (optional)'}
          <input type="file" accept="image/*" className="sr-only" onChange={upload} />
        </label>
        {p.photo && <button className="icon-btn" onClick={() => set('photo')('')} aria-label="Remove photo"><Trash2 size={18} /></button>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(([key, label, ph, type]) => <Field key={key} label={label} placeholder={ph} type={type} value={p[key]} onChange={set(key)} />)}
      </div>
      <div>
        <Field area label="Summary" placeholder="Two or three sentences about your skills and the role you want." value={p.summary} onChange={set('summary')} />
        <p className="mt-1 text-xs text-muted">{p.summary.length} characters. Aim for 80 to 300.</p>
      </div>
    </div>
  )
}
