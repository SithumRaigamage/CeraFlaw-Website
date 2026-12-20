// Mirrors CeraFlaw/frontend/lib/src/theme/app_theme.dart (AppColors) so the
// site and the app share one brand. Change them there first.
export const colors = {
  kiln: '#0D131B',
  steel: '#24466E',
  deepNavy: '#14263F',
  scan: '#5CC8FF',
  porcelain: '#F6F5F2',
  pass: '#16A34A',
  review: '#D97706',
  fail: '#DC2626',
  edgeChip: '#D97706',
  surfaceDefect: '#0072B2',
  lineCrack: '#9333EA',
} as const

export const links = {
  repo: 'https://github.com/SithumRaigamage/CeraFlaw',
  docs: 'https://github.com/SithumRaigamage/CeraFlaw/tree/HEAD/docs',
  quickStart: 'https://github.com/SithumRaigamage/CeraFlaw#quick-start',
  demoVideo: 'hKdArCJtyH4',
} as const

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`
