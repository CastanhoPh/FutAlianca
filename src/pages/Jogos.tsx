import { PageHeader } from '../components/PageHeader'
import { Chip, Placeholder } from '../components/ui'

export default function Jogos() {
  return (
    <>
      <PageHeader title="Jogos" />
      <div className="flex gap-2 overflow-x-auto">
        <Chip active>Todas</Chip>
        <Chip>Este mês</Chip>
        <Chip>Temporada</Chip>
      </div>
      <Placeholder title="Sem jogos por enquanto">
        Aqui vão aparecer os sábados de futebol, o placar de cada partida e quem marcou.
      </Placeholder>
    </>
  )
}
