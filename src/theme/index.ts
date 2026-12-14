// App theme tokens
export const COLORS = {
  brand: '#0F5132',
  brandDark: '#0B3D26',
  brandSoft: '#E7F3EC',
  brandBorder: '#B9DFC8',

  canvas: '#F4F4F1',
  surface: '#FFFFFF',
  well: '#ECECE7',
  line: '#E2E2DC',
  lineStrong: '#C8C8C0',

  ink: '#14171A',
  inkSecondary: '#4A525A',
  muted: '#78818A',
  placeholder: '#9AA2AA',

  amber: '#B45309',
  amberSoft: '#FEF3C7',
  amberBorder: '#FDE68A',

  danger: '#B42318',
  dangerSoft: '#FEE4E2',
  dangerBorder: '#FECACA',

  info: '#1D4ED8',
  infoSoft: '#DBEAFE',

  white: '#FFFFFF',
  scrim: 'rgba(20, 23, 26, 0.52)',
} as const;

export const HIT_SLOP = {
  top: 10,
  bottom: 10,
  left: 10,
  right: 10,
} as const;

export const MOTION = {
  pressScale: 0.97,
  pressDuration: 110,
  quick: 180,
  standard: 260,
} as const;

export const AVATAR_PALETTE = [
  { bg: '#E7F3EC', text: '#0F5132' },
  { bg: '#E0EAFF', text: '#1D4ED8' },
  { bg: '#FEF3C7', text: '#92400E' },
  { bg: '#FCE7F3', text: '#9D174D' },
  { bg: '#EDE9FE', text: '#5B21B6' },
  { bg: '#E0F2FE', text: '#075985' },
] as const;
