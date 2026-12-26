import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { useReactToPrint } from 'react-to-print'
import { toast } from 'react-hot-toast'
import { User, GraduationCap, Wrench, FolderGit2, Briefcase, Award, Palette, Download, ArrowLeft, ArrowRight, FileJson } from 'lucide-react'
import { actions, useResume } from '../features/resumeSlice'
import { downloadJson, scoreResume } from '../utils/helpers'
import PersonalForm from '../components/editor/PersonalForm'
import SectionForm from '../components/editor/SectionForm'
import DesignPanel from '../components/editor/DesignPanel'
import ScaledSheet from '../components/preview/ScaledSheet'
import NotFound from './NotFound'

const STEPS = [
  ['personal', 'Personal', User], ['education', 'Education', GraduationCap], ['skills', 'Skills', Wrench],
  ['projects', 'Projects', FolderGit2], ['experience', 'Experience', Briefcase], ['certificates', 'Certificates', Award], ['design', 'Design', Palette],
]

export default function Builder() {
  const resume = useResume()
  const dispatch = useDispatch()
  const sheetRef = useRef(null)
  const [step, setStep] = useState(0)
  const [mobileView, setMobileView] = useState('edit')
  const print = useReactToPrint({ contentRef: sheetRef, documentTitle: `${resume?.personal.name || 'My'} - CV` })

  if (!resume) return <NotFound />

  const [key, title] = STEPS[step]
  const { score, tips } = scoreResume(resume)
  const go = (n) => { setStep(n); window.scrollTo({ top: 0 }) }
  const download = () => { toast('In the print window, choose "Save as PDF".'); print() }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3">
        <Link to="/my-resumes" className="icon-btn" aria-label="Back to my resumes"><ArrowLeft size={20} /></Link>
        <input aria-label="Resume name" className="min-w-0 flex-1 rounded-md px-2 py-1 font-bold hover:bg-desk" value={resume.label}
          onChange={(e) => dispatch(actions.renamed({ id: resume.id, label: e.target.value }))} />
        <span className="hidden text-xs text-muted sm:block">Saved in this browser</span>
        <button className="btn-ghost" onClick={() => downloadJson(resume, resume.label || 'resume')}><FileJson size={16} /> Backup</button>
        <button className="btn-primary" onClick={download}><Download size={16} /> Download PDF</button>
      </header>

      <div className="flex gap-2 p-3 lg:hidden">
        {['edit', 'preview'].map((v) => (
          <button key={v} className={`flex-1 capitalize ${mobileView === v ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setMobileView(v)}>{v}</button>
        ))}
      </div>

      <main className="mx-auto grid max-w-[1500px] items-start gap-6 p-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:p-6">
        <div className={`min-w-0 space-y-4 ${mobileView === 'edit' ? '' : 'hidden lg:block'}`}>
          <nav className="flex gap-1 overflow-x-auto rounded-xl bg-white p-2" aria-label="Sections">
            {STEPS.map(([k, label, Icon], i) => (
              <button key={k} onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}
                className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition ${i === step ? 'bg-ink text-white' : 'text-muted hover:bg-desk'}`}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </nav>

          <section className="rounded-2xl bg-white p-5">
            <div className="mb-2 flex justify-between text-sm font-semibold"><span>CV strength</span><span>{score}%</span></div>
            <div className="h-2 rounded-full bg-desk" role="progressbar" aria-valuenow={score} aria-valuemin="0" aria-valuemax="100">
              <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${score}%` }} />
            </div>
            <p className="mt-2 text-sm text-muted">{tips[0] ? `Next: ${tips[0]}.` : 'All the key parts are filled in. Proofread once before sending.'}</p>
          </section>

          <section className="rounded-2xl bg-white p-5">
            <h2 className="mb-4 text-xl font-extrabold">{title}</h2>
            {key === 'personal' && <PersonalForm resume={resume} />}
            {key === 'design' && <DesignPanel resume={resume} />}
            {key !== 'personal' && key !== 'design' && <SectionForm key={key} resume={resume} section={key} />}
            <div className="mt-6 flex justify-between">
              <button className="btn-ghost" disabled={step === 0} onClick={() => go(step - 1)}><ArrowLeft size={16} /> Back</button>
              {step < STEPS.length - 1
                ? <button className="btn-primary" onClick={() => go(step + 1)}>Next <ArrowRight size={16} /></button>
                : <button className="btn-primary" onClick={download}><Download size={16} /> Download PDF</button>}
            </div>
          </section>
        </div>

        <aside className={`min-w-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto ${mobileView === 'preview' ? '' : 'hidden lg:block'}`}>
          <ScaledSheet resume={resume} sheetRef={sheetRef} />
        </aside>
      </main>
    </div>
  )
}
