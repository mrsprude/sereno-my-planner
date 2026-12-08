# 📓 Planner Digital

Planner digital interativo feito com **Next.js (App Router)**, **Tailwind CSS** e **Lucide React**, com visual editorial em tons de creme e terracota (modo claro e escuro). Funciona sem conta, salvando tudo no navegador, e, ao entrar com uma conta, sincroniza os dados na nuvem com **Supabase**. Pronto para deploy na **Vercel**.

![Demonstração do Planner Digital](docs/demo.gif)

🔗 **Demonstração online:** https://sereno-my-planner.vercel.app

## ✨ Funcionalidades

### Conta e sincronização
- Login com **link mágico por e-mail** (Gmail, iCloud, Outlook e outros), **Google**.
- Dados salvos na conta (uma linha por usuário, protegida por Row Level Security) e acessíveis em qualquer aparelho.
- Na primeira entrada, os dados locais sobem para a conta. Ao sair, o navegador é limpo para não misturar dados entre pessoas.
- Com o Supabase configurado, o acesso exige conta: apresentação por abas → "Vamos começar" (cadastro) → guia interativo que destaca na própria tela onde clicar (como usar, instalar o app, sincronizar a agenda e ativar notificações). Sem as variáveis de ambiente, o planner roda 100% local no `localStorage`.
- **App instalável (PWA)** em computador, Android e iPhone, com funcionamento offline básico.
- **Lembretes por e-mail** (consultas, prazos, aniversários) via Vercel Cron + Resend, opcionais por usuário.
- Exportar e Importar JSON (backup). O Importar também reconhece o formato de backups de versões anteriores do planner.

### Índice Central
- Data do dia, botão de nova tarefa e **Foco do Ano**: tags de foco e **objetivos** em cards, cada um com **tag, data limite** (com aviso "faltam Nd" ou "atrasado") e barra de progresso.
- Resumo do dia (tarefas, hábitos e sono), aniversariantes do mês e atalhos rápidos.

### Planejamento
- **Anual:** 12 mini-calendários com feriados nacionais fixos, viagens, marcos e prazos.
- **Mensal:** foco do mês, grade ampla, prazos/marcos e aniversariantes.
- **Semanal:** prioridades da semana, colunas de segunda a domingo e Balanço/Revisão de Domingo.
- **Diária:** grade horária de 24 horas (00h às 23h).
- Toda tarefa (título, data, período/horário, categoria) aparece automaticamente nas visões Semanal e Diária, com check e comentário.
- **Mover tarefas:** arraste o card para outro dia (Visão Semanal) ou outro horário (Visão Diária); em telas de toque, use o lápis e os botões "‹ dia" e "dia ›".
- **Sincronizar Agenda:** link do Google Agenda ou arquivo `.ics` (Apple Calendar e outros).

### Aniversários e Presentes
- Cadastro com nome, data e ideias de presente, com alerta automático no mês e link direto para as ideias.

### Hábitos, Saúde e Espiritualidade
- Habit tracker mensal com porcentagem, registro de sono e humor, consultas, Meal Prep semanal (café da manhã, almoço, café da tarde, jantar e ceia) e lista de mercado por categoria.
- **Tracker de leitura da Bíblia** (66 livros, 1.189 capítulos, com porcentagem por livro e Testamento) e **tracker de livros** por páginas lidas, checklist de leitura bíblica, oração diária e mural de pedidos com "Oração respondida".

### Moodboard do Ano
- Mural livre por ano: fotos (upload na nuvem, privado por usuário), frases, blocos de cor e stickers, com arrastar e redimensionar (mouse e toque). Requer rodar `supabase/moodboard.sql`.

### Listas & Cultura e Caderno Livre
- Filmes e Séries (status e nota), Livros Lidos, Ideias de Presentes e **Brain Dump** (ideia vira tarefa agendada).
- Páginas e fichas de projeto duplicáveis, com fundo Branco, Pautado, Pontilhado ou Quadriculado.
- **Stickers:** gaveta com 22 stickers em SVG para colar nos dias da Visão Semanal e Mensal e nas páginas do caderno.

## 📣 Avisos de novidades

A cada atualização, o planner mostra uma janela "Novidades" uma única vez para cada pessoa (e o botão **Novidades** no menu permite rever). Para anunciar uma atualização, adicione um novo item **no topo** da lista em `lib/changelog.ts`, com um `id` novo e uma explicação curta.

