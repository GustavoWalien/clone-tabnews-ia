# AGENTS.md

Este arquivo orienta agentes de IA (como o Claude Code) ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** é uma reimplementação do [TabNews](https://www.tabnews.com.br), desenvolvida como exercício do curso.dev (curso de IA do TabNews).

O projeto está em estágio inicial: por enquanto há apenas uma página simples, sem banco de dados ou API.

## Stack

- **Next.js 16.2.12** com App Router (diretório `app/`)
- **React 19.3.1**
- **JavaScript** (sem TypeScript)

## Estrutura

- `app/layout.js` — layout raiz (`lang="pt-BR"`, título "Curso de IA")
- `app/page.js` — página inicial, exibe um `<h1>` sobre o curso
- `tests/` — testes com Vitest; `global-setup.js` faz o build, sobe o servidor de produção e o desliga no fim

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # verificar o código com ESLint
npm run format  # formatar o código com Prettier
npm run format:check  # verificar a formatação sem alterar arquivos
npm test        # fazer o build, subir o servidor e testar as páginas com Vitest
```

## Convenções

- Idioma do projeto: português do Brasil (conteúdo e mensagens de commit).
