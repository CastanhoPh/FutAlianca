import { useViewMode, type ViewMode } from '../context/useViewMode'

const options: { value: ViewMode; label: string }[] = [
  { value: 'admin', label: 'Admin' },
  { value: 'jogador', label: 'Jogador' },
]

/** Troca entre a visualização de admin e a de jogador. Só aparece para admins. */
export function ModeSwitch() {
  const { isAdmin, mode, setMode } = useViewMode()
  if (!isAdmin) return null

  return (
    <div
      role="radiogroup"
      aria-label="Modo de visualização"
      className="grid grid-cols-2 gap-1 rounded-full border border-line-strong bg-surface p-1"
    >
      {options.map((opt) => {
        const active = mode === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(opt.value)}
            className={`h-10 rounded-full text-[14px] transition ${
              active ? 'bg-accent font-bold text-on-accent shadow-glow' : 'font-semibold text-ink-soft'
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

/** Selo pequeno que lembra o admin de que está na visualização de admin. */
export function AdminBadge() {
  const { adminView } = useViewMode()
  if (!adminView) return null
  return (
    <span className="rounded-full bg-raised px-2.5 py-1 text-[11px] font-bold tracking-wide text-ink-soft">
      ADMIN
    </span>
  )
}
