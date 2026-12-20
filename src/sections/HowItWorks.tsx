import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hasWebGL, useReducedMotion } from '../components/hooks'

gsap.registerPlugin(ScrollTrigger)
const Pipeline = lazy(() => import('../three/Pipeline'))

const steps = [
  ['The camera watches the line', 'Any USB, IP or RTSP camera over the conveyor. No proprietary vision rig to buy.'],
  ['The model finds defects', 'A YOLO model trained on tile images marks edge chips, surface defects and cracks in every frame.'],
  ['The tracker follows each one', 'A defect keeps one ID as the tile moves, so a single crack is not counted thirty times.'],
  ['It is counted once at the line', 'Each defect is counted as it crosses the counting line, once per batch.'],
  ['Every tile gets a verdict', 'Confidence thresholds turn detections into PASS, REVIEW or FAIL. You can make any crack an automatic FAIL.'],
  ['The batch is saved', 'Counts, verdicts and settings go to the batch history, ready to export as CSV for your QC records.'],
] as const

export function HowItWorks() {
  const reduced = useReducedMotion()
  const pin = useRef<HTMLDivElement>(null)
  const progress = useRef(reduced ? 0.97 : 0)
  const [active, setActive] = useState(reduced ? 5 : 0)
  const gl = typeof window !== 'undefined' && hasWebGL()

  useLayoutEffect(() => {
    if (reduced || !pin.current) return
    const st = ScrollTrigger.create({
      trigger: pin.current,
      start: 'top top',
      end: '+=260%',
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress
        setActive(Math.min(5, Math.floor(self.progress * 6)))
      },
    })
    return () => st.kill()
  }, [reduced])

  return (
    <section id="how-it-works" className="bg-kiln text-white" aria-labelledby="how-title">
      <div ref={pin} className="mx-auto flex min-h-[100svh] max-w-7xl flex-col gap-4 px-5 pt-20 pb-6 lg:py-20 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:px-8">
        <div>
          <h2 id="how-title" className="display-mid text-2xl sm:text-5xl">
            How a tile gets checked
          </h2>
          <ol className="mt-4 lg:mt-10 lg:space-y-1">
            {steps.map(([title, body], i) => (
              <li key={title} className={`rounded-xl px-4 py-2 transition-colors lg:py-3 ${i === active ? 'bg-kiln-2 ring-1 ring-kiln-line' : ''}`} aria-current={i === active ? 'step' : undefined}>
                <p className={`flex gap-3 font-semibold ${i === active ? 'text-white' : 'text-mist/70'}`}>
                  <span className={`tabular-nums ${i === active ? 'text-scan' : ''}`}>{i + 1}</span>
                  {title}
                </p>
                <p className={`mt-1 pl-6 text-sm leading-relaxed text-mist ${i === active ? 'block' : 'hidden lg:block lg:text-mist/60'}`}>{body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="relative h-[32svh] min-h-56 overflow-hidden rounded-2xl ring-1 ring-kiln-line max-lg:order-first lg:h-[54svh]">
          {gl ? (
            <Suspense fallback={null}>
              <Pipeline progress={progress} />
            </Suspense>
          ) : (
            <img src={`${import.meta.env.BASE_URL}screens/live_detection_desktop.png`} alt="CeraFlaw live line station counting defects" className="h-full w-full object-cover" />
          )}
        </div>
      </div>
    </section>
  )
}
