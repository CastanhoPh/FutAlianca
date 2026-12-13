# FutAlianca — prompts para o Claude Code

Envie um prompt por vez. Só passe para o próximo depois de testar o resultado.

## Prompt 0 — Começar

```
Leia o CLAUDE.md, o BRIEFING.md e as imagens da pasta design/ (versão E — Noite Vermelha).
Ainda não escreva código. Me devolva:
1. Um resumo do que você entendeu do app em até 10 linhas.
2. A estrutura de pastas que você propõe.
3. O plano das etapas 1 a 6 do CLAUDE.md, com o que cada uma entrega.
4. Dúvidas que eu preciso responder antes de começar.
```

## Etapa 1 — Projeto base, tema e navegação

```
Etapa 1: crie o projeto React + Vite + TypeScript com Tailwind, React Router e vite-plugin-pwa.
Configure os design tokens e a fonte Urbanist conforme o CLAUDE.md.
Crie o layout com a barra inferior de 5 itens (Início, Jogos, Ao vivo no centro, Ranking, Perfil) e páginas vazias para cada uma, seguindo design/noite-vermelha-referencia.html.
Inicie o git, crie o .gitignore (incluindo .env) e faça o primeiro commit.
```

## Etapa 2 — Banco de dados

```
Etapa 2: configure o Firebase no projeto (firebase.json, .firebaserc, Firestore, Storage, Hosting, Functions em TypeScript e Emulator Suite).
Crie as coleções conforme a seção "Modelo no Firestore" do CLAUDE.md e escreva o firestore.rules e o storage.rules (leitura pública, escrita só para admins, estatisticas/** bloqueado para o app).
Crie a Cloud Function que, quando uma partida é encerrada ou um lance de partida encerrada é editado, recalcula as estatísticas dos períodos geral, ano e últimos 30 dias (não há temporadas): estatísticas por jogador (gols, assistências, G+A, vitórias, empates, derrotas, aproveitamento, presença) e por dupla (jogos juntos, vitórias juntos, assistências de um para o outro).
Crie um script de seed com jogadores e jogos fictícios para rodar no emulador.
Conecte o front ao Firebase usando o .env.example e ative a persistência offline do Firestore.
```

## Etapa 3 — Ao vivo: registrar partida (admin)

```
Etapa 3: construa a tela "Ao vivo" seguindo design/04-ao-vivo-admin.png.
Fluxo: escolher o dia de futebol e os dois times → placar grande → tocar em "+ Gol" do time → painel com quem marcou → quem deu o passe (ou "sem passe") → opção de gol contra → salvar.
Mostre a lista de lances com opção de editar e desfazer. Botão para encerrar a partida.
Registrar um gol deve levar no máximo 3 toques.
```

## Etapa 4 — Ranking e Jogos

```
Etapa 4: construa a tela Ranking (abas Gols, Assistências, G+A, Aproveitamento; filtro de período: tudo, este ano, últimos 30 dias; mínimo de 5 jogos) e a tela Jogos seguindo design/02-jogos.png (fileira de quartas-feiras, card do placar sobre o campo, partidas do dia com filtro por time).
Atualize a tela Início seguindo design/01-inicio.png, com o último futebol e o próximo agendado.
```

## Etapa 5 — Perfil e química

```
Etapa 5: construa o Perfil seguindo design/03-perfil.png: cabeçalho com brilho, gols e assistências em destaque, abas Estatísticas / Química / Evolução.
Estatísticas: barras comparando o jogador com a média do grupo.
Química: melhores parceiros (aproveitamento juntos) e conexões de assistência, respeitando o mínimo de 5 partidas juntos.
Evolução: gráfico de G+A por dia de futebol com Recharts.
```

## Etapa 6 — Login de admin, PWA e deploy

```
Etapa 6: implemente o acesso por convite descrito no CLAUDE.md (tela Convidar pessoa para admins, e-mail com link do Firebase Auth, tela Completar cadastro, Cloud Function que valida o convite) e o login por e-mail e senha ou Google.
Ligue o isAdmin do ViewModeProvider ao documento admins/{uid} e proteja a tela Ao vivo e as ações de escrita.
Finalize o PWA (ícone, nome FutAlianca, cor de tema #070707) para instalar no celular.
Configure o Firebase Hosting (rewrite de SPA para index.html) e me mostre o comando de deploy. Não rode o deploy sem a minha confirmação.
```

## Fase 2 (depois do MVP)

- Login de jogador e vínculo com o cadastro
- Confirmar presença com limite de vagas e lista de espera
- Admin marcando a presença de outros
- Montar times (manual ou sorteio equilibrado)
- Notificações
- Busca de jogadores
- Comparar dois jogadores lado a lado
