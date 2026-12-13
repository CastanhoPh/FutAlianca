# Briefing — App do Futebol da Igreja

Dec 13, 2026 · @Pedro Castanho

## Visão geral

Um app mobile-first que registra cada jogo do futebol da igreja (times, placar, gols e assistências) e transforma esses registros em estatísticas por jogador e por dupla.

- **Problema:** hoje os resultados se perdem no grupo de WhatsApp; ninguém sabe quem mais marcou, quem mais deu passe ou quais duplas rendem juntas.
- **Objetivo do MVP:** o admin registra um jogo em menos de 2 minutos, no celular, na beira do campo.
- **Objetivo de longo prazo:** cada jogador tem seu acesso, vê o próprio perfil, confirma presença; o admin monta os times do próximo jogo com base em presença e estatísticas.
- **Tom:** comunidade e resenha, não liga profissional. Comparações saudáveis, sem expor ninguém negativamente.

**Agenda fixa:** um único grupo, toda quarta-feira das 21h às 22h30.

- O app cria sozinho o próximo dia de futebol (quarta, 21h–22h30); o admin só ajusta vagas ou local se precisar.
- O admin pode cancelar uma quarta específica (feriado, chuva) ou marcar um jogo extra em outra data.
- Lembrete de presença sai na quarta às 12h; a lista de presença fecha às 20h. Os dois horários são configuráveis.
- Um só ranking, acumulado desde o primeiro jogo registrado; sem temporadas definidas e sem vários grupos.

## Perfis de acesso

Dois perfis no lançamento completo; no MVP só o admin faz login e o resto é público (somente leitura).

| Perfil | Pode ver | Pode fazer |
| --- | --- | --- |
| Visitante (MVP) | Ranking, jogos, perfis | Nada — só leitura por link |
| Jogador | Tudo acima + seu perfil completo e química com cada parceiro | Confirmar/cancelar presença, editar foto e posição |
| Admin | Tudo | Registrar jogos, gols e assistências; montar times; marcar presença de outros; cadastrar jogadores; promover admins |

**Acesso por convite**

Ninguém cria conta sozinho: o acesso começa sempre por um convite de um admin.

1. O admin digita o e-mail da pessoa e marca se ela também será admin.
2. O Firebase Authentication envia um e-mail com um link de acesso (grátis, sem serviço de e-mail à parte).
3. Pelo link, a pessoa completa o cadastro: nome completo, data de nascimento, foto e cria a própria senha.
4. O cadastro fica ligado à conta; se o admin marcou, ela já entra como admin.
5. Depois disso, o login é por e-mail e senha ou por "Entrar com Google"; as duas formas levam à mesma conta.

- Pede-se a data de nascimento, não a idade: o app calcula a idade.
- O convite vale por 7 dias e só pode ser usado uma vez; se expirar, o admin reenvia.
- Há jogadores menores de 18 anos. A LGPD exige autorização dos responsáveis para guardar dados e foto, então o cadastro mostra um campo de autorização do responsável, obrigatório quando a data de nascimento indicar menos de 18 anos. O perfil do menor fica fechado por padrão: nome, foto e estatísticas só aparecem para quem está logado, nunca para visitantes. A data de nascimento nunca é exibida, de ninguém; o app mostra no máximo a idade.
- Nenhuma senha é definida pelo admin nem guardada no código; cada pessoa cria a sua.

**Privacidade e dados (LGPD)**

- **Termos de uso e política de privacidade:** a pessoa lê e aceita no cadastro; sem aceite, o cadastro não é concluído. O app guarda a data e a versão aceita. Se o texto mudar, o app pede um novo aceite.
- **Excluir minha conta:** no Perfil, a pessoa pede a exclusão dos próprios dados. Nome, foto, data de nascimento e contatos são apagados; os gols e jogos antigos ficam como "Jogador removido", para o placar dos jogos não mudar. O responsável pode pedir a exclusão do menor.
- **Backup automático:** uma cópia semanal do banco (Firestore) guardada no próprio Google Cloud, com as últimas 8 cópias.

**Admins e modo de visualização**

- Começam 4 admins, e outros serão adicionados depois pelo mesmo convite. A lista de e-mails não fica no repositório do código, que é público.
- Todo admin também é jogador. No Perfil, ele alterna entre a visualização de **Admin** (botão "Ao vivo" e ferramentas de admin) e a de **Jogador** (o app como os jogadores veem). A escolha fica salva no aparelho.
- Trocar para Jogador só muda a interface; a permissão continua valendo e quem garante a segurança são as regras do banco.

