import { lazy, Suspense } from 'react'
import { DefectMarker } from '../components/Icons'
import { hasWebGL, useNearViewport, useReducedMotion } from '../components/hooks'

const DefectTile = lazy(() => import('../three/DefectTile'))

const classes = [
  {
    kind: 'edgeChip' as const,
    title: 'Edge chipping and broken corners',
    body: 'Chips along the edge and missing corners, the damage that shows first when tiles are laid side by side.',
    marker: 'Amber triangle',
  },
  {
    kind: 'surface' as const,
    title: 'Surface defects',
    body: 'Spots, pinholes and glaze faults on the face of the tile, flagged for a closer look when the model is less sure.',
    marker: 'Blue circle',
  },
  {
    kind: 'crack' as const,
    title: 'Lines and cracks',
    body: 'Hairline cracks and lines across the body. You can set any crack to fail the tile outright.',
    marker: 'Violet diamond',
  },
]

function Card({ c }: { c: (typeof classes)[number] }) {
  const [ref, near] = useNearViewport<HTMLDivElement>()
  const reduced = useReducedMotion()
  const gl = typeof window !== 'undefined' && hasWebGL()
  return (
    <article className="flex flex-col">
      <div ref={ref} className="aspect-square overflow-hidden rounded-2xl bg-gradient-to-b from-kiln-2 to-kiln ring-1 ring-kiln-line">
        {gl && near && (
          <Suspense fallback={null}>
            <DefectTile kind={c.kind} paused={reduced} />
          </Suspense>
        )}
      </div>
      <h3 className="mt-6 flex items-center gap-2.5 text-xl font-semibold text-white">
        <DefectMarker kind={c.kind} />
        {c.title}
      </h3>
      <p className="mt-2 leading-relaxed text-mist">{c.body}</p>
      <p className="mt-3 text-sm text-mist/60">Marked in the app with: {c.marker.toLowerCase()}</p>
    </article>
  )
}

export function Defects() {
  return (
    <section id="defects" className="bg-kiln pb-28 pt-12 text-white lg:pb-36" aria-labelledby="defects-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 id="defects-title" className="display-mid max-w-2xl text-3xl sm:text-5xl">
          Three defects that cost tile makers the most
        </h2>
        <p className="measure mt-5 text-lg text-mist">
          Each defect class has its own colour and marker shape, so operators can read the screen at a glance, including colour-blind operators.
        </p>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {classes.map((c) => (
            <Card key={c.kind} c={c} />
          ))}
        </div>
      </div>
    </section>
  )
}
