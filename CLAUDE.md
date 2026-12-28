# CLAUDE.md — Planner Digital

_Última atualização: 07/12/2026 (README e e-mail descontinuado)._

Documentação do projeto e das decisões tomadas, para retomar o trabalho em qualquer conversa nova.
**Nunca registre aqui chaves secretas** (secret key do Supabase, Private Key VAPID, CRON_SECRET, RESEND_API_KEY, Client Secrets).

## 1. Visão geral
Planner digital interativo em português (Brasil), com visual editorial (creme e terracota), pensado para virar um produto usado por várias pessoas. Funciona como PWA instalável, com login, sincronização na nuvem, lembretes por e-mail e notificações.

- **Site:** https://sereno-my-planner.vercel.app
- **Repositório:** `mrsprude/sereno-my-planner` (branch `main`, deploy automático na Vercel a cada `git push`)
- **Supabase:** projeto `fhnpdfgqutlavvowtxyw` (região us-west-2), URL `https://fhnpdfgqutlavvowtxyw.supabase.co`
- **Usuária:** brasileira, trabalha no WSL (Ubuntu) no Windows, baixa o `planner.zip` e extrai com `unzip -o` sobre a pasta `~/planner`.

## 2. Stack
Next.js 14.2 (App Router) · React 18 · TypeScript · Tailwind 3 (paleta `zinc`/`indigo` redefinida para tons quentes) · Lucide React · Supabase (Auth + Postgres + Storage + pg_cron) · web-push · Vercel (hospedagem).
Fontes: Fraunces (títulos) e Inter (texto), via `next/font/google` (cada fonte em `const` separado no `layout.tsx`).

## 3. Estrutura
```
app/                     rotas: /, /planejamento, /habitos, /espiritualidade, /aniversarios,
                         /listas, /caderno, /moodboard; manifest.ts; layout.tsx
app/api/cron/reminders   (DESCONTINUADO, ver seção 9) e-mail diário via Vercel Cron
app/api/cron/push        push a cada minuto (chamado pelo pg_cron do Supabase)
components/              Shell, Dashboard, Planner, Cal, TimeInput, Habits, Health, Spirit, SpiritTabs,
                         Reading (BibleTracker/BookTracker), Birthdays, BirthdayAlert, Culture, Notebook,
                         Moodboard, Daily, Account, Welcome, GuideTour, WhatsNew, Notifier,
                         InstallApp, PwaRegister
lib/store.tsx            estado global (Context), localStorage, sync Supabase, auth, tipos
lib/supabase.ts          cliente (null se faltarem as variáveis de ambiente)
lib/migrate.ts           converte backups JSON de versões antigas (formato "v0")
lib/sync.ts              link do Google Agenda e arquivo .ics
lib/sticker.tsx          catálogo de 22 stickers, gaveta, colagem
lib/changelog.ts         avisos de novidades ("O que há de novo")
lib/quotes.ts, bible.ts  versículos/mensagens e os 66 livros da Bíblia (1.189 capítulos)
public/                  sw.js (service worker), ícones PWA, demo.gif
supabase/                schema.sql, moodboard.sql, push.sql, push-cron.sql
vercel.json              cron diário dos lembretes por e-mail
```

