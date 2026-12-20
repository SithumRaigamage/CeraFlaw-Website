import { Icon, type IconName } from '../components/Icons'

const who: { icon: IconName; title: string; body: string; uses: string[] }[] = [
  {
    icon: 'plant',
    title: 'Multi-line tile plants',
    body: 'Glazing and kiln lines running around the clock, where manual checks miss defects late in a shift.',
    uses: ['A camera station per line', 'Live counts per batch', 'Shift handoff summaries'],
  },
  {
    icon: 'ship',
    title: 'Export porcelain producers',
    body: 'Makers shipping to markets with strict acceptance checks, where a rejected container is expensive.',
    uses: ['Batch records for buyers', 'CSV export for audits', 'Any crack can be an automatic FAIL'],
  },
  {
    icon: 'warehouse',
    title: 'Distributors and importers',
    body: 'Warehouses and receiving docks checking incoming stock without a camera rig.',
    uses: ['Photo spot-check on a phone', 'Verdict in under a second', 'History of every check'],
  },
]

export function ForSriLanka() {
  return (
    <section className="bg-porcelain-2 py-24 text-kiln lg:py-32" aria-labelledby="sl-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 id="sl-title" className="display-mid max-w-3xl text-3xl sm:text-5xl">
          Built for Sri Lankan tile makers
        </h2>
        <p className="measure mt-5 text-lg text-slate">
          From the large plants that supply most of the local market to the distributors who bring stock in, CeraFlaw fits how tiles move through the
          industry here.
        </p>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {who.map((w) => (
            <article key={w.title} className="rounded-2xl bg-porcelain p-7 ring-1 ring-black/5">
              <Icon name={w.icon} className="h-8 w-8 text-steel" />
              <h3 className="mt-5 text-xl font-semibold">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{w.body}</p>
              <ul className="mt-5 space-y-2 border-t border-porcelain-2 pt-5 text-sm">
                {w.uses.map((u) => (
                  <li key={u} className="flex items-start gap-2">
                    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 flex-none text-[#166534]" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                    {u}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
