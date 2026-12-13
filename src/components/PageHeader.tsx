import type { ReactNode } from 'react'
import { Icon } from './Icon'

type IconButtonProps = {
  icon: 'busca' | 'sino' | 'voltar' | 'mais'
  label: string
  onClick?: () => void
}

export function IconButton({ icon, label, onClick }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink"
    >
      <Icon name={icon} size={18} />
    </button>
  )
}

type PageHeaderProps = {
  title: string
  left?: ReactNode
  right?: ReactNode
}

/** Cabeçalho centralizado das telas internas (Jogos, Ranking, Ao vivo). */
export function PageHeader({ title, left, right }: PageHeaderProps) {
  return (
    <header className="grid grid-cols-[44px_1fr_44px] items-center gap-2">
      <div>{left}</div>
      <h1 className="text-center text-xl font-bold">{title}</h1>
      <div className="flex justify-end">{right}</div>
    </header>
  )
}
