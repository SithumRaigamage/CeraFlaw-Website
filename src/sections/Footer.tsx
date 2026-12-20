import { links, asset } from '../theme/tokens'
import { sources } from './Context'

export function Footer() {
  return (
    <footer className="bg-kiln py-16 text-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2.5 text-white">
              <img src={asset('brand/ceraflaw_mark_rounded.svg')} alt="" className="h-8 w-8" />
              <span className="display-mid text-lg">CeraFlaw</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed">AI visual inspection for ceramic tiles. Developed in partnership with Macksons Tiles Lanka (Pvt) Ltd.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <a href={links.repo} target="_blank" rel="noreferrer" className="hover:text-white">Source on GitHub</a>
            <a href="#how-it-works" className="hover:text-white">How it works</a>
            <a href={links.docs} target="_blank" rel="noreferrer" className="hover:text-white">Documentation</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href={links.quickStart} target="_blank" rel="noreferrer" className="hover:text-white">Quick start</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
        <div className="mt-12 border-t border-kiln-line pt-8">
          <h2 className="text-sm font-semibold text-white">Sources</h2>
          <ol className="mt-3 space-y-1.5 text-xs leading-relaxed text-mist/70">
            {sources.map((s) => (
              <li key={s.n} id={`source-${s.n}`}>
                {s.n}.{' '}
                <a href={s.href} target="_blank" rel="noreferrer" className="underline decoration-mist/30 underline-offset-2 hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-xs text-mist/60">© 2026 CeraFlaw. Macktiles and the Macktiles logo belong to Macksons Tiles Lanka (Pvt) Ltd and are shown to credit the development partnership.</p>
        </div>
      </div>
    </footer>
  )
}
