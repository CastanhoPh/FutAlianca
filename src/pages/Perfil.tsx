import { ModeSwitch } from '../components/ModeSwitch'
import { Avatar, Card, Placeholder } from '../components/ui'
import { useViewMode } from '../context/useViewMode'

export default function Perfil() {
  const { isAdmin, adminView } = useViewMode()

  return (
    <>
      <section className="glow-top -mx-5 -mt-5 flex flex-col items-center gap-2 px-5 pt-12 pb-4">
        <Avatar name="Seu Perfil" size={84} ring className="shadow-[0_0_30px_rgba(255,59,71,0.6)]" />
        <h1 className="text-2xl font-extrabold">Seu perfil</h1>
        <p className="text-[13px] text-ink-soft">O login chega na etapa 6</p>
      </section>

      {isAdmin && (
        <Card className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="text-[15px] font-bold">Visualização</h2>
            <p className="text-[13px] leading-relaxed text-muted">
              {adminView
                ? 'Você está vendo o app como admin: registrar partidas, montar times e marcar presença.'
                : 'Você está vendo o app como um jogador. As ferramentas de admin ficam escondidas.'}
            </p>
          </div>
          <ModeSwitch />
        </Card>
      )}

      <Placeholder title="Suas estatísticas">
        Gols, assistências, aproveitamento e seus melhores parceiros aparecem aqui na etapa 5.
      </Placeholder>
    </>
  )
}
