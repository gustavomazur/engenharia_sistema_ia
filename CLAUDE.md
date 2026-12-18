# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Idioma

Responda sempre em português, e escreva em português tudo que for para o usuário (explicações, resumos, perguntas, documentação). Código, nomes de identificadores e mensagens de commit seguem as convenções descritas abaixo.

## Visão geral

Monorepo com pnpm workspace (`pnpm-workspace.yaml` → `apps/*`), com dois apps independentes, ainda próximos do scaffold inicial:

- `apps/web`: SPA em React 19 + Vite 8 (TypeScript 7, Oxlint).
- `apps/api`: API HTTP em NestJS 12 (TypeScript 6, Vitest, Oxlint type-aware, Prettier). Tem seu próprio `apps/api/CLAUDE.md` (→ `AGENTS.md`) com orientações específicas do Nest; leia-o antes de mexer na API.

Os apps ainda não compartilham código nem pacotes, e o web ainda não tem proxy nem cliente configurado para a API.

## Comandos

Rode a partir da raiz do repositório (os scripts usam `pnpm --filter`):

```bash
pnpm install
pnpm dev                 # web (vite) + api (nest --watch) em paralelo
pnpm web:dev | web:build | web:preview | web:lint
pnpm api:dev | api:build | api:start | api:lint
pnpm api:test            # testes unitários (*.spec.ts, ao lado do código)
pnpm api:test:e2e        # testes e2e (test/*.e2e-spec.ts, vitest.config.e2e.ts)
pnpm build               # build de todos os apps
pnpm lint                # lint de todos os apps
```

Rodar um teste específico (API, Vitest):

```bash
pnpm --filter api exec vitest run src/app.controller.spec.ts
pnpm --filter api exec vitest run -t "padrão do nome do teste"
pnpm --filter api test:cov
pnpm --filter api format   # prettier (singleQuote, trailingComma: all)
```

## Frontend (`apps/web`)

### Atomic Design

Os componentes seguem Atomic Design, organizados em `src/components/`:

- `atoms/`: elementos básicos e indivisíveis (Button, Input, Label, Icon). Não dependem de outros componentes do projeto.
- `molecules/`: combinações simples de átomos com uma única responsabilidade (campo de formulário = Label + Input + mensagem de erro).
- `organisms/`: seções compostas de moléculas e átomos (Header, formulário completo, lista com filtros).
- `templates/`: estrutura de layout da página, sem dados reais.
- `src/pages/`: templates preenchidos com dados reais; é aqui que ficam busca de dados e estado da página.

Um nível só importa componentes de níveis abaixo dele (um átomo nunca importa uma molécula). Cada componente fica em sua própria pasta, com o componente, o teste e um `index.ts` que o exporta.

### Tailwind CSS

A estilização é feita com Tailwind CSS v4, por classes utilitárias no JSX. Não crie arquivos `.css` por componente; o CSS global (`src/index.css`) fica restrito ao necessário: o import do Tailwind, o bloco `@theme` com os tokens e estilos base. O tema é configurado no próprio CSS via `@theme` (não há `tailwind.config`) e **estende** o tema padrão do Tailwind, sem substituí-lo.

#### Cores

- **Nunca use hexadecimal (ou rgb/hsl) direto nas classes** (`bg-[#171d1f]`, `text-[#81fe88]`). Toda cor vem de um token do `@theme`.
- O `@theme` tem duas camadas:
  - **Paleta**: as cores brutas do projeto, nomeadas pelos estilos de cor do Figma: `graphite` (Grafite), `gray-dark` (Cinza Escuro), `gray-medium` (Cinza médio), `offwhite`, `green-highlight` (Verde destaque), `green-petroleum` (Verde petróleo). Cores que não existem no Figma (ex.: `green-highlight-light` para hover e `red-light` para erros) ficam com um comentário dizendo isso.
  - **Tokens semânticos**: apontam para a paleta via `var()` e são os que os componentes usam: `page` (fundo da página), `surface` (card), `field` (fundo do input), `muted` (texto e bordas secundários), `primary` / `primary-hover` (ação principal), `on-primary` (texto sobre `primary`), `danger` (erros). `offwhite` é o texto padrão e pode ser usado diretamente.
