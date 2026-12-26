import { FONTS } from '../../data/schema'
import { Contacts, SectionBody, orderedSections } from './parts'

const Photo = ({ src, className }) => (src ? <img src={src} alt="" className={`size-[24mm] shrink-0 object-cover ${className}`} /> : null)

function Classic({ resume, color }) {
  const p = resume.personal
  const Heading = ({ children }) => <h2 className="mb-[0.5em] border-b pb-[0.2em] text-[1.2em] font-bold" style={{ color, borderColor: color }}>{children}</h2>
  return (
    <>
      <header className="cv-block flex items-center gap-4">
        <div className="flex-1">
          <h1 className="text-[2.4em] font-extrabold">{p.name || 'Your name'}</h1>
          <p className="text-[1.2em] font-semibold" style={{ color }}>{p.title}</p>
          <Contacts personal={p} className="mt-1 flex flex-wrap gap-x-4" />
        </div>
        <Photo src={p.photo} className="rounded-md" />
      </header>
      {p.summary && <section className="cv-block mt-[1.4em]"><Heading>Summary</Heading><p>{p.summary}</p></section>}
      {orderedSections(resume).map(({ key, title }) => (
        <section key={key} className="cv-block mt-[1.4em]"><Heading>{title}</Heading><SectionBody resume={resume} section={key} /></section>
      ))}
    </>
  )
}

function Modern({ resume, color }) {
  const p = resume.personal
  const sections = orderedSections(resume)
  const side = ['skills', 'certificates']
  const Block = ({ title, children }) => (
    <section className="cv-block mb-[1.4em]"><h2 className="mb-[0.5em] text-[1.2em] font-bold" style={{ color }}>{title}</h2>{children}</section>
  )
  const render = (list) => list.map(({ key, title }) => <Block key={key} title={title}><SectionBody resume={resume} section={key} /></Block>)
  return (
    <>
      <header className="cv-block mb-[1.6em] flex items-center gap-5 rounded-xl p-[6mm] text-white" style={{ background: color }}>
        <Photo src={p.photo} className="rounded-full" />
        <div>
          <h1 className="text-[2.4em] font-extrabold">{p.name || 'Your name'}</h1>
          <p className="text-[1.2em]">{p.title}</p>
        </div>
      </header>
      <div className="grid grid-cols-[1fr_2fr] items-start gap-[7mm]">
        <aside>
          <Block title="Contact"><Contacts personal={p} className="space-y-1" /></Block>
          {render(sections.filter((s) => side.includes(s.key)))}
        </aside>
        <div>
          {p.summary && <Block title="Profile"><p>{p.summary}</p></Block>}
          {render(sections.filter((s) => !side.includes(s.key)))}
        </div>
      </div>
    </>
  )
}

function Minimal({ resume, color }) {
  const p = resume.personal
  const Block = ({ title, children }) => (
    <section className="cv-block grid grid-cols-[32mm_1fr] gap-[6mm] border-t border-neutral-200 py-[1.1em]">
      <h2 className="font-bold" style={{ color }}>{title}</h2><div>{children}</div>
    </section>
  )
  return (
    <>
      <header className="cv-block mb-[1.8em] flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[2.8em] font-light">{p.name || 'Your name'}</h1>
          <p className="text-[1.2em]" style={{ color }}>{p.title}</p>
        </div>
        <Contacts personal={p} className="text-right" />
        <Photo src={p.photo} className="rounded-full" />
      </header>
      {p.summary && <Block title="About"><p>{p.summary}</p></Block>}
      {orderedSections(resume).map(({ key, title }) => <Block key={key} title={title}><SectionBody resume={resume} section={key} /></Block>)}
    </>
  )
}

const layouts = { classic: Classic, modern: Modern, minimal: Minimal }

export default function ResumeSheet({ resume, ref }) {
  const { template, color, font, size } = resume.theme
  const Layout = layouts[template]
  return (
    <div ref={ref} className="sheet" style={{ fontFamily: FONTS[font], fontSize: `${size}pt` }}>
      <Layout resume={resume} color={color} />
    </div>
  )
}
