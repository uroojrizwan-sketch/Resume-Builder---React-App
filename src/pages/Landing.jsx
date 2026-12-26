import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/ui/Header'
import ScaledSheet from '../components/preview/ScaledSheet'
import { sampleResume } from '../data/schema'
import useCreateResume from './useCreateResume'

export default function Landing() {
  const create = useCreateResume()
  const sample = useMemo(sampleResume, [])
  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 py-10 lg:grid-cols-[1.1fr_1fr] lg:py-16">
        <div>
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight sm:text-6xl">Type on the left. Watch your CV appear.</h1>
          <p className="mt-5 max-w-lg text-lg text-muted">Pick a template, fill in your details and save it as a PDF. No account needed, and your data stays in this browser.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-primary px-6 py-3 text-base" onClick={() => create()}>Create my CV</button>
            <button className="btn-ghost px-6 py-3 text-base" onClick={() => create(sample)}>Try with sample data</button>
          </div>
          <p className="mt-6 text-sm text-muted">Already started? <Link className="font-semibold text-brand underline" to="/my-resumes">Open my resumes</Link></p>
        </div>
        <div className="hero-sheet mx-auto w-full max-w-md min-w-0 lg:rotate-2" inert aria-hidden="true">
          <ScaledSheet resume={sample} />
        </div>
      </main>
    </>
  )
}