- Nos componentes, prefira o token semântico (`bg-surface`, `text-on-primary`) ao nome da paleta. Se nenhum token semântico servir, crie um novo no `@theme` apontando para a paleta, em vez de usar a cor bruta.
- Cor nova vinda do design: primeiro entra na paleta (com o nome do estilo do Figma), depois ganha um token semântico se for usada em componentes.
- As cores dentro dos SVGs exportados do Figma (`public/`) são assets e não seguem essa regra.

#### Tamanhos de fonte

- **Use a escala de tamanhos do Tailwind** (`text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`...), **nunca valores arbitrários** (`text-[15px]`, `text-[0.9375rem]`).
- Quando o tamanho do design não existir na escala, use o token mais próximo. Em caso de empate, prefira o que preserva a hierarquia visual e não quebra o layout no mobile (por isso 15px → `text-sm` e 22px → `text-xl`).
- Mapeamento atual dos estilos de texto do Figma:

  | Estilo no Figma | Tamanho | Classe |
  | --- | --- | --- |
  | Subtitle Large Semibold (título, desktop) | 31px | `lg:text-3xl` |
  | Subtitle Semibold (título, mobile/tablet) | 26px | `text-2xl` |
  | Paragraph Large (subtítulo) | 22px | `text-xl` |
  | Paragraph / Paragraph Semibold (rótulos, botão, links) | 18px | `text-lg` |
  | Paragraph Small (campos, textos auxiliares) | 15px | `text-sm` |
  | Label (rótulos dos ícones sociais) | 12.5px | `text-xs` |

- O Figma usa altura de linha 1.5: combine o tamanho com `leading-normal` quando a altura da linha importar para o layout.
- Precisa de um tamanho fora da escala em vários lugares? Crie um token `--text-*` no `@theme` em vez de repetir o valor arbitrário.

### Testes de componentes

Todo componente precisa de um teste (`NomeDoComponente.test.tsx`, ao lado do componente) que cubra seu uso essencial: o que ele renderiza a partir das props e as interações principais (cliques, digitação, callbacks chamados). Teste pelo comportamento visível ao usuário (consultas por papel/texto), não por detalhes de implementação. Os testes usam Vitest + React Testing Library (`@testing-library/react`, `@testing-library/user-event`, ambiente `jsdom`), rodados com `pnpm web:test`.

### Performance

- **Imagens grandes** (fotos, banners): o original fica em `apps/web/assets-src/` (não é servido). Rode `pnpm --filter web optimize:images` (`scripts/optimize-images.mjs`, com sharp) para gerar as variantes AVIF/WebP em `public/`, e versione os arquivos gerados. No JSX, use `<picture>` com `srcSet`/`sizes`, como no banner do `AuthTemplate`. Ícones e ilustrações continuam como SVG.
- **Todo `<img>` tem `width` e `height`** com as dimensões intrínsecas do arquivo, mesmo que o CSS defina o tamanho (evita deslocamento de layout).
- **A imagem de LCP** (a maior visível ao abrir a página, como o banner) leva `fetchPriority="high"` e nunca `loading="lazy"`.
- **Fontes self-hosted** via `@fontsource` (só os pesos e subsets usados, importados em `src/main.tsx`). Não use CSS de fontes externas (Google Fonts), que bloqueia a renderização.
- **Metadados**: todo template de página renderiza `<title>` e `<meta name="description">` (o React 19 os move para o `<head>`). O `AuthTemplate` faz isso pelas props `title` e `metaDescription`.
- **Meça o Lighthouse sempre no build de produção** (`pnpm web:build && pnpm web:preview`), nunca no `web:dev`: no modo dev o JS não é minificado e o React fica em modo development, o que distorce a nota.

### Acessibilidade (WCAG 2.2 AA)

A meta é o nível AA do WCAG 2.2 (inclui o A). Há duas camadas de teste automatizado:

- **Componentes (Vitest + axe-core, `pnpm web:test`)**: todo teste de componente inclui um caso `não tem violações do WCAG AA`, com `expect(await checkA11y(container)).toHaveNoViolations()` (`src/test/axe.ts`), cobrindo também os estados relevantes (erro, marcado, variantes). O jsdom não calcula layout nem cores, então contraste e tamanho de alvo ficam para a camada seguinte.
- **Páginas no navegador (Playwright + @axe-core/playwright, `pnpm web:test:a11y`)**: `apps/web/e2e/a11y.spec.ts` roda o app real em 320px, 768px e 1280px e verifica axe completo (contraste, tamanho de alvo...), título da página, reflow, foco visível e alcançável por Tab, anúncio de erros de formulário e espaçamento de texto. Toda página nova entra na lista `pages` desse arquivo. Relatório: `pnpm --filter web test:a11y:report`.

