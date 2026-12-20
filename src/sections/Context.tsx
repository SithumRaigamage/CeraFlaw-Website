const facts = [
  {
    figure: '45%',
    text: 'of the tiles sold in Sri Lanka are made here. The rest are imported, and imports keep rising.',
    src: 1,
  },
  {
    figure: 'SLS 1181',
    text: 'conformity and ISO 9001 are what buyers and big projects ask local makers to prove.',
    src: 2,
  },
  {
    figure: 'Export',
    text: 'Sri Lankan porcelain now ships to markets like Australia, where one chipped carton can cost the next order.',
    src: 3,
  },
]

export const sources = [
  { n: 1, label: 'Daily Mirror, “Sri Lanka’s tile and sanitary ware market on the brink”, Jan 2025; “Rocell decries unfair competition as imports rise”, Jun 2025', href: 'https://www.dailymirror.lk/print/news-features/Sri-Lankas-tile-and-sanitary-ware-market-on-the-brink/131-301373' },
  { n: 2, label: 'Daily FT, “Rocell takes home Gold Award at Sri Lanka National Quality Awards”; Ministry of Industry ceramic sector overview', href: 'https://www.ft.lk/business/Rocell-takes-home-Gold-Award-at-Sri-Lanka-National-Quality-Awards/34-784584' },
  { n: 3, label: 'Daily FT, “Macksons Tiles Lanka records first ever tile export to Australia”', href: 'https://www.ft.lk/business/Macksons-Tiles-Lanka-records-first-ever-tile-export-to-Australia/34-786335' },
]

export function Context() {
  return (
    <section className="bg-kiln py-24 text-white lg:py-32" aria-labelledby="context-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 id="context-title" className="display-mid max-w-3xl text-3xl sm:text-5xl">
          Sri Lankan tiles compete with imports on quality, one batch at a time
        </h2>
        <p className="measure mt-6 text-lg leading-relaxed text-mist">
          Most lines still depend on inspectors' eyes at the end of a long shift. CeraFlaw gives them a second pair that doesn't tire, and a record of
          every batch to show buyers.
        </p>
        <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-kiln-line sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.figure} className="bg-kiln-2 p-7">
              <dt className="display text-4xl text-scan">{f.figure}</dt>
              <dd className="mt-4 leading-relaxed text-mist">
                {f.text}
                <sup className="ml-0.5">
                  <a href={`#source-${f.src}`} className="text-mist/60 hover:text-white" aria-label={`Source ${f.src}`}>
                    {f.src}
                  </a>
                </sup>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
