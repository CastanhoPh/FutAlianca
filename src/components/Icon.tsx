type IconName =
  | 'inicio'
  | 'jogos'
  | 'aoVivo'
  | 'ranking'
  | 'perfil'
  | 'busca'
  | 'sino'
  | 'voltar'
  | 'mais'
  | 'escudo'

type Props = {
  name: IconName
  size?: number
  strokeWidth?: number
  className?: string
}

/** Ícones de traço (24×24), herdam a cor do texto. */
export function Icon({ name, size = 20, strokeWidth = 2, className }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className,
  }

  switch (name) {
    case 'inicio':
      return (
        <svg {...common}>
          <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" />
        </svg>
      )
    case 'jogos':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      )
    case 'aoVivo':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.5" />
          <path d="M7.5 7.5a6.5 6.5 0 0 0 0 9M16.5 7.5a6.5 6.5 0 0 1 0 9" />
        </svg>
      )
    case 'ranking':
      return (
        <svg {...common}>
          <path d="M5 20V11M12 20V4M19 20v-6" />
        </svg>
      )
    case 'perfil':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
        </svg>
      )
    case 'busca':
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
      )
    case 'sino':
      return (
        <svg {...common}>
          <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
          <path d="M10 21h4" />
        </svg>
      )
    case 'voltar':
      return (
        <svg {...common}>
          <path d="M15 5l-7 7 7 7" />
        </svg>
      )
    case 'mais':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <circle cx="12" cy="5" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="12" cy="19" r="1.8" />
        </svg>
      )
    case 'escudo':
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
        </svg>
      )
  }
}
