import { Icon, type IconName } from '../components/Icons'

const benefits: { icon: IconName; title: string; body: string }[] = [
  { icon: 'quality', title: 'Better quality control', body: 'Defects are found and classified automatically, so fewer bad tiles reach a carton and fewer reach a customer.' },
  { icon: 'speed', title: 'A faster line', body: 'Inspection keeps pace with the conveyor instead of setting it. QC stops being the slowest step.' },
  { icon: 'cost', title: 'Lower cost of defects', body: 'Catch a fault early and you avoid the cost of reworking, regrading or scrapping a whole batch later.' },
  { icon: 'customer', title: 'Happier customers', body: 'Buyers get tiles that were checked one by one, and you have the batch record to prove it.' },
  { icon: 'supply', title: 'A smoother supply chain', body: 'Fewer returns and recalls, and stock you can trust when you plan shipments.' },
]

const edges: { icon: IconName; title: string; body: string }[] = [
  { icon: 'lock', title: 'No hardware lock-in', body: 'Standard IP, RTSP or USB cameras and the computers you already have. No $50,000 proprietary vision rig.' },
  { icon: 'phone', title: 'The line and the phone', body: 'Fixed cameras watch high-speed lines. Phones check tiles by hand at the warehouse or receiving dock.' },
  { icon: 'quality', title: 'Verdicts, not just boxes', body: 'PASS, REVIEW and FAIL per tile, with a Pareto chart of what is going wrong and when.' },
]

export function Why() {
  return (
    <section id="why" className="bg-porcelain pb-24 text-kiln lg:pb-32" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-7xl gap-12 border-t border-porcelain-2 px-5 pt-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:px-8 lg:pt-32">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="why-title" className="display-mid text-3xl sm:text-5xl">
            Why CeraFlaw
          </h2>
          <p className="mt-5 text-lg text-slate">What changes on the factory floor when every tile is checked.</p>
        </div>
        <div>
          <ul className="divide-y divide-porcelain-2">
            {benefits.map((b) => (
              <li key={b.title} className="flex gap-5 py-7 first:pt-0">
                <span className="mt-0.5 text-steel">
                  <Icon name={b.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{b.title}</h3>
                  <p className="measure mt-1.5 leading-relaxed text-slate">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid gap-6 rounded-2xl bg-gradient-to-br from-steel to-navy p-8 text-white sm:grid-cols-3">
            {edges.map((e) => (
              <div key={e.title}>
                <Icon name={e.icon} className="h-6 w-6 text-scan" />
                <h3 className="mt-3 font-semibold">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
