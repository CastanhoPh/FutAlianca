import { useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { Chip, Placeholder } from '../components/ui'

const abas = ['Gols', 'Assistências', 'G+A', 'Aproveitamento'] as const

export default function Ranking() {
  const [aba, setAba] = useState<(typeof abas)[number]>('Gols')

  return (
    <>
      <PageHeader title="Ranking" />
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5">
        {abas.map((a) => (
          <Chip key={a} active={a === aba} onClick={() => setAba(a)}>
            {a}
          </Chip>
        ))}
      </div>
      <Placeholder title={`Ranking de ${aba.toLowerCase()}`}>
        O ranking geral aparece aqui, com filtro por período. Só entram jogadores com pelo menos 5 jogos.
      </Placeholder>
    </>
  )
}
