# FutAlianca — instruções para o Claude Code

App mobile-first de estatísticas do futebol da igreja: o admin registra times, placar, gols e assistências de cada jogo, e o app gera ranking, perfil de cada jogador e química entre jogadores.

## Fontes da verdade

- `BRIEFING.md` — funcionalidades, fases, métricas, modelo de dados e telas. Em caso de dúvida, siga o briefing.
- `design/` — visual escolhido: **versão E — Noite Vermelha**.
  - `01-inicio.png`, `02-jogos.png`, `03-perfil.png`, `04-ao-vivo-admin.png` — as 4 telas.
  - `noite-vermelha-referencia.html` — mockup estático com as cores, tamanhos e espaçamentos exatos. É referência, não código de produção.
- Os nomes e números nas telas de design são exemplos.

## Stack

- React + Vite + TypeScript, como PWA instalável (vite-plugin-pwa)
- Tailwind CSS
- Firebase (plano Blaze):
  - Cloud Firestore — banco
  - Cloud Functions (TypeScript, Node 20) — cálculo das estatísticas
  - Firebase Authentication (e-mail e senha + Google) — login, com acesso por convite
  - Cloud Storage — fotos dos jogadores
  - Firebase Hosting — deploy
  - Firebase Cloud Messaging — notificações no celular
- Recharts para gráficos
- React Router

## Modelo no Firestore

O `BRIEFING.md` descreve o modelo em tabelas; no Firestore ele fica assim:

| Coleção | Conteúdo |
| --- | --- |
| `jogadores/{id}` | nome, apelido, nomeCompleto, dataNascimento, fotoUrl, posicao, ativo, convidado (bool), perfilPublico, autorizacaoResponsavel, termosVersao, termosAceitosEm, removido (bool), uid |
| `admins/{uid}` | quem pode escrever (documento existe = é admin) |
| `convites/{email}` | admin (bool), criadoPor, expiraEm (7 dias), usadoEm — uso único |
| `diasFutebol/{id}` | data, inicio, fim, local, vagas, status (`agendado` / `realizado` / `cancelado`), extra (bool), regras (formato, limiteMinutos, limiteGols) |
| `diasFutebol/{id}/presencas/{jogadorId}` | status, marcadoPor (fase 2) |
| `diasFutebol/{id}/times/{timeId}` | nome, cor, jogadorIds[] |
| `partidas/{id}` | diaId, ordem, timeA, timeB (id, nome, cor, jogadorIds[], goleiroId), golsA, golsB, status (`em_andamento` / `encerrada`) |
| `partidas/{id}/lances/{id}` | timeId, autorId, assistenciaId (ou null), tipo (`normal` / `penalti`), contra (bool), criadoEm |
| `partidas/{id}/historico/{id}` | quem, quando, lanceId, antes, depois — toda correção de lance |
| `estatisticas/{periodo}/jogadores/{jogadorId}` | jogos, gols, assistencias, vitorias, empates, derrotas, aproveitamento, presenca, golsPenalti, jogosNoGol, golsSofridos, jogosSemSofrer |
| `pagamentos/{id}` | jogadorId, tipo (`mensal` / `avulso`), mes (`AAAA-MM`), diaId (se avulso), valor, registradoPor, registradoEm |
| `configuracoes/geral` | valorMensalidade, valorAvulso, agenda (diaSemana: 3 = quarta, inicio `21:00`, fim `22:30`), lembretePresenca (`12:00`), fechamentoPresenca (`20:00`) |
| `jogadores/{id}/tokens/{token}` | aparelho, criadoEm — para notificações |
| `estatisticas/{periodo}/duplas/{idA_idB}` | jogosJuntos, vitoriasJuntos, assistAparaB, assistBparaA (ids em ordem alfabética) |

`{periodo}` = `geral` (tudo desde o primeiro jogo), `ano_{AAAA}` e `ultimos30`. **Não há temporadas definidas**: o ranking principal é o `geral`; os outros períodos são só filtros da tela.

