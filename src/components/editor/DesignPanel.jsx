import { useDispatch } from 'react-redux'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import { actions } from '../../features/resumeSlice'
import { COLORS, SECTION_DEFS, TEMPLATES } from '../../data/schema'

function Sortable({ id }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id })
  return (
    <li ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-2 rounded-lg border border-line bg-white p-2 text-sm font-semibold ${isDragging ? 'relative z-10 shadow-lg' : ''}`}>
      <button ref={setActivatorNodeRef} {...attributes} {...listeners} className="icon-btn cursor-grab touch-none" aria-label={`Move ${SECTION_DEFS[id].title}`}><GripVertical size={16} /></button>
      {SECTION_DEFS[id].title}
    </li>
  )
}

const choice = (on) => `cursor-pointer rounded-lg border p-3 text-left text-sm transition ${on ? 'border-brand bg-brand/5 ring-1 ring-brand' : 'border-line hover:border-brand'}`

export default function DesignPanel({ resume }) {
  const dispatch = useDispatch()
  const { id, theme, order } = resume
  const set = (patch) => dispatch(actions.themeChanged({ id, ...patch }))
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))

  const onDragEnd = ({ active, over }) => {
    if (over && active.id !== over.id) dispatch(actions.orderChanged({ id, order: arrayMove(order, order.indexOf(active.id), order.indexOf(over.id)) }))
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 font-bold">Template</h3>
        <div className="grid gap-2 sm:grid-cols-3">
          {TEMPLATES.map((t) => (
            <button key={t.id} className={choice(theme.template === t.id)} aria-pressed={theme.template === t.id} onClick={() => set({ template: t.id })}>
              <span className="block font-bold">{t.name}</span><span className="text-xs text-muted">{t.note}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-bold">Colour</h3>
        <div className="flex flex-wrap items-center gap-3">
          {COLORS.map((c) => (
            <button key={c} aria-label={`Use colour ${c}`} aria-pressed={theme.color === c} onClick={() => set({ color: c })}
              className={`size-8 cursor-pointer rounded-full ${theme.color === c ? 'ring-2 ring-ink ring-offset-2' : ''}`} style={{ background: c }} />
          ))}
          <label className="flex items-center gap-2 text-sm">Custom <input type="color" value={theme.color} onChange={(e) => set({ color: e.target.value })} /></label>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Font
          <select className="input mt-1" value={theme.font} onChange={(e) => set({ font: e.target.value })}>
            <option value="sans">Jakarta (modern)</option><option value="serif">Source Serif (formal)</option><option value="system">Arial (plain)</option>
          </select>
        </label>
        <label className="text-sm font-semibold">Text size: {theme.size}pt
          <input type="range" min="9" max="12" step="0.5" value={theme.size} className="mt-3 w-full accent-brand" onChange={(e) => set({ size: Number(e.target.value) })} />
        </label>
      </div>
      <div>
        <h3 className="mb-1 font-bold">Section order</h3>
        <p className="mb-2 text-sm text-muted">Drag the handle, or focus it and press Space, then the arrow keys.</p>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={order} strategy={verticalListSortingStrategy}>
            <ul className="space-y-2">{order.map((key) => <Sortable key={key} id={key} />)}</ul>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  )
}
