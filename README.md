# FutAlianca

App mobile-first de estatísticas do futebol da igreja: times, placar, gols, assistências, ranking, perfil e química entre jogadores.

## Comece aqui

1. No [console do Firebase](https://console.firebase.google.com), crie o projeto e:
   - ative o plano Blaze e crie um alerta de orçamento;
   - ative Firestore, Storage, Hosting e Authentication (provedor Google);
   - em Configurações do projeto > Seus apps, registre um app Web e copie a config.
2. Copie `.env.example` para `.env` e preencha com a config do app Web.
3. Instale a Firebase CLI (`npm install -g firebase-tools`) e rode `firebase login`.
4. Abra esta pasta no VS Code, inicie o Claude Code e envie o **Prompt 0** do `PROMPTS.md`. Depois siga as etapas, uma por vez.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão de produção em dist/
npm run lint
```

## O que tem aqui

- `CLAUDE.md` — regras do projeto que o Claude Code lê em toda sessão
- `BRIEFING.md` — o que o app faz, por fase
- `PROMPTS.md` — prompts prontos para cada etapa
- `design/` — telas da versão E (Noite Vermelha) em imagem e um HTML de referência
- `.env.example` — variáveis de ambiente necessárias
