// Small stroke icon set (24px grid). Paths are original line drawings.
const paths = {
  github: 'M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z',
  linkedin: 'M4 9h3.5v11H4zM5.7 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.2 2.4 4.2 5.5V20h-3.5v-5c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z',
  mail: 'M3 6h18v12H3z M3 6l9 7 9-7',
  quality: 'M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z M8.5 12l2.5 2.5 4.5-5',
  speed: 'M4 15a8 8 0 1116 0 M12 15l4-5 M4 19h16',
  cost: 'M12 3v18 M16.5 7.5c-.6-1.4-2.2-2.2-4.5-2.2-2.6 0-4.3 1.2-4.3 3.1 0 4.4 9 2.5 9 6.9 0 2-1.9 3.4-4.7 3.4-2.4 0-4.2-1-4.8-2.6',
  customer: 'M8 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z M2.5 20c.6-3.4 2.8-5.5 5.5-5.5s4.9 2.1 5.5 5.5 M15 11.5l2 2 4-4.5',
  supply: 'M3 8l9-4 9 4-9 4z M3 8v8l9 4 9-4V8 M12 12v8',
  camera: 'M4 7h3l2-2.5h6L17 7h3v12H4z M12 16.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z',
  phone: 'M7 2.5h10v19H7z M11 18.5h2',
  lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 017 0v3',
  plant: 'M3 21V11l5 3V11l5 3V7l8-3v17z M3 21h18',
  ship: 'M3 15l9 4 9-4-2-6H5z M12 4v11 M8 7h8',
  warehouse: 'M3 21V9l9-5 9 5v12 M7 21v-7h10v7 M7 17h10',
  play: 'M8 5.5v13l11-6.5z',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  close: 'M6 6l12 12 M18 6L6 18',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = 'h-5 w-5', filled = false }: { name: IconName; className?: string; filled?: boolean }) {
  const isFill = filled || name === 'github' || name === 'linkedin' || name === 'play'
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={isFill ? 'currentColor' : 'none'}
      stroke={isFill ? 'none' : 'currentColor'}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}

/** Defect markers: shape carries meaning alongside colour. */
export function DefectMarker({ kind, className = 'h-4 w-4' }: { kind: 'edgeChip' | 'surface' | 'crack'; className?: string }) {
  if (kind === 'edgeChip')
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <path d="M8 1.5l7 13H1z" fill="#D97706" />
      </svg>
    )
  if (kind === 'surface')
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" fill="#0072B2" />
      </svg>
    )
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M8 1l7 7-7 7-7-7z" fill="#9333EA" />
    </svg>
  )
}
