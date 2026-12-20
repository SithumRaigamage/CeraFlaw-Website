// Verdicts pair hue with an icon shape and a word (design-system rule 3).
export type VerdictKind = 'PASS' | 'REVIEW' | 'FAIL'

const style: Record<VerdictKind, { bg: string; icon: string }> = {
  PASS: { bg: 'bg-[#166534]', icon: 'M5 12.5l4.5 4.5L19 7.5' },
  REVIEW: { bg: 'bg-[#92400E]', icon: 'M12 4l9 16H3z M12 10v4 M12 17v.5' },
  FAIL: { bg: 'bg-[#B91C1C]', icon: 'M6 6l12 12 M18 6L6 18' },
}

export function VerdictBadge({ kind, size = 'md' }: { kind: VerdictKind; size?: 'sm' | 'md' }) {
  const s = style[kind]
  const pad = size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-3 py-1 text-sm gap-1.5'
  return (
    <span className={`inline-flex items-center rounded-full font-bold text-white ${s.bg} ${pad}`}>
      <svg viewBox="0 0 24 24" className={size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={s.icon} />
      </svg>
      {kind}
    </span>
  )
}
