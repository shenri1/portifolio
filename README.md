# shmc-porti

Portfólio pessoal de Silas Cerqueira, construído com [Astro](https://astro.build) e Tailwind CSS. O visual é inspirado em [tonybtw.com](https://tonybtw.com/), com a paleta do meu perfil no GitHub.

## Stack

- **[Astro](https://astro.build)**: geração estática das páginas
- **[Tailwind CSS v4](https://tailwindcss.com)**: estilização
- **[MDX](https://mdxjs.com)** + Content Collections: conteúdo dos projetos
- **TypeScript**: só dois scripts no navegador, o botão de tema e a posição de rolagem na modeline

## Pré-requisitos

- [Bun](https://bun.sh) instalado

## Como rodar

```sh
bun install
```

Este projeto usa o servidor de dev do Astro em modo background:

```sh
bun run astro dev --background   # inicia em http://localhost:4321
bun run astro dev status         # verifica se está rodando
bun run astro dev logs           # acompanha os logs
bun run astro dev stop           # encerra o servidor
```

Outros comandos:

| Comando | Ação |
| :-- | :-- |
| `bun run build` | Gera o build de produção em `./dist/` |
| `bun run preview` | Faz preview do build de produção localmente |
| `bun run astro check` | Roda a checagem de tipos do Astro |

## Estrutura do projeto

```text
src/
├── assets/              # banner e pixel art
├── components/
│   ├── Header.astro      # banner e navegação
│   ├── Fetch.astro       # bloco estilo neofetch
│   ├── ProjectCard.astro
│   ├── Timeline.astro    # trajetória, estilo git log
│   ├── ThemeToggle.astro
│   └── Modeline.astro    # barra do Vim no rodapé
├── content/projects/     # projetos, em MDX
├── layouts/Layout.astro
├── pages/
│   ├── index.astro
│   └── projetos/[id].astro
└── styles/global.css     # paleta e estilos base
```

## Adicionando um projeto

Crie um novo arquivo `.mdx` em `src/content/projects/`, seguindo o schema definido em [`src/content.config.ts`](src/content.config.ts):

```yaml
---
title: "Nome do projeto"
description: "Resumo curto do que o projeto resolve."
date: 2024-01-15
tags: ["Java", "Spring Boot"]
order: 8
command: "docker compose up"
repo: "https://github.com/shenri1/nome-do-projeto"
---

Conteúdo em Markdown/MDX aqui.
```

O card aparece automaticamente na seção de projetos da home, na posição definida por `order`. O primeiro ocupa a linha inteira, e `command` é o comando mostrado no topo do card.

## Tema

O site segue o tema do sistema. O botão no cabeçalho grava a escolha em `localStorage` e a aplica na tag `<meta name="color-scheme">`; as cores usam `light-dark()`, em [`src/styles/global.css`](src/styles/global.css).
