import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Viewfinder } from '../components/Viewfinder'
import { useReducedMotion } from '../components/hooks'
import { asset } from '../theme/tokens'

gsap.registerPlugin(ScrollTrigger)

const screens = [
  { id: 'dashboard', label: 'Dashboard', desktop: 'dashboard_desktop', phone: 'dashboard_phone', text: 'Inspections, pass rate, a Pareto chart of defects and recent runs, readable from a metre away.' },
  { id: 'spot', label: 'Photo spot-check', desktop: 'inspect_result_desktop', phone: 'inspect_result_phone', text: 'Snap or upload a tile photo and get a verdict with boxes around each defect in under a second.' },
  { id: 'live', label: 'Live line station', desktop: 'live_detection_desktop', phone: 'live_detection_phone', text: 'Start a batch with its ID and tile size, watch the annotated feed and live counts, then finish to save it.' },
  { id: 'history', label: 'History and export', desktop: 'history_desktop', phone: null, text: 'Every batch with its verdict, counts and settings. Export it as CSV for audits and buyers.' },
  { id: 'handoff', label: 'Shift handoff', desktop: 'shift_handoff_desktop', phone: null, text: 'A summary of the shift for the next supervisor: what ran, what failed and what needs a second look.' },
] as const

export function Product() {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const s = screens[i]

  // Devices settle from a tilt to face the reader as the section scrolls in
  useLayoutEffect(() => {
    if (reduced || !stage.current) return
    const tw = gsap.fromTo(
      stage.current,
      { rotateX: 16, rotateY: -14, y: 60 },
      { rotateX: 0, rotateY: 0, y: 0, ease: 'none', scrollTrigger: { trigger: stage.current, start: 'top bottom', end: 'center center', scrub: true } },
    )
    return () => {
      tw.scrollTrigger?.kill()
      tw.kill()
    }
  }, [reduced])

  return (
    <section id="product" className="bg-porcelain py-24 text-kiln lg:py-32" aria-labelledby="product-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 id="product-title" className="display-mid max-w-3xl text-3xl sm:text-5xl">
          One app for the line, the QC office and the warehouse floor
        </h2>
        <p className="measure mt-5 text-lg text-slate">
          The same app runs on Windows, macOS and Linux workstations, Android and iOS phones, and in the browser.
        </p>

        <div role="tablist" aria-label="Product screens" className="mt-10 flex flex-wrap gap-2">
          {screens.map((sc, n) => (
            <button
              key={sc.id}
              role="tab"
              id={`tab-${sc.id}`}
              aria-selected={n === i}
              aria-controls="product-panel"
              onClick={() => setI(n)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${n === i ? 'bg-steel text-white' : 'bg-porcelain-2 text-slate hover:text-kiln'}`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} className="mt-10">
          <p className="measure min-h-[3.5rem] text-lg text-kiln">{s.text}</p>
          <div className="mt-10 [perspective:1600px]">
            <div ref={stage} className="relative [transform-style:preserve-3d]">
              <Viewfinder className="mr-0 md:mr-28">
                <div className="overflow-hidden rounded-xl bg-kiln p-2 shadow-[0_40px_80px_-30px_rgba(20,38,63,0.55)] sm:p-3">
                  <img key={s.desktop} src={asset(`screens/${s.desktop}.png`)} alt={`CeraFlaw ${s.label} on desktop`} className="w-full rounded-md" width={1400} height={1000} loading="lazy" />
                </div>
              </Viewfinder>
              {s.phone && (
                <div className="absolute -bottom-8 right-0 hidden w-[22%] max-w-[230px] rounded-[2rem] bg-kiln p-2 shadow-[0_30px_60px_-20px_rgba(20,38,63,0.6)] md:block [transform:translateZ(60px)]">
                  <img key={s.phone} src={asset(`screens/${s.phone}.png`)} alt={`CeraFlaw ${s.label} on a phone`} className="w-full rounded-[1.6rem]" width={390} height={844} loading="lazy" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