## Funcionalidades por fase

O MVP resolve o registro e as estatísticas; acesso individual e presença vêm na fase 2.

**Fase 1 — MVP (admin registra, todos veem)**

- Cadastro de jogadores (nome, apelido, foto, posição preferida)
- Registrar um dia de futebol com várias partidas (ex.: rodízio de 3 times, "quem ganha fica")
- Por partida: times, goleiro de cada time, placar, cada gol com autor + assistência (opcional) + tipo (normal ou pênalti) + gol contra
- Corrigir e desfazer lances; toda edição do admin fica registrada com quem mudou e quando
- Funcionar sem internet na quadra: os lances ficam no celular e sobem quando a conexão voltar
- Jogador convidado: quem apareceu sem cadastro entra na hora e depois é unido ao cadastro dele
- Regras da pelada por dia de futebol: "quem ganha fica", fila dos times de fora, limite de tempo ou de gols, com cronômetro na tela Ao vivo
- Ranking: artilharia, assistências, participações (G+A), vitórias, aproveitamento
- Estatísticas de goleiro: gols sofridos e jogos sem sofrer gol
- Perfil do jogador com card de destaque (Jogos, Gols, Assistências), gráficos e química com parceiros
- Histórico de jogos
- Mensalidades: o admin marca quem pagou cada mês e quem pagou avulso (só um dia)
- Acesso dos admins por convite e troca entre visualização de Admin e de Jogador

**Fase 2 — acesso individual**

- Convite e login de jogador (e-mail e senha ou Google), com cadastro completo
- Confirmar presença no próximo jogo (lista com limite de vagas e lista de espera)
- Lista de espera automática: se alguém cancela, o próximo entra e recebe um aviso
- Admin marca presença de quem não tem celular/acesso
- Montar times do próximo jogo: manual (arrastar) ou sorteio equilibrado pelas estatísticas
- Notificações no celular: o app pede permissão ao ser aberto; avisos de lembrete para confirmar presença, "você foi escalado no time X", vaga liberada na lista de espera e aniversariantes do dia
- Aniversariantes do mês na tela Início (só dia e mês, visível só para quem está logado)
- Compartilhar o card do perfil (Jogos, Gols, Assistências) como imagem nos stories
- Jogador vê a própria situação da mensalidade
- Busca de jogadores por nome ou apelido, a partir da lupa da tela inicial
- Comparar dois jogadores lado a lado: gols, assistências, aproveitamento, presença e jogos juntos, no mesmo formato de barras do perfil
- Privacidade: o jogador pode esconder o próprio perfil da parte pública
- Exportar os dados em planilha (backup e análise fora do app)

**Futuro**

- Conquistas e badges (hat-trick, 10 jogos seguidos)
- Craque da partida por votação
- Compartilhar card do resultado no WhatsApp/Instagram
- Retrospecto entre times ou entre dois jogadores (o "rival"), no estilo do card de partida
- Retrospectiva do ano em dezembro, com os números de cada jogador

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

**Goleiros** — sem métricas próprias eles nunca aparecem no ranking. Cada partida registra o goleiro de cada time, e o app calcula:

- Gols sofridos e média por jogo
- Jogos sem sofrer gol
- Aba "Goleiros" no ranking, separada da artilharia

**Gols de pênalti** — cada gol é marcado como normal ou pênalti. Os pênaltis contam na artilharia normalmente e aparecem também à parte no perfil ("18 gols, 3 de pênalti").

