import { AdminBadge } from '../components/ModeSwitch'
import { IconButton } from '../components/PageHeader'
import { Placeholder, SectionTitle } from '../components/ui'

export default function Inicio() {
  return (
    <>
      <header className="flex items-center gap-3">
        <div className="flex flex-1 flex-col">
          <span className="text-xs text-muted">Futebol da igreja</span>
          <h1 className="text-[22px] leading-tight font-extrabold">FutAlianca</h1>
        </div>
        <AdminBadge />
        <IconButton icon="busca" label="Buscar jogadores" />
        <IconButton icon="sino" label="Notificações" />
      </header>

      <section
        aria-label="Próximo futebol"
        className="glow-hero relative overflow-hidden rounded-3xl border border-line-accent p-[18px]"
      >
        <svg
          width="170"
          height="170"
          viewBox="0 0 170 170"
          className="pointer-events-none absolute -top-5 -right-10"
          aria-hidden="true"
        >
          <circle cx="85" cy="85" r="60" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
          <circle cx="85" cy="85" r="4" fill="rgba(255,255,255,0.3)" />
          <line x1="85" y1="0" x2="85" y2="170" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        </svg>
        <span className="inline-block rounded-full border border-accent px-2.5 py-1 text-[11px] font-bold text-accent-soft">
          Próximo futebol
        </span>
        <p className="mt-3 max-w-[230px] text-[22px] leading-tight font-bold">
          A agenda aparece aqui quando o primeiro jogo for marcado.
        </p>
      </section>

      <SectionTitle>Último futebol</SectionTitle>
      <Placeholder title="Nenhum jogo registrado ainda">
        Os resultados aparecem aqui depois que o admin registrar a primeira partida.
      </Placeholder>
    </>
  )
}
