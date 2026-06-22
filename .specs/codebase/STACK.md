# Tech Stack

**Analyzed:** 2026-06-22

## Core

- Framework: Nuxt 4.0.1
- Language: TypeScript (strict mode via tsconfig)
- Runtime: Node.js (SSR disabled — client-side SPA/PWA)
- Package manager: npm

## Frontend

- UI Framework: Vue 3.5.18 + @nuxt/ui 3.3.0 (Tailwind-based component library)
- Styling: Tailwind CSS v4 (via @nuxt/ui), custom CSS variables em `app/assets/css/main.css`
- State Management: Pinia 3.0.3 + @pinia/nuxt 0.11.2
- Form Handling: Zod 4.0.14 + UForm (@nuxt/ui) para validação declarativa
- Input Masking: Maska 3.2.0 (CPF, telefone, data)
- Date Formatting: Moment.js 2.30.1
- Icons: nuxt-lucide-icons 1.0.5 (Lucide) + nuxt-svgo 4.2.6 (SVGs locais)
- Fonts: Inter via @nuxt/fonts 0.11.4 (Google Fonts)

## PWA

- @vite-pwa/nuxt 1.0.4 (configuração ainda vazia em nuxt.config.ts)

## API

- Padrão: REST
- Cliente: `useApiFetch` customizado (wrapper sobre `useFetch` do Nuxt)
- Base URL: `http://186.208.11.106:5001/api` (IP hardcoded em nuxt.config.ts)

## Authentication

- JWT Bearer token armazenado em cookie (`auth_token`)
- Dados do usuário em cookie (`user`)
- Middleware de rota: `app/middleware/auth.ts`

## Testing

- Unit: nenhum
- Integration: nenhum
- E2E: nenhum

## Development Tools

- Linter: ESLint 9.32.0 + @nuxt/eslint 1.7.1
- Formatter: Prettier 3.6.2 + eslint-config-prettier 10.1.8
- Devtools: desabilitado (`devtools: { enabled: false }`)
