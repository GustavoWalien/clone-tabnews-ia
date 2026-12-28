# AGENTS.md

Este arquivo orienta agentes de IA (como o Claude Code) ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma reimplementação do [TabNews](https://www.tabnews.com.br), desenvolvida como exercício do curso.dev (curso de IA do TabNews).

O projeto está em estágio inicial: por enquanto há apenas uma página simples e a rota `/api/v1/status`, que consulta o banco de dados.

## Stack

- **Next.js 16.2.12** com App Router (diretório `app/`)
- **Node.js 26**, fixado em `engines` no `package.json` (lido pelo CI) e no `.nvmrc` (`nvm use`); altere os dois juntos
- **React 19.3.1**
- **JavaScript** (sem TypeScript)
- **PostgreSQL 19.0** para desenvolvimento local, via Docker Compose

## Estrutura

- `app/layout.js` — layout raiz (`lang="pt-BR"`, título "Curso de IA")
- `app/page.js` — página inicial, exibe um `<h1>` sobre o curso
- `app/api/v1/status/route.js` — `GET /api/v1/status`: data e hora atual, versão, máximo de conexões e conexões abertas do banco
- `infra/database.js` — função `query()` para consultar o PostgreSQL
- `tests/` — testes com Vitest; `global-setup.js` sobe o banco, faz o build, sobe o servidor de produção e o desliga no fim (o banco continua ligado)
- `compose.yaml` — banco de dados local
- `.env.development` — credenciais do banco local (nunca colocar segredos reais aqui)

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # verificar o código com ESLint
npm run format  # formatar o código com Prettier
npm run format:check  # verificar a formatação sem alterar arquivos
npm test        # subir o banco, fazer o build, subir o servidor e rodar os testes E2E
npm run db:up   # subir o banco local e esperar ficar pronto
npm run db:stop # parar o banco local
npm run db:down # remover o container do banco (os dados ficam no volume)
```

## Convenções

- **Toda rota precisa de um teste E2E**, que acessa o servidor e o banco de verdade, sem mocks. Ao criar ou alterar uma rota, crie ou atualize o teste na mesma mudança, em `tests/`, espelhando o caminho da rota e o método HTTP: `GET /api/v1/status` → `tests/api/v1/status/get.test.js`.
- O ESLint bloqueia mocks em `tests/` (`vi.mock`, `vi.fn`, `vi.spyOn` etc.), e o Vitest falha todo teste que não executa nenhum `expect` (`expect.requireAssertions`).
- Idioma do projeto: português do Brasil (conteúdo e mensagens de commit).
- **Siga o GitHub Flow.** Toda mudança nasce numa branch nova, criada a partir da `main` atualizada (`git switch main && git pull`), e entra na `main` por um pull request. Nunca faça commit direto na `main`.
- **Depois do merge, apague a branch local e a remota** (`git branch -d <branch>` e `git push origin --delete <branch>`), volte para a `main` e atualize.
