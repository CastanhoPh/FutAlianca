# Briefing — App do Futebol da Igreja

Dec 13, 2026 · @Pedro Castanho

## Visão geral

Um app mobile-first que registra cada jogo do futebol da igreja (times, placar, gols e assistências) e transforma esses registros em estatísticas por jogador e por dupla.

- **Problema:** hoje os resultados se perdem no grupo de WhatsApp; ninguém sabe quem mais marcou, quem mais deu passe ou quais duplas rendem juntas.
- **Objetivo do MVP:** o admin registra um jogo em menos de 2 minutos, no celular, na beira do campo.
- **Objetivo de longo prazo:** cada jogador tem seu acesso, vê o próprio perfil, confirma presença; o admin monta os times do próximo jogo com base em presença e estatísticas.
- **Tom:** comunidade e resenha, não liga profissional. Comparações saudáveis, sem expor ninguém negativamente.

## Perfis de acesso

Dois perfis no lançamento completo; no MVP só o admin faz login e o resto é público (somente leitura).

| Perfil | Pode ver | Pode fazer |
| --- | --- | --- |
| Visitante (MVP) | Ranking, jogos, perfis | Nada — só leitura por link |
| Jogador | Tudo acima + seu perfil completo e química com cada parceiro | Confirmar/cancelar presença, editar foto e posição |
| Admin | Tudo | Registrar jogos, gols e assistências; montar times; marcar presença de outros; cadastrar jogadores; promover admins |

Login sugerido: telefone (código por SMS/WhatsApp) ou Google — o público da igreja raramente lembra senha.

**Admins e modo de visualização**

- Começam 4 admins, e outros serão adicionados depois. A lista de e-mails não fica neste repositório (ele é público); cada admin é um documento em `admins/{uid}` no Firestore.
- Todo admin também é jogador. No Perfil, o admin alterna entre a **visualização de Admin** (com o botão "Ao vivo" e as ferramentas de admin) e a **visualização de Jogador** (o app como os jogadores veem). A escolha fica salva no aparelho.
- Na visualização de Jogador, as telas e ações de admin ficam escondidas; a permissão continua valendo, basta voltar para Admin.

## Funcionalidades por fase

O MVP resolve o registro e as estatísticas; acesso individual e presença vêm na fase 2.

**Fase 1 — MVP (admin registra, todos veem)**

- Cadastro de jogadores (nome, apelido, foto, posição preferida)
- Registrar um dia de futebol com várias partidas (ex.: rodízio de 3 times, "quem ganha fica")
- Por partida: times, placar, cada gol com autor + assistência (opcional) + gol contra
- Ranking: artilharia, assistências, participações (G+A), vitórias, aproveitamento
- Perfil do jogador com gráficos e química com parceiros
- Histórico de jogos

**Fase 2 — acesso individual**

- Login de jogador e vínculo com o cadastro
- Confirmar presença no próximo jogo (lista com limite de vagas e lista de espera)
- Admin marca presença de quem não tem celular/acesso
- Montar times do próximo jogo: manual (arrastar) ou sorteio equilibrado pelas estatísticas
- Notificações: lembrete de confirmar presença, times saíram
- Busca de jogadores por nome ou apelido, a partir da lupa da tela inicial
- Comparar dois jogadores lado a lado: gols, assistências, aproveitamento, presença e jogos juntos, no mesmo formato de barras do perfil

**Futuro**

- Temporadas (ranking por semestre/ano), conquistas e badges (hat-trick, 10 jogos seguidos)
- Craque da partida por votação
- Compartilhar card do resultado no WhatsApp/Instagram
- Controle de mensalidade/caixa do futebol

## Estatísticas e métricas

Tudo é calculado a partir de três registros: quem jogou em qual time, o placar, e cada gol com autor e assistência.

