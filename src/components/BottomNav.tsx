import { NavLink } from 'react-router-dom'
import { useViewMode } from '../context/useViewMode'
import { Icon } from './Icon'

type Item = { to: string; label: string; icon: 'inicio' | 'jogos' | 'ranking' | 'perfil' }

const left: Item[] = [
  { to: '/', label: 'Início', icon: 'inicio' },
  { to: '/jogos', label: 'Jogos', icon: 'jogos' },
]

const right: Item[] = [
  { to: '/ranking', label: 'Ranking', icon: 'ranking' },
  { to: '/perfil', label: 'Perfil', icon: 'perfil' },
]

function NavItem({ to, label, icon }: Item) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex h-14 w-16 flex-col items-center justify-center gap-[3px] text-[11px] ${
          isActive ? 'font-bold text-accent' : 'font-semibold text-muted'
        }`
      }
    >
      <Icon name={icon} />
      {label}
    </NavLink>
  )
}

export function BottomNav() {
  const { adminView } = useViewMode()

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 z-40 mx-auto flex h-16 max-w-[362px] items-center justify-around rounded-full border border-[#26262a] bg-surface-2/95 backdrop-blur"
      style={{ bottom: 'calc(22px + env(safe-area-inset-bottom))', left: 14, right: 14 }}
    >
      {left.map((item) => (
        <NavItem key={item.to} {...item} />
      ))}

      {adminView && (
        <NavLink
          to="/ao-vivo"
          aria-label="Ao vivo: registrar partida"
          className={({ isActive }) =>
            `-mt-[26px] flex size-[60px] shrink-0 flex-col items-center justify-center gap-px rounded-full bg-accent text-[10px] font-extrabold text-on-accent shadow-[0_0_0_6px_var(--color-bg),var(--shadow-glow-strong)] ${
              isActive ? 'ring-2 ring-white/70' : ''
            }`
          }
        >
          <Icon name="aoVivo" strokeWidth={2.2} />
          Ao vivo
        </NavLink>
      )}

      {right.map((item) => (
        <NavItem key={item.to} {...item} />
      ))}
    </nav>
  )
}