As tags do WCAG usadas pelas duas camadas ficam em `src/test/wcag.ts`. Os testes automatizados não substituem a revisão manual (ordem de foco lógica, qualidade dos textos alternativos, leitor de tela).

## Backend (`apps/api`)

### Princípios REST

A API deve ser aderente a REST:

- **Recursos como substantivos no plural**, em kebab-case, sem verbos na URL: `GET /users`, `GET /users/:id`, `GET /users/:id/orders`. Nada de `/getUsers` ou `/users/create`.
- **Métodos HTTP com sua semântica**:
  - `GET` lê, sem efeitos colaterais (seguro e idempotente).
  - `POST` cria um recurso na coleção.
  - `PUT` substitui o recurso inteiro (idempotente).
  - `PATCH` faz atualização parcial.
  - `DELETE` remove (idempotente).
- **Status codes corretos**:
  - `200` para leitura e atualização com corpo.
  - `201 Created` com header `Location` apontando para o novo recurso.
  - `204 No Content` para remoção ou atualização sem corpo.
  - `400` para requisição malformada ou validação falha, `401` sem autenticação, `403` sem permissão.
  - `404` para recurso inexistente, `409` para conflito de estado (ex.: duplicidade), `422` quando a regra de negócio rejeita dados válidos.
  - `500` só para erros inesperados.
  - Nunca retorne `200` com um erro no corpo.
- **Stateless**: cada requisição carrega tudo que precisa (ex.: token de autenticação); nada de estado de sessão no servidor.
- **Representação JSON** consistente, em camelCase. Erros sempre no mesmo formato (o padrão do Nest via exceptions HTTP: `statusCode`, `message`, `error`). Lance as exceptions do Nest (`NotFoundException`, `ConflictException`…) em vez de montar respostas de erro à mão.
- **Filtros, ordenação e paginação via query string** na coleção (`GET /users?status=active&sort=-createdAt&page=2&limit=20`), retornando metadados de paginação.
- **Validação na borda**: valide body, params e query com schemas (ver `AGENTS.md`) antes de chegar ao service.
- Ações que não se encaixam em CRUD são modeladas como sub-recurso ou mudança de estado (`POST /orders/:id/cancellation` ou `PATCH /orders/:id` com `{ "status": "cancelled" }`), não como verbo na URL.

### Outros pontos

- O app é ESM (`"type": "module"`): imports relativos terminam em `.js` (resolução `nodenext`), use `import.meta.dirname` no lugar de `__dirname`, e mocks são `vi.fn()` (globals do Vitest habilitados).
- Entrada: `src/main.ts` escuta em `PORT` (padrão 3000). `src/app.module.ts` é o módulo raiz e configura a telemetria do `@nestjs/observe`, que fica inativa até `OBSERVE_APP_KEY`/`OBSERVE_APP_SECRET` estarem em `apps/api/.env`.
- O lint trata promises não aguardadas como erro (`typescript/no-floating-promises`).

## Git: Conventional Commits

Os dois projetos usam [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/):

```
<tipo>(<escopo>): <descrição curta no imperativo>

[corpo opcional]

[rodapé opcional, ex.: BREAKING CHANGE: ...]
```

- Tipos: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`, `build`, `ci`, `perf`, `revert`.
- Escopo: `web` ou `api` conforme o app afetado; `root` ou sem escopo para mudanças na raiz do workspace. Ex.: `feat(api): add pagination to GET /users`, `test(web): cover Button click handler`.
- Mudanças incompatíveis usam `!` após o tipo/escopo (`feat(api)!: ...`) e/ou o rodapé `BREAKING CHANGE:`.
- Um commit por mudança lógica; não misture alterações de `web` e `api` sem relação entre si no mesmo commit.

## Geral

- As pastas `dist/` são saída de build (ignoradas pelo git); não as edite.