| Métrica | Como calcular | Onde aparece |
| --- | --- | --- |
| Gols | Soma de gols do jogador (exclui gol contra) | Ranking, perfil |
| Assistências | Soma de assistências | Ranking, perfil |
| Participações (G+A) | Gols + assistências | Ranking principal |
| Média por jogo | G, A e G+A ÷ partidas jogadas | Perfil |
| Vitórias / empates / derrotas | Resultado do time do jogador em cada partida | Perfil |
| Aproveitamento | (3×V + 1×E) ÷ (3×partidas) | Ranking, perfil |
| Presença | Dias de futebol em que jogou ÷ dias realizados | Perfil, montagem de times |
| Evolução | G+A por dia de futebol, ao longo do tempo | Gráfico de linha no perfil |

**Química entre jogadores (compatibilidade)** — três leituras complementares, por dupla:

- **Conexão de gol:** quantas vezes A deu assistência para B e B para A. É a métrica mais visual ("Pedro → João: 7 assistências").
- **Aproveitamento juntos:** vitórias quando A e B estão no mesmo time ÷ partidas juntos, comparado ao aproveitamento geral de A. Diferença positiva = boa química.
- **Rival:** aproveitamento de A quando enfrenta B.

Regra de confiança: só mostrar química de duplas com no mínimo 5 partidas juntas, para não tirar conclusão de amostra pequena. Abaixo disso, mostrar "poucos jogos juntos".

Gráficos sugeridos no perfil: radar ou barras (gols, assistências, vitórias, presença, aproveitamento comparado à média do grupo), linha de evolução, e lista dos 3 melhores parceiros e 3 maiores conexões de assistência.

## Fluxos e telas

O app gira em torno de um ciclo semanal; no MVP o admin faz todas as etapas, na fase 2 os jogadores confirmam presença sozinhos.

Ciclo de um dia de futebol (6 etapas):

1. Agendar o futebol (admin: data e vagas)
2. Confirmar presença (jogador ou admin, fase 2)
3. Montar os times (admin: manual ou sorteio)
4. Registrar partidas (admin: placar, gol, passe) — coração do MVP
5. Encerrar o dia (admin: revisa e salva)
6. Estatísticas no ar (ranking, perfis, química) → volta para o próximo futebol

Registrar partida é a tela mais crítica: escolher o time que marcou, tocar no autor, tocar na assistência (ou "sem assistência"). O placar sobe sozinho.

| Tela | Quem usa | Conteúdo |
| --- | --- | --- |
| Início | Todos | Próximo futebol (data, confirmados), último resultado, destaques da semana |
| Ranking | Todos | Abas Gols / Assistências / G+A / Aproveitamento, filtro por temporada |
| Jogos | Todos | Lista de dias de futebol; cada partida com placar e linha do tempo de gols |
| Perfil do jogador | Todos | Números, gráfico, evolução, melhores parceiros e conexões de assistência |
| Busca (fase 2) | Todos | Campo de busca por nome ou apelido, resultados com avatar e atalho para o perfil |
| Comparar jogadores (fase 2) | Todos | Escolher dois jogadores e ver as estatísticas lado a lado em barras, mais o retrospecto juntos e contra |
| Registrar partida (Ao vivo) | Admin | Times lado a lado, placar grande, botões de gol por jogador |
| Montar times | Admin (fase 2) | Lista de confirmados, arrastar para times, sorteio equilibrado |
| Presença | Jogador / admin (fase 2) | Botão confirmar, lista de confirmados e espera |

## Modelo de dados

Sete tabelas cobrem MVP e fase 2; todas as estatísticas são derivadas, nada é digitado duas vezes.

| Tabela | Campos principais | Observação |
| --- | --- | --- |
| jogadores | id, nome, apelido, foto, posição, ativo, user\_id (fase 2), papel (jogador/admin) | user\_id vazio até a pessoa criar acesso |
| dias\_futebol | id, data, local, vagas, status (agendado/realizado) | Um "dia" tem várias partidas |
| presencas | dia\_id, jogador\_id, status (confirmado/espera/ausente), marcado\_por | marcado\_por registra quando o admin confirma por alguém |
| times | id, dia\_id, nome/cor | Ex.: Colete, Sem colete, Azul |
| time\_jogadores | time\_id, jogador\_id | Base da química entre jogadores |
| partidas | id, dia\_id, time\_a\_id, time\_b\_id, gols\_a, gols\_b, ordem | Placar pode ser derivado dos gols |
| gols | partida\_id, time\_id, autor\_id, assistencia\_id, contra (bool), minuto (opcional) | Fonte de gols, assistências e conexões |

