import { Navigate } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { Button, Placeholder } from '../components/ui'
import { useViewMode } from '../context/useViewMode'

export default function AoVivo() {
  const { adminView } = useViewMode()

  // Tela exclusiva da visualização de admin.
  if (!adminView) return <Navigate to="/" replace />

  return (
    <>
      <PageHeader
        title="Ao vivo"
        right={
          <span className="rounded-full bg-raised px-2.5 py-1 text-[11px] font-bold text-ink-soft">ADMIN</span>
        }
      />

      <section
        aria-label="Placar"
        className="glow-pitch relative h-40 overflow-hidden rounded-[22px] border border-line-accent"
      >
        <svg viewBox="0 0 350 160" className="absolute inset-0 size-full" preserveAspectRatio="none" aria-hidden="true">
          <rect x="10" y="10" width="330" height="140" rx="6" fill="none" stroke="rgba(255,90,100,0.28)" strokeWidth="1.5" />
          <line x1="175" y1="10" x2="175" y2="150" stroke="rgba(255,90,100,0.28)" strokeWidth="1.5" />
          <circle cx="175" cy="80" r="32" fill="none" stroke="rgba(255,90,100,0.28)" strokeWidth="1.5" />
        </svg>
        <div className="relative flex h-full items-center justify-center">
          <span className="text-[56px] leading-none font-extrabold tracking-wider [text-shadow:0_0_24px_rgba(255,59,71,0.8)]">
            0:0
          </span>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2.5">
        <Button disabled>+ Gol time A</Button>
        <Button variant="secondary" disabled>
          + Gol time B
        </Button>
      </div>

      <Placeholder title="Registro de partida chega na etapa 3">
        Aqui o admin escolhe os times, marca cada gol com autor e assistência e encerra a partida.
      </Placeholder>
    </>
  )
}
