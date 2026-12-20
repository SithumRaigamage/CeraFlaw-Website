import type { ReactNode } from 'react'

/** Cyan corner brackets from the CeraFlaw mark, framing something under inspection. */
export function Viewfinder({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`viewfinder ${className}`}>
      <span className="vf-b" aria-hidden="true" />
      {children}
    </div>
  )
}