Um jogador pode trocar de time entre partidas do mesmo dia; se isso acontecer com frequência, ligar time\_jogadores à partida em vez do dia.

## Design mobile-first e as 3 direções

Todas as telas são pensadas para 390 px de largura, uso com uma mão e luz do sol na beira do campo.

**Regras comuns**

- Navegação inferior com 4 abas: Início, Ranking, Jogos, Perfil (admin ganha botão central "+ Jogo")
- Áreas de toque de no mínimo 44 px; registrar um gol = no máximo 3 toques (time → autor → assistência)
- Contraste alto, números grandes, foto/avatar com iniciais quando não houver foto
- Química sempre positiva na apresentação ("melhores parceiros"), nunca "pior dupla"

**As três direções visuais (no Claude Design)**

| Versão | Conceito | Visual | Para quem funciona melhor |
| --- | --- | --- | --- |
| A — Transmissão | O futebol da igreja com cara de TV esportiva | Fundo escuro, verde-gramado vibrante, tipografia condensada, placar estilo broadcast | Galera mais jovem, clima competitivo |
| B — Álbum | Cada jogador é uma figurinha colecionável | Fundo claro creme, cards de jogador com moldura, cores quentes, tom de comunidade | Grupo misto de idades, foco em pertencimento |
| C — Prancheta | Ferramenta limpa de técnico, dados em primeiro lugar | Branco e cinza, um azul de destaque, gráficos finos, muito respiro | Admin que quer rapidez; fácil de implementar |

Cada versão mostra as mesmas 4 telas: Início (próximo jogo + último resultado), Ranking, Perfil do jogador com química, e Registrar partida (admin).

**Direção escolhida: E — Noite Vermelha**

Fundo preto, cards escuros arredondados, brilho vermelho (#FF3B47), chips em pílula e fonte Urbanist. O placar aparece grande sobre um campo desenhado e o perfil compara o jogador com a média do grupo em barras.

- Barra inferior com 5 itens: Início, Jogos, botão central "Ao vivo", Ranking, Perfil
- O botão "Ao vivo" é a tela do admin para registrar a partida em andamento; não há placar em tempo real para os demais jogadores
- As versões A a D ficam no canvas só como referência

## Stack sugerida e próximos passos

Decisão: Firebase no plano Blaze. Como o Firestore não faz joins, as estatísticas são pré-calculadas por uma Cloud Function sempre que uma partida é encerrada ou editada.

| Camada | Escolha | Motivo |
| --- | --- | --- |
| Front | React + Vite + TypeScript (PWA instalável) | Abre como app no celular sem loja |
| Banco | Cloud Firestore | Registros dos jogos e documentos de estatística já calculados |
| Lógica | Cloud Functions | Recalcula ranking, perfis e química ao encerrar ou editar uma partida |
| Login | Firebase Authentication (Google) | Admin no MVP; jogadores na fase 2 |
| Arquivos | Cloud Storage | Fotos dos jogadores |
| Hospedagem | Firebase Hosting | Deploy pelo Firebase CLI |
| Gráficos | Recharts | Barras e linhas prontos |

**Próximos passos**

- [x] Escolher a direção visual: E — Noite Vermelha
- [ ] Levantar a lista de jogadores atuais e o formato do futebol (quantos times, rodízio, tempo de partida)
- [ ] Decidir se o histórico antigo será importado
- [ ] Criar o projeto Firebase (Blaze, alerta de orçamento, Firestore, Storage, Hosting, Auth)
- [ ] Criar as coleções do Firestore e a Cloud Function de estatísticas
- [ ] Construir o MVP: cadastro, registrar partida, ranking, perfil
- [ ] Testar registrando um jogo real na beira do campo
