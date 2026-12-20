import { lazy, Suspense } from 'react'
import { Icon } from '../components/Icons'
import { hasWebGL, useIdle, useReducedMotion } from '../components/hooks'
import { asset, links } from '../theme/tokens'

const TileConveyor = lazy(() => import('../three/TileConveyor'))

export function Hero() {
  const reduced = useReducedMotion()
  const gl = typeof window !== 'undefined' && hasWebGL()
  const idle = useIdle()
  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-kiln">
      <div className="absolute inset-0 -z-10 max-lg:top-[42%]">
        {gl ? (
          idle && (
            <Suspense fallback={null}>
              <TileConveyor paused={reduced} />
            </Suspense>
          )
        ) : (
          <img src={asset('screens/live_detection_desktop.png')} alt="" className="h-full w-full object-cover opacity-40" />
        )}
      </div>
      {/* Keep the copy legible over the moving line */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-kiln via-kiln/70 to-transparent max-lg:bg-gradient-to-b max-lg:from-kiln max-lg:via-kiln/85 max-lg:via-45%" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-5 pt-28 pb-16 lg:justify-center lg:px-8 lg:pt-16">
        <div className="max-w-xl">
          <h1 className="display text-[2.6rem] text-white sm:text-6xl lg:text-[4.4rem]">Every tile checked before it leaves the line</h1>
          <p className="measure mt-6 text-lg leading-relaxed text-mist">
            CeraFlaw puts AI inspection on your conveyor and in your QC team's phones. It finds chipped edges, surface defects and cracks, and gives
            every tile a PASS, REVIEW or FAIL verdict. Built in Sri Lanka, for Sri Lankan tile makers.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="rounded-full bg-scan px-6 py-3.5 font-semibold text-kiln hover:bg-white">
              Book a factory demo
            </a>
            <a
              href={links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-medium text-white ring-1 ring-white/25 hover:ring-white/60"
            >
              <Icon name="github" className="h-5 w-5" /> View the code on GitHub
            </a>
          </div>
          <p className="mt-10 flex items-center gap-3 text-sm text-mist/80">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-white p-1">
              <img src={asset('assets/Mactiles-logo.png')} alt="" className="h-full w-full object-contain" />
            </span>
            Developed in partnership with Macksons Tiles Lanka
          </p>
        </div>
      </div>
    </section>
  )
}