## 4. Funcionalidades
- **Índice Central:** data, "Nova tarefa", Foco do Ano (tags + objetivos em cards com tag, data limite e progresso), versículo e mensagem do dia (↻ troca), resumo do dia, aniversariantes do mês, atalhos.
- **Planejamento:** abas Anual (mini-calendários, feriados fixos, viagens/marcos/prazos), Mensal (foco do mês, prazos), Semanal (prioridades, colunas, Balanço de Domingo) e Diária (**24 h, 00h–23h**). Atalhos aceitam `?v=Anual|Mensal|Semanal|Diária`.
- **Tarefas ("Regra de Ouro"):** título, data, **horário 24 h (hora e minuto, `TimeInput` com dois selects)** e categoria. Aparecem na Semanal e na Diária; check, comentário, lápis para editar (inclui botões ‹ dia / dia ›), arrastar pela alça ⋮⋮ para outro dia (Semanal) ou outra hora (Diária; mantém os minutos). Sincronizar Agenda: Google Agenda e `.ics`.
- **Aniversários:** 12 cards por mês, edição inline (nome, dia, mês, presentes), só dia e mês (`md = "MM-DD"`), alerta no Índice e na Visão Mensal, link para as ideias de presente.
- **Hábitos & Saúde:** tracker mensal com %, sono, humor, consultas (hora 24 h), Meal Prep (5 refeições: Café da manhã, Almoço, Café da tarde, Jantar, Ceia) e Lista de mercado por categoria (copiar lista, limpar comprados). Em v1.1.0 foram para a aba **Mercado e estoque** (`Market.tsx`, página `/habitos` com abas em `HabitsTabs`) junto com o **Estoque da casa** (`health.stock`: categoria, qtd, mínimo, validade). Push de estoque às 9h (fuso do aparelho): vence em ≤30 dias (1x por produto/validade) e estoque ≤ mínimo (lembra a cada 7 dias).
- **Espiritualidade (3 abas):** Dia a dia (checklist bíblico, oração diária, mural de pedidos), **Leitura da Bíblia** (capítulos por livro, % por livro/Testamento/total), **Livros** (total de páginas, páginas lidas, % automática, Lendo/Concluídos).
- **Listas & Cultura:** Filmes e Séries (status, nota; séries com temporada atual/total), Livros Lidos (páginas e capítulos; **separado** do tracker de livros cristãos da Espiritualidade, por decisão da usuária), Ideias de Presentes (integrada a Aniversários), Brain Dump (ideia → tarefa agendada).
- **Caderno Livre:** páginas e fichas duplicáveis, fundos (branco, pautado, pontilhado, quadriculado), stickers.
- **Stickers:** gaveta com 22 ícones; arrastar ou clicar + 📌 em dias (Semanal/Mensal) e páginas do caderno.
- **Moodboard do Ano:** mural livre por ano (fotos, frases, cores, stickers); arrastar, redimensionar, **girar** (alça + ↺/↻ 15°), trazer p/ frente, **baixar como PNG**. Fotos no Supabase Storage (bucket privado `moodboard`, URLs assinadas de 6 h, redução para 1280 px JPEG).
- **App/UX:** menu lateral, modo claro/escuro, Exportar/Importar JSON (aceita o formato antigo), Novidades, Guia de uso, Instalar app, Notificações.

## 5. Modelo de dados (`Data`, um único bloco JSON por usuário)
`goals` (id,title,progress,tags,date?) · `focusTags` · `tasks` (id,title,date,slot,**time "HH:MM"**,category,done,note) · `birthdays` (id,name,md,gifts) · `events` (feriado/viagem/marco/prazo, date, end?) · `focus` (por mês) · `weekly` (prio, review) · `habits` {names,checks} · `health` {sleep,mood,appts,meals,shop} · `spirit` {bible,prayer,requests} · `culture` {movies,books,dump} · `pages` · `stickers` · `board` (por ano; itens img/text/color/sticker com x,y,w,h,z,r) · `reading` {bible: livro→capítulos lidos, books} · `settings` {remind, guide?}.
Notas: `slot` é legado (Manhã/Tarde/Noite/hNN); `norm()` no store converte para `time` (08:00/14:00/19:00) ao carregar. Campos novos recebem padrão do `empty` (merge raso).

## 6. Auth e sincronização
- Login por **link mágico** e **Google**. (Botão Microsoft foi removido; Apple não implementado.)
- Com Supabase configurado, **o app exige conta**: `Shell` mostra `Welcome` (apresentação por abas → "Vamos começar" → cadastro) e, depois do login, `GuideTour` (guia interativo com destaque na tela, via atributos `data-tour`). Sem variáveis de ambiente, roda 100% local.
- Tabela `planner_data(user_id, data jsonb, updated_at)` com RLS por usuário; salva com debounce de 1,2 s; no 1º login sobe o dado local; nos seguintes a nuvem vence (cópia local em `planner:local-backup`). Ao sair, o localStorage é limpo.

