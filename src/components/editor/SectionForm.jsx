import { useDispatch } from 'react-redux'
import { Plus, Trash2, ArrowUp, ArrowDown } from 'lucide-react'
import { actions } from '../../features/resumeSlice'
import { SECTION_DEFS } from '../../data/schema'
import Field from './Field'

export default function SectionForm({ resume, section }) {
  const dispatch = useDispatch()
  const def = SECTION_DEFS[section]
  const items = resume.sections[section]
  const base = { id: resume.id, section }

  return (
    <div className="space-y-4">
      {!items.length && <p className="rounded-lg border border-dashed border-line p-5 text-sm text-muted">Nothing here yet. Add your first {def.itemName} and it will show on your CV.</p>}
      {items.map((item, index) => (
        <fieldset key={item.id} className="rounded-xl border border-line p-4">
          <div className="mb-2 flex justify-end gap-1">
            <button className="icon-btn" aria-label="Move up" disabled={index === 0} onClick={() => dispatch(actions.itemMoved({ ...base, index, step: -1 }))}><ArrowUp size={16} /></button>
            <button className="icon-btn" aria-label="Move down" disabled={index === items.length - 1} onClick={() => dispatch(actions.itemMoved({ ...base, index, step: 1 }))}><ArrowDown size={16} /></button>
            <button className="icon-btn hover:text-red-600" aria-label={`Delete ${def.itemName}`} onClick={() => confirm(`Delete this ${def.itemName}?`) && dispatch(actions.itemRemoved({ ...base, itemId: item.id }))}><Trash2 size={16} /></button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {def.fields.map(([field, label, ph, kind]) => (
              <div key={field} className={kind === 'area' ? 'sm:col-span-2' : ''}>
                <Field area={kind === 'area'} label={label} placeholder={ph} value={item[field]}
                  onChange={(value) => dispatch(actions.itemChanged({ ...base, itemId: item.id, field, value }))} />
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      <button className="btn-ghost w-full" onClick={() => dispatch(actions.itemAdded(base))}><Plus size={16} /> Add {def.itemName}</button>
    </div>
  )
}
