import { links } from '../theme/tokens'

const tiers = [
  {
    name: 'Community',
    price: 'Free',
    unit: 'open source',
    for: 'Labs, students and single-line pilots',
    items: ['Local backend and the full app', 'All three defect classes', 'PASS, REVIEW and FAIL verdicts', 'CSV export'],
    cta: { label: 'Get the code', href: links.repo, external: true },
  },
  {
    name: 'Plant Pro',
    price: '$299',
    unit: 'per line, per month',
    for: 'Tile factories',
    items: ['Everything in Community', 'Multi-line dashboard', 'Model fine-tuned on your tiles', 'Automatic shift reports', 'Reject signal to your PLC'],
    cta: { label: 'Book a factory demo', href: '#contact', external: false },
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'per group',
    for: 'Manufacturers with several sites',
    items: ['Everything in Plant Pro', 'On-premises or private cloud sync', 'Single sign-on and audit logs', 'Managed model roll-outs', 'Support agreement'],
    cta: { label: 'Talk to us', href: '#contact', external: false },
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="bg-porcelain py-24 text-kiln lg:py-32" aria-labelledby="pricing-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 id="pricing-title" className="display-mid max-w-2xl text-3xl sm:text-5xl">
          Start free on one line
        </h2>
        <p className="measure mt-5 text-lg text-slate">The core inspector is open source. Pay when you run it across a plant.</p>
        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`rounded-2xl p-8 ${t.featured ? 'bg-kiln text-white shadow-[0_40px_80px_-40px_rgba(13,19,27,0.7)] lg:-mt-4 lg:pb-12' : 'bg-porcelain-2'}`}
            >
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className={`mt-1 text-sm ${t.featured ? 'text-mist' : 'text-slate'}`}>{t.for}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="display text-5xl">{t.price}</span>
                <span className={`text-sm ${t.featured ? 'text-mist' : 'text-slate'}`}>{t.unit}</span>
              </p>
              <ul className={`mt-7 space-y-2.5 text-sm ${t.featured ? 'text-mist' : 'text-slate'}`}>
                {t.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <svg viewBox="0 0 16 16" className={`mt-0.5 h-4 w-4 flex-none ${t.featured ? 'text-scan' : 'text-steel'}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href={t.cta.href}
                {...(t.cta.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={`mt-8 block rounded-full px-5 py-3 text-center font-semibold ${
                  t.featured ? 'bg-scan text-kiln hover:bg-white' : 'bg-kiln text-white hover:bg-steel'
                }`}
              >
                {t.cta.label}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate">Prices in US dollars. Plant Pro and Enterprise features are on the product roadmap; ask us what is ready today.</p>
      </div>
    </section>
  )
}
