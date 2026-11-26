/** 部品の中で使うアイコン（ほかのパッケージは要らない） */
const base = {
  width: '1em',
  height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const SpeakerIcon = () => (
  <svg {...base}>
    <path d="M11 5 6 9H3v6h3l5 4z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
)
export const CheckIcon = () => (
  <svg {...base} strokeWidth={3}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
export const ShuffleIcon = () => (
  <svg {...base}>
    <path d="M3 7h3.5c2 0 3.2 1 4.3 2.6l2.4 4.8c1.1 1.6 2.3 2.6 4.3 2.6H21" />
    <path d="M3 17h3.5c1.3 0 2.3-.4 3.1-1.2M14 8.2c.9-.8 1.9-1.2 3.5-1.2H21" />
    <path d="m18 4 3 3-3 3M18 14l3 3-3 3" />
  </svg>
)
export const PrevIcon = () => (
  <svg {...base}>
    <path d="m15 5-7 7 7 7" />
  </svg>
)
export const NextIcon = () => (
  <svg {...base}>
    <path d="m9 5 7 7-7 7" />
  </svg>
)
export const CloseIcon = () => (
  <svg {...base}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