## 🧱 Stack

| Tecnologia | Uso |
|---|---|
| Next.js 14 (App Router), React 18, TypeScript | Framework e interface |
| Tailwind CSS 3, Lucide React | Estilos, tema e ícones |
| Supabase (Auth + Postgres) | Login e sincronização |
| localStorage | Funcionamento offline e sem conta |

## 🚀 Como rodar

Requisitos: **Node.js 18.17+**.

```bash
git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO
npm install
cp .env.local.example .env.local   # preencha com os valores do seu Supabase
npm run dev
```

Abra http://localhost:3000. Sem as variáveis de ambiente, o planner roda normalmente, só sem o botão de login.

## 🔐 Configurar o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No **SQL Editor**, rode o conteúdo de `supabase/schema.sql` (cria a tabela `planner_data` com regras de acesso por usuário).
3. Em **Authentication → URL Configuration**, defina o **Site URL** (endereço do site) e adicione em **Redirect URLs** o endereço com `/**` e `http://localhost:3000/**`.
4. (Opcional) Ative o **Google** em **Authentication → Providers**, usando o Client ID e o Secret criados no Google Cloud, com a callback `https://SEU-PROJETO.supabase.co/auth/v1/callback`.
5. Copie a **Project URL** e a **Publishable key** (Settings → API Keys) para as variáveis:

```
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

> A URL e a publishable key são públicas por natureza. **Nunca** coloque a *secret key* nem Client Secrets no código ou no GitHub. O arquivo `.env.local` está no `.gitignore`.

## ☁️ Deploy na Vercel

1. Envie o projeto para o GitHub e importe na Vercel (**Add New → Project**).
2. Em **Settings → Environment Variables**, cadastre as duas variáveis acima (tipo *Config*, pois têm o prefixo `NEXT_PUBLIC_`).
3. Faça o deploy. Cada `git push` na `main` publica uma nova versão. Se alterar variáveis depois, faça um novo deploy.

## 🔔 Notificações push (app fechado)

1. Gere as chaves: `npx web-push generate-vapid-keys`.
2. Na Vercel, cadastre `NEXT_PUBLIC_VAPID_PUBLIC_KEY` (Config), `VAPID_PRIVATE_KEY` (Secret) e `VAPID_SUBJECT` (`mailto:seu@email.com`). Também são necessários `SUPABASE_SECRET_KEY` e `CRON_SECRET`.
3. No Supabase, rode `supabase/push.sql` e, depois do deploy, `supabase/push-cron.sql` (agendador a cada minuto com pg_cron + pg_net).
4. No iPhone, o app precisa estar instalado na Tela de Início (iOS 16.4 ou superior).

## 🗂️ Estrutura

```
app/            # Rotas: /, /planejamento, /habitos, /espiritualidade,
                #   /aniversarios, /listas, /caderno
components/     # Dashboard, Planner, Cal, Habits, Health, Spirit, Birthdays,
                #   BirthdayAlert, Culture, Notebook, Account, Shell
lib/store.tsx   # Estado global, localStorage, sincronização e auth
lib/supabase.ts # Cliente do Supabase
lib/migrate.ts  # Conversão de backups de versões anteriores
lib/sync.ts     # Google Agenda e arquivo .ics
lib/sticker.tsx # Catálogo e colagem de stickers
supabase/       # schema.sql
```

## ⚠️ Limitações conhecidas

- Tarefas podem ser editadas (título, data, horário e categoria); eventos e consultas só podem ser excluídos. Não há recorrência.
- Feriados automáticos são só os nacionais fixos.
- O arrastar de stickers não funciona em telas de toque (use o clique com o botão 📌).
- Login com Microsoft e Apple ainda não estão disponíveis. Contas Outlook e iCloud entram pelo link mágico.
- A sincronização grava o planner inteiro; edições simultâneas em dois aparelhos podem sobrescrever uma à outra (vale a última).

## 🛣️ Próximos passos

- Lembretes por e-mail (consultas, aniversários e prazos).
- Notificações push no celular.
- Edição de tarefas, recorrência e painel de estatísticas.

## 📄 Licença

Defina a licença do seu projeto (por exemplo, MIT).
