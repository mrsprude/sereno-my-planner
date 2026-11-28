# 📓 Planner Digital

Planner digital interativo, 100% no navegador, feito com **Next.js (App Router)**, **Tailwind CSS** e **Lucide React**. Todos os dados ficam no `localStorage` do seu navegador, sem servidor, sem banco de dados e sem login. Pronto para deploy na **Vercel**.

## ✨ Funcionalidades

### Navegação
- Sidebar lateral recolhível no mobile.
- Modo Claro / Modo Escuro (preferência salva).
- Exportar e Importar todos os dados em JSON (backup e troca de dispositivo).

### Índice Central
- Banner de **Objetivos e Focos do Ano** com barras de progresso e tags.
- Atalhos para todos os módulos, resumo do dia e alerta de **aniversariantes do mês**.

### Planejamento
- **Visão Anual:** 12 mini-calendários com feriados nacionais fixos, viagens, marcos e prazos.
- **Visão Mensal:** foco do mês, grade ampla, prazos/marcos e aniversariantes em destaque.
- **Visão Semanal:** prioridades da semana, colunas de segunda a domingo e bloco de **Balanço/Revisão de Domingo**.
- **Visão Diária:** grade horária das 06h às 23h.
- **Regra de Ouro:** toda tarefa (título, data, período/horário, categoria) aparece automaticamente nas visões Semanal e Diária, com check de concluído e comentário.
- **Sincronizar Agenda:** link do Google Agenda ou download de arquivo `.ics` (Apple Calendar e outros).

### Aniversários e Presentes
- Cadastro com nome, data e ideias de presente.
- Alerta automático no Índice Central e na Visão Mensal, com link direto para as ideias da pessoa.

### Hábitos, Saúde e Bem-Estar
- Habit tracker mensal com porcentagem de constância.
- Registro de sono, seletor de humor, consultas médicas e planejador de refeições (Meal Prep).

### Espiritualidade
- Checklist de leitura bíblica, oração diária e mural de pedidos com "Oração respondida".

### Listas & Cultura
- Filmes e Séries (status e nota), Livros Lidos, Ideias de Presentes (integrada aos aniversariantes) e **Brain Dump** com conversão de ideia em tarefa agendada.

### Caderno Livre
- Páginas e fichas de projeto duplicáveis, com fundo Branco, Pautado, Pontilhado ou Quadriculado (CSS puro).

### Stickers
- Gaveta com 22 stickers em SVG (Metas, Humor, Alertas, Datas especiais, Decoração), para arrastar ou clicar e colar na Visão Semanal, na Visão Mensal e no Caderno.

## 🧱 Stack

| Tecnologia | Uso |
|---|---|
| Next.js 14 (App Router) | Framework e roteamento |
| React 18 + TypeScript | Interface e tipagem |
| Tailwind CSS 3 | Estilos e tema claro/escuro |
| Lucide React | Ícones |
| localStorage | Persistência de dados |

## 🚀 Como rodar

Requisitos: **Node.js 18.17+**.

```bash
git clone https://github.com/SEU-USUARIO/planner.git
cd planner
npm install
npm run dev
```

Abra http://localhost:3000.

Build de produção:

```bash
npm run build
npm start
```

## ☁️ Deploy na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. Mantenha as configurações detectadas (Next.js) e clique em **Deploy**.

Cada `git push` publica uma nova versão automaticamente.

## 🗂️ Estrutura

```
app/            # Rotas (App Router): /, /planejamento, /habitos, /espiritualidade,
                #   /aniversarios, /listas, /caderno
components/     # Dashboard, Planner, Cal, Habits, Health, Spirit, Birthdays,
                #   BirthdayAlert, Culture, Notebook, Shell
lib/store.tsx   # Estado global + persistência em localStorage + export/import JSON
lib/sync.ts     # Geração de link do Google Agenda e arquivo .ics
lib/sticker.tsx # Catálogo de stickers, gaveta e colagem
```

## 💾 Sobre os dados

- Os dados ficam **somente no navegador** de cada dispositivo (chave `planner:v1`).
- Limpar os dados do navegador apaga o planner. Use **Exportar JSON** para fazer backup.
- Para levar os dados a outro aparelho, exporte em um e importe no outro.

## ⚠️ Limitações conhecidas

- Tarefas, eventos e consultas podem ser excluídos, mas ainda não editados.
- Feriados automáticos são apenas os nacionais fixos; Carnaval, Páscoa e Corpus Christi devem ser adicionados como evento.
- O arrastar de stickers usa o recurso nativo do navegador e não funciona em telas de toque; nelas, use o clique com o botão 📌.
- Não há recorrência de tarefas.

## 🛣️ Ideias para o futuro

- Edição de tarefas e eventos, e tarefas recorrentes.
- Painel de estatísticas (hábitos, sono, humor).
- PWA (instalar no celular) e sincronização opcional entre dispositivos.
- Exportação de páginas do caderno em PDF.

## 📄 Licença

Defina a licença do seu projeto (por exemplo, MIT).