## 7. Variáveis de ambiente (Vercel)
| Nome | Tipo | Uso |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Config | cliente |
| `SUPABASE_SECRET_KEY` | Secret | rota de push (lê todos os dados) |
| `CRON_SECRET` | Secret | protege `/api/cron/push` (inventado por nós: `openssl rand -hex 24`; o mesmo valor vai no `push-cron.sql`) |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_SUBJECT` | Config | push |
| `VAPID_PRIVATE_KEY` | Secret | push |
Variáveis `NEXT_PUBLIC_*` não podem ser Secret na Vercel (usar Config). Mudou variável? Faça novo deploy. Local: `.env.local` (no `.gitignore`).

## 8. Supabase: scripts SQL (SQL Editor)
`schema.sql` (planner_data) · `moodboard.sql` (bucket + políticas) · `push.sql` (`push_subscriptions`, `push_sent`) · `push-cron.sql` (pg_cron + pg_net + Vault, a cada minuto, chama `/api/cron/push` com `Bearer CRON_SECRET`).
URL Configuration: Site URL = site da Vercel; Redirect URLs = `…vercel.app/**` e `http://localhost:3000/**`. Google configurado (Google Cloud, callback `…supabase.co/auth/v1/callback`).

## 9. Lembretes e notificações
- **E-mail (Resend): DESCONTINUADO em 07/12/2026**, substituído pelas notificações push. O código ainda existe e deve ser removido quando conveniente: `app/api/cron/reminders`, `vercel.json`, o toggle "Lembretes por e-mail" em `Account.tsx` e `settings.remind`. Variáveis `RESEND_API_KEY`/`REMINDER_FROM` não são mais necessárias.
- **Notificação local (`Notifier`):** por aparelho (localStorage), avisa X min antes (0–60) enquanto o app está aberto.
- **Push (app fechado):** `Notifier` assina via `pushManager` e grava em `push_subscriptions` (com `lead` e `tz`); `/api/cron/push` envia dentro de uma janela de 3 min e deduplica em `push_sent`; remove assinaturas expiradas (404/410). Tags iguais às locais evitam duplicidade. iPhone: só com app instalado (iOS ≥ 16.4); desktop: navegador precisa estar rodando.

## 10. PWA
`app/manifest.ts`, ícones em `public/`, `sw.js` (network-first com fallback de cache, handlers de `push` e `notificationclick`), registro só em produção (`PwaRegister`), botão `InstallApp`.

## 11. Design system
Fundo creme `#faf5ef`, cards `#fffdfa`, destaque terracota (`indigo-*` redefinido), banner sálvia `#e6efe3`, escuro `#1f1b17`. Classes em `globals.css`: `.btn`, `.btn-p`, `.inp`, `.card`, `.eyebrow`. Títulos (`h1–h3`) em serifa.

## 12. Convenções de trabalho (para o Claude)
1. Entregar sempre o `planner.zip` atualizado (+ arquivos soltos quando poucos) e dizer: *não rodei o build; rode `npm run build`*.
2. **Toda atualização visível ganha uma entrada no topo de `lib/changelog.ts`** (id novo) e uma linha no README quando for funcionalidade.
3. Explicar a atualização com: `cd ~ && unzip -o …/planner.zip && cd planner && git add . && git commit && git push`. Avisar quando houver `npm install` ou SQL novo.
4. Nunca pedir nem repetir segredos; avisar se aparecerem em prints.
5. **Releases:** versões `vMAJOR.MINOR.PATCH` (v1.0.0 = estado de 28/12/2026). A tag `v*` enviada ao GitHub dispara `.github/workflows/release.yml`, que cria a release com a mensagem da tag + commits. Atualizar `version` no `package.json` junto.
6. Texto em português do Brasil, tom simples e acolhedor, passos numerados.

## 13. Histórico resumido
Base (sidebar, visões, tarefas sincronizadas, `.ics`/Google) → módulos (aniversários, hábitos/saúde, espiritualidade, listas, caderno, stickers) → novo design (creme/terracota) + importação do backup antigo → objetivos com tag/data → login Supabase (link mágico, Google) + sync → lembretes por e-mail (depois descontinuados) → PWA, edição e arrastar tarefas → aniversários por mês → Moodboard (upload, girar, PNG) → aviso de novidades → versículos, horário exato, notificações locais → horário 24 h e Diária 24 h → apresentação + cadastro + guia interativo → trackers de Bíblia e livros → **push com app fechado (concluído)**.

## 14. Status atual e pendências
**Push (concluído e validado em 07/12/2026):** notificações push funcionando com o app fechado, testadas pela usuária. O agendador roda a cada minuto (`planner-push`); para pausar: `select cron.unschedule('planner-push');`. Diagnóstico, se algo falhar: `curl -H "Authorization: Bearer $CRON_SECRET" https://sereno-my-planner.vercel.app/api/cron/push` (deve retornar `{"ok":true,...}`), `select status_code, content from net._http_response order by created desc limit 5;` e `select status, return_message from cron.job_run_details order by start_time desc limit 5;`.
**Pendências:** remover o código dos lembretes por e-mail; domínio próprio + SMTP personalizado para o e-mail do link mágico (o padrão do Supabase tem limite baixo); login por código de 6 dígitos (iPhone/PWA); editar eventos e consultas; tarefas recorrentes; painel de estatísticas (hábitos, sono, humor); login Microsoft/Apple; ligar "Livros" (Espiritualidade) a "Livros Lidos" (Listas); gerar a lista de mercado a partir do cardápio; conferir `git ls-files | grep env` (o `.env.local` não deve estar no repositório).

## 15. Limitações conhecidas
Sincronização grava o bloco inteiro (última edição vence entre aparelhos); arrastar tarefas não funciona em toque (usar lápis); feriados automáticos só os fixos; versículos em ARC digitados de memória (conferir em `lib/quotes.ts`); código entregue sem execução do build (validar com `npm run build`).
