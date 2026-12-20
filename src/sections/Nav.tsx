import { useEffect, useState } from 'react'
import { Icon } from '../components/Icons'
import { asset, links } from '../theme/tokens'

const items = [
  ['How it works', '#how-it-works'],
  ['Defects', '#defects'],
  ['Product', '#product'],
  ['Pricing', '#pricing'],
  ['Team', '#team'],
] as const

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid || open ? 'bg-kiln/85 backdrop-blur-md ring-1 ring-kiln-line' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 lg:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 text-white" aria-label="CeraFlaw home">
          <img src={asset('brand/ceraflaw_mark_rounded.svg')} alt="" className="h-8 w-8" />
          <span className="display-mid text-lg">CeraFlaw</span>
        </a>
        <ul className="ml-6 hidden items-center gap-6 text-sm text-mist/80 lg:flex">
          {items.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <a href={links.repo} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-mist hover:text-white" target="_blank" rel="noreferrer">
            <Icon name="github" className="h-4 w-4" /> GitHub
          </a>
          <a href="#contact" className="rounded-full bg-scan px-4 py-2 text-sm font-semibold text-kiln hover:bg-white">
            Book a demo
          </a>
        </div>
        <button
          className="ml-auto rounded-md p-2 text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-kiln-line px-5 pb-6 lg:hidden">
          <ul className="flex flex-col py-2 text-lg text-mist">
            {[...items, ['Contact', '#contact'] as const].map(([label, href]) => (
              <li key={href}>
                <a href={href} className="block py-3" onClick={() => setOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={links.repo} className="inline-flex items-center gap-2 text-mist" target="_blank" rel="noreferrer">
            <Icon name="github" className="h-5 w-5" /> View the code on GitHub
          </a>
        </div>
      )}
    </header>
  )
}