- Os documentos de `estatisticas` são escritos **somente pela Cloud Function**, nunca pelo app.
- A Function roda quando uma partida muda para `encerrada` ou quando um lance de partida encerrada é editado, e recalcula os períodos afetados a partir dos registros; `ultimos30` também é recalculado uma vez por dia por uma Function agendada. Nada de somar e subtrair contadores à mão.
- Os times guardam uma cópia dos jogadores na partida (`jogadorIds`), para a química não depender de leituras extras.

## Regras de segurança

- `firestore.rules` e `storage.rules` ficam no repositório e são versionados.
- MVP: leitura pública; escrita só para quem tem documento em `admins/{uid}`.
- `estatisticas/**`: ninguém escreve pelo app (só a Function, com Admin SDK).
- Fase 2: o jogador edita apenas o próprio cadastro e a própria presença.
- `pagamentos/**` e `configuracoes/**`: só admins leem e escrevem; na fase 2 o jogador lê apenas os próprios pagamentos.
- Aniversariantes: mostrar só dia e mês, e só para usuários logados.
- `convites/**`: só admins criam e leem; a pessoa convidada só conclui o próprio convite, uma vez e dentro do prazo.
- Jogador com `perfilPublico == false` não aparece para visitantes sem login.
- **Há jogadores menores de 18 anos.** Menor só conclui o cadastro com `autorizacaoResponsavel` marcado (LGPD).
- Menor de 18 tem `perfilPublico = false` por padrão: nome, foto e estatísticas só para usuários logados, nunca para visitantes (inclusive no ranking público).
- `dataNascimento` nunca é exibida nem lida por visitantes; a interface mostra no máximo a idade.
- **Termos de uso e política de privacidade**: aceite obrigatório no cadastro; guardar `termosVersao` e `termosAceitosEm`; se a versão mudar, pedir novo aceite.
- **Excluir minha conta**: Cloud Function chamável que apaga nome, foto, data de nascimento, contatos, tokens e a conta do Auth, e marca `removido: true`. Lances antigos continuam e aparecem como "Jogador removido". O responsável pode pedir a exclusão do menor.
- **Backup**: Function agendada semanal que exporta o Firestore para um bucket do Cloud Storage, guardando as últimas 8 cópias.
- A lista de admins (e-mails) **não vai para o repositório**, que é público. Para cadastrar admins por script, ler de `scripts/admins.local.json` (ignorado pelo git) ou cadastrar pelo console do Firebase.
- Nunca colocar senhas no código, no seed ou em arquivos do repositório.
- A config web do Firebase (`apiKey` etc.) pode ir no front; ela não é segredo. Segredos de verdade nunca vão no front nem no git.

## Acesso por convite

1. Admin informa o e-mail (e marca se será admin) → cria `convites/{email}`.
2. O app chama `sendSignInLinkToEmail` do Firebase Auth: o próprio Firebase envia o e-mail.
3. Pelo link, a pessoa abre a tela "Completar cadastro": nome completo, data de nascimento, foto, senha (e autorização do responsável se tiver menos de 18).
4. Uma Cloud Function valida o convite, cria/atualiza `jogadores/{id}` com o `uid` e, se marcado, cria `admins/{uid}`.
5. Depois: login por e-mail e senha ou Google, vinculados à mesma conta.

## Agenda

- Um único grupo: toda **quarta-feira, 21h às 22h30** (fuso America/Sao_Paulo).
- Uma Cloud Function agendada cria o próximo `diasFutebol` a partir de `configuracoes/geral.agenda`; o admin pode cancelar uma quarta ou criar um jogo extra (`extra: true`).
- Lembrete de presença na quarta às 12h; lista de presença fecha às 20h (configuráveis).

## Notificações

- Firebase Cloud Messaging. O app pede a permissão ao ser aberto, depois de uma explicação curta.
- No iPhone a notificação web só funciona com o app instalado na tela de início: mostrar esse passo antes de pedir a permissão.
- Avisos: lembrete de confirmar presença, "você foi escalado no time X", vaga liberada na lista de espera, aniversariantes do dia.

## Admin e modo de visualização