**Mensalidades** — todos pagam por mês. O admin registra, para cada mês, quem pagou a mensalidade e quem pagou avulso (só aquele dia de futebol). A tela de mensalidades mostra o mês escolhido com três grupos: pagos, avulsos e pendentes. Valores da mensalidade e do avulso são configuráveis pelo admin. Pagamento é visível só para admins; na fase 2, cada jogador vê apenas a própria situação.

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
| Início | Todos | Próximo futebol (data, confirmados), último resultado, destaques da semana, aniversariantes do mês (logados) |
| Ranking | Todos | Abas Gols / Assistências / G+A / Aproveitamento / Goleiros, filtro de período (tudo, este ano, últimos 30 dias) |
| Jogos | Todos | Lista de dias de futebol; cada partida com placar e linha do tempo de gols (pênaltis marcados) |
| Perfil do jogador | Todos | Card de destaque (Jogos, Gols, Assistências), gráfico, evolução, melhores parceiros e conexões de assistência; troca Admin/Jogador para admins |
| Entrar | Todos | E-mail e senha ou "Entrar com Google" |
| Completar cadastro | Convidado | Nome completo, data de nascimento, foto, senha e, se menor de 18, autorização do responsável |
| Permitir notificações | Todos | Explicação curta e pedido de permissão ao abrir o app |
| Busca (fase 2) | Todos | Campo de busca por nome ou apelido, resultados com avatar e atalho para o perfil |
| Comparar jogadores (fase 2) | Todos | Escolher dois jogadores e ver as estatísticas lado a lado em barras, mais o retrospecto juntos e contra |
| Registrar partida (Ao vivo) | Admin | Times lado a lado, placar grande, cronômetro, gol normal ou pênalti por jogador, desfazer e editar lances |
| Mensalidades | Admin | Escolher o mês; pagos, avulsos e pendentes; marcar pagamento mensal ou avulso; valores configuráveis |
| Convidar pessoa | Admin | E-mail, marcar como admin, lista de convites pendentes e reenvio |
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

Acréscimos ao modelo pelas novas funcionalidades:

| Item | Campos | Para quê |
| --- | --- | --- |
| jogadores | + data\_nascimento, autorizacao\_responsavel, perfil\_publico, convidado (bool) | Cadastro completo, LGPD, privacidade, jogador avulso, aniversariantes |
| convites | email, admin (bool), criado\_por, expira\_em, usado\_em | Acesso por convite de 7 dias, uso único |
| dias\_futebol | + regras (formato, limite de tempo, limite de gols) | Regras da pelada e cronômetro |
| partidas | + goleiro\_a\_id, goleiro\_b\_id | Estatísticas de goleiro |
| gols | + tipo (normal / pênalti) | Gols de pênalti à parte |
| historico\_edicoes | quem, quando, o que mudou (antes/depois) | Registro de toda correção de lance |
| pagamentos | jogador\_id, tipo (mensal / avulso), mes (AAAA-MM), dia\_id (se avulso), valor, registrado\_por, registrado\_em | Quem pagou cada mês e quem pagou avulso |
| configuracoes | valor\_mensalidade, valor\_avulso | Valores definidos pelo admin |
| tokens\_notificacao | jogador\_id, token, aparelho, criado\_em | Enviar notificações para o celular |

No Firestore esse modelo vira coleções e subcoleções; o `CLAUDE.md` do repositório tem o mapeamento.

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
| Banco | Cloud Firestore, com modo offline | Registros dos jogos e estatísticas já calculadas; lances não se perdem sem sinal |
| Lógica | Cloud Functions | Recalcula ranking, perfis, goleiros e química ao encerrar ou editar uma partida |
| Login | Firebase Authentication (e-mail e senha + Google) | Convite por e-mail com link; cada pessoa cria a própria senha |
| Arquivos | Cloud Storage | Fotos dos jogadores |
| Hospedagem | Firebase Hosting | Deploy pelo Firebase CLI |
| Gráficos | Recharts | Barras e linhas prontos |
| Código | GitHub: CastanhoPh/FutAlianca | Histórico e backup; um commit por etapa |

Ative um alerta de orçamento no Blaze para não ter surpresa na fatura.

Notificações usam o Firebase Cloud Messaging. No Android funcionam direto no navegador; no iPhone, só depois que o app é instalado na tela de início ("Adicionar à Tela de Início"), então o app mostra esse passo para quem usa iPhone antes de pedir a permissão.

**Próximos passos**

- [x] Escolher a direção visual: E — Noite Vermelha
- [x] Criar o repositório no GitHub (CastanhoPh/FutAlianca)
- [x] Etapa 1: projeto base, tema e navegação, com troca Admin/Jogador
- [x] Confirmar se haverá jogadores menores de 18 anos: sim, com autorização do responsável e perfil fechado por padrão
- [ ] Criar o projeto Firebase (Blaze, alerta de orçamento, Firestore, Storage, Hosting, Authentication com e-mail/senha e Google)
- [ ] Levantar a lista de jogadores atuais e o formato do futebol (quantos times, rodízio, tempo de partida)
- [ ] Decidir se o histórico antigo será importado
- [ ] Etapa 2: coleções do Firestore, regras de segurança e Cloud Function de estatísticas
- [ ] Etapas 3 a 6: Ao vivo, Ranking e Jogos, Perfil e química, convites e deploy
- [ ] Testar registrando um jogo real na beira do campo
