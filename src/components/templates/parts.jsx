import { SECTION_DEFS } from '../../data/schema'
import { safeUrl, prettyUrl } from '../../utils/helpers'

const lines = (t = '') => t.split('\n').map((l) => l.trim()).filter(Boolean)
const filled = (item) => Object.entries(item).some(([k, v]) => k !== 'id' && v?.trim())
export const visibleItems = (resume, key) => resume.sections[key].filter(filled)

export function Contacts({ personal: p, className = '' }) {
  return (
    <ul className={className}>
      {p.email && <li><a href={`mailto:${p.email}`}>{p.email}</a></li>}
      {p.phone && <li>{p.phone}</li>}
      {p.location && <li>{p.location}</li>}
      {['github', 'linkedin', 'website'].map((k) => {
        const url = safeUrl(p[k])
        return url ? <li key={k}><a href={url} target="_blank" rel="noreferrer">{prettyUrl(url)}</a></li> : null
      })}
    </ul>
  )
}

function Bullets({ text }) {
  const list = lines(text)
  if (!list.length) return null
  return <ul className="mt-1 list-disc pl-4">{list.map((l, i) => <li key={i}>{l}</li>)}</ul>
}

function Row({ left, right }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="font-bold">{left}</h3>
      {right && <span className="shrink-0 opacity-70">{right}</span>}
    </div>
  )
}

const renderers = {
  education: (i) => (<><Row left={i.degree} right={i.date} /><p>{[i.school, i.grade].filter(Boolean).join(', ')}</p></>),
  skills: (i) => (<p>{i.group && <strong>{i.group}: </strong>}{i.items}</p>),
  projects: (i) => (
    <>
      <Row left={i.name} right={i.tech} />
      {safeUrl(i.link) && <a className="underline opacity-70" href={safeUrl(i.link)} target="_blank" rel="noreferrer">{prettyUrl(safeUrl(i.link))}</a>}
      <Bullets text={i.details} />
    </>
  ),
  experience: (i) => (<><Row left={[i.role, i.company].filter(Boolean).join(', ')} right={i.date} /><Bullets text={i.details} /></>),
  certificates: (i) => <Row left={[i.name, i.issuer].filter(Boolean).join(', ')} right={i.date} />,
}

export function SectionBody({ resume, section }) {
  return (
    <div className="space-y-[0.7em]">
      {visibleItems(resume, section).map((item) => <div key={item.id} className="cv-item">{renderers[section](item)}</div>)}
    </div>
  )
}

export const orderedSections = (resume) =>
  resume.order.filter((k) => visibleItems(resume, k).length).map((key) => ({ key, title: SECTION_DEFS[key].title }))
