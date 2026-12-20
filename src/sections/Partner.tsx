import { useState } from 'react'
import { Icon } from '../components/Icons'
import { asset, links } from '../theme/tokens'

function DemoVideo() {
  const [play, setPlay] = useState(false)
  const id = links.demoVideo
  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-kiln ring-1 ring-white/10">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title="CeraFlaw demo video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button onClick={() => setPlay(true)} className="group absolute inset-0 h-full w-full" aria-label="Play the CeraFlaw demo video (loads YouTube)">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-90" loading="lazy" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-scan text-kiln shadow-xl transition-transform group-hover:scale-105">
              <Icon name="play" className="ml-1 h-7 w-7" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}

export function Partner() {
  return (
    <section id="partner" className="bg-gradient-to-br from-steel to-navy py-24 text-white lg:py-32" aria-labelledby="partner-title">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="h-28 w-28 overflow-hidden rounded-full bg-white">
            <img src={asset('assets/Mactiles-logo.png')} alt="Macktiles (Macksons Tiles Lanka) logo" className="h-full w-full object-contain" />
          </div>
          <h2 id="partner-title" className="display-mid mt-8 text-3xl sm:text-4xl">
            Developed in partnership with Macksons Tiles Lanka
          </h2>
          <p className="measure mt-5 leading-relaxed text-mist">
            We built CeraFlaw in collaboration with Macksons Tiles Lanka (Pvt) Ltd, known as Macktiles, one of Sri Lanka's leading tile manufacturers.
            With decades of experience, Macktiles sets a high bar for quality and craftsmanship, and that standard shaped what CeraFlaw checks for.
          </p>
          <p className="measure mt-4 leading-relaxed text-mist">
            Macktiles has since made its first tile export to Australia, a sign of where Sri Lankan tile quality is heading.
            <sup className="ml-0.5">
              <a href="#source-3" className="text-mist/60 hover:text-white" aria-label="Source 3">
                3
              </a>
            </sup>
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">Watch CeraFlaw inspect a line</h3>
          <DemoVideo />
        </div>
      </div>
    </section>
  )
}