- Todo admin também é jogador. Ele alterna entre **Admin** e **Jogador** no Perfil (`ModeSwitch`); a escolha fica no `localStorage`.
- Estado em `src/context/useViewMode.ts`: `isAdmin` (permissão real), `mode` (`admin` / `jogador`) e `adminView` (admin E na visualização de admin).
- Use `adminView` para mostrar ou esconder telas e ações de admin. Use `isAdmin` só para decidir quem pode trocar de modo.
- A segurança de verdade está nas regras do Firestore, não no modo: trocar para Jogador só muda a interface.
- Até a etapa 6, `isAdmin` é sempre `true` (sem login ainda).

## Design tokens (versão E)

| Token | Valor | Uso |
| --- | --- | --- |
| bg | `#070707` | Fundo das telas |
| surface | `#111113` | Cards |
| surface-2 | `#141416` | Barra de navegação |
| border | `#222226` / `#2A2A2E` | Bordas de cards e chips |
| border-accent | `#3A1216` | Bordas de cards em destaque |
| text | `#F5F5F5` | Texto principal |
| text-muted | `#8A8A90` | Texto secundário |
| accent | `#FF3B47` | Vermelho principal (botões, ativo, placar) |
| accent-soft | `#FF6B74` | Rótulos e chips em vermelho |
| on-accent | `#0A0A0A` | Texto sobre o vermelho |

- Fonte: **Urbanist** (400–800).
- Cantos: cards 18–24px, chips e botões em pílula (999px).
- Brilho vermelho: `box-shadow: 0 6px 20px rgba(255,59,71,0.45)` em botões principais; gradiente radial vermelho nos cards de destaque.
- Barra inferior com 5 itens: Início, Jogos, botão central **Ao vivo** (só admin: registrar a partida), Ranking, Perfil.
- Cores dos times vêm do cadastro do time (ex.: Azul `#2F6BFF`, Branco `#E8E8E8`, Verde `#22A55B`).

## Regras do projeto

- Mobile-first: desenhar para 390px de largura; áreas de toque com no mínimo 44px.
- Todo texto da interface em português do Brasil.
- Ativar a persistência offline do Firestore: a quadra pode ter sinal ruim e os lances não podem se perder.
- Química entre jogadores só aparece com pelo menos 5 partidas juntos; abaixo disso, mostrar "poucos jogos juntos".
- Na apresentação, química sempre positiva ("melhores parceiros"), nunca "pior dupla".
- Testar regras e Functions no Firebase Emulator Suite antes de publicar.
- Nunca commitar `.env`, chaves de service account ou `firebase-debug.log`.

## Como trabalhar

- Uma etapa por vez (veja `PROMPTS.md`). Antes de codar uma etapa, proponha um plano curto e espere aprovação.
- Ao terminar uma etapa: rodar o build, testar no navegador em 390px, fazer commit e atualizar a seção Status abaixo.
- Deploy (`firebase deploy`) só com confirmação do Pedro.
- Se o briefing e o design discordarem, pergunte antes de decidir.

## Glossário

- **Dia de futebol**: um encontro (toda quarta, 21h às 22h30), com várias partidas.
- **Partida**: um jogo entre dois times dentro do dia.
- **Time**: grupo de jogadores daquele dia (ex.: Azul, Branco, Verde).
- **Lance**: um gol registrado, com autor e assistência.
- **G+A**: gols + assistências.
- **Aproveitamento**: (3×vitórias + empates) ÷ (3×partidas).
- **Química**: desempenho de uma dupla quando joga junta (conexões de assistência, aproveitamento juntos).

## Status

- [x] Etapa 1 — Projeto base, tema e navegação (inclui troca Admin/Jogador)
- [ ] Etapa 2 — Firebase: Firestore, regras e Function de estatísticas
- [ ] Etapa 3 — Ao vivo: registrar partida (admin)
- [ ] Etapa 4 — Ranking e Jogos
- [ ] Etapa 5 — Perfil e química
- [ ] Etapa 6 — Convites, login (e-mail/senha + Google), PWA e deploy no Hosting
