import { useMemo } from 'react'
import Header from '../components/ui/Header'
import ScaledSheet from '../components/preview/ScaledSheet'
import { COLORS, TEMPLATES, sampleResume } from '../data/schema'
import useCreateResume from './useCreateResume'

export default function Templates() {
  const create = useCreateResume()
  const sample = useMemo(sampleResume, [])
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-6">
        <h1 className="mb-8 text-3xl font-extrabold">Choose a template</h1>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((t, i) => (
            <article key={t.id} className="flex min-w-0 flex-col">
              <div inert><ScaledSheet resume={{ ...sample, theme: { ...sample.theme, template: t.id, color: COLORS[i] } }} /></div>
              <h2 className="mt-4 text-lg font-bold">{t.name}</h2>
              <p className="mb-3 text-sm text-muted">{t.note}</p>
              <button className="btn-primary mt-auto" onClick={() => create({ theme: { template: t.id, color: COLORS[i] } })}>Use {t.name}</button>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
