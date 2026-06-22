# Codebase Concerns

**Analysis Date:** 2026-06-22

## Security Considerations

**API sem HTTPS e URL hardcoded:**

- Risk: Todo o tráfego (incluindo tokens JWT e dados de saúde) trafega em HTTP puro. Um attacker na mesma rede pode interceptar tokens e dados pessoais.
- Files: `nuxt.config.ts` linha 31 — `apiBase: 'http://186.208.11.106:5001/api'`
- Current mitigation: nenhuma
- Recommendations: Configurar HTTPS no backend + usar domínio + mover URL para variável de ambiente (`NUXT_PUBLIC_API_BASE`)

**Token JWT armazenado em cookie acessível por JavaScript:**

- Risk: Cookie `auth_token` não é `httpOnly`, tornando-o legível via `document.cookie`. Um XSS poderia roubar o token.
- Files: `app/composables/useApiFetch.ts`, `app/stores/auth.ts`, `app/pages/Login.vue`
- Current mitigation: nenhuma — `useCookie` do Nuxt não define `httpOnly` por padrão no cliente
- Recommendations: Configurar `httpOnly: true` no `useCookie` para cookies sensíveis, ou delegar o gerenciamento de token ao servidor

**Autenticação no cliente sem proteção server-side:**

- Risk: O middleware `auth.ts` só roda no cliente. Não há validação de token no servidor, então rotas protegidas podem ser acessadas diretamente se o JS falhar.
- Files: `app/middleware/auth.ts`
- Current mitigation: usuário é redirecionado pelo cliente; API rejeita chamadas sem token
- Recommendations: Para SSR futuro, mover lógica de auth para middleware do servidor

## Tech Debt

**`any` em todos os tipos de retorno dos services:**

- Issue: Todos os services usam `useApiFetch<any>()`, perdendo type safety em toda a camada de dados
- Files: `app/services/useConsultationService.ts`, `app/services/usePatientService.ts`, `app/services/useAddressService.ts`, `app/services/useRecoverService.ts`
- Why: Interfaces da API não foram definidas
- Impact: Erros de tipo só aparecem em runtime; refactors quebram silenciosamente
- Fix approach: Criar interfaces de resposta da API em `app/types/api.ts` e tipar todos os retornos

**Stores mal posicionados em `composables/`:**

- Issue: `useAlertStore`, `useLoginStore`, `usePatientStore` usam `defineStore` mas vivem em `app/composables/` — convenção inconsistente
- Files: `app/composables/useAlertStore.ts`, `app/composables/useLoginStore.ts`, `app/composables/usePatientStore.ts`
- Impact: Dificulta encontrar stores; `useLoginStore` e `usePatientStore` são services disfarçados de stores
- Fix approach: Mover os `defineStore` para `app/stores/`; renomear `useLoginStore`/`usePatientStore` para services em `app/services/`

**`useLoadingStore.loading` mutável diretamente:**

- Issue: Páginas fazem `useLoading.loading = true/false` diretamente, sem encapsulamento
- Files: `app/pages/home.vue`, `app/pages/consultas.vue`, `app/pages/Login.vue`, `app/pages/cadastro.vue`
- Impact: Qualquer componente pode quebrar o estado de loading; difícil rastrear quem está controlando
- Fix approach: Adicionar actions `start()` e `stop()` ao store de loading

## Known Bugs

**NavMenu duplicado em `/consultas`:**

- Symptoms: Em `/consultas`, o NavMenu aparece duas vezes — uma vez via `app.vue` (que injeta `<NavMenu>` para todas as rotas não-desabilitadas) e uma vez dentro do próprio `consultas.vue`
- Trigger: Navegar para `/consultas`
- Files: `app/pages/consultas.vue` linha 79, `app/app.vue` linha 19
- Workaround: nenhum no momento
- Root cause: `<NavMenu />` foi adicionado manualmente em `consultas.vue` sem remover o do `app.vue`
- Fix: Remover a linha `<NavMenu />` de `app/pages/consultas.vue`

**"Ver minhas consultas" sem ação na tela de confirmação:**

- Symptoms: Botão "Ver minhas consultas" em `/agendamento/confirmacao` não navega a lugar algum
- Files: `app/pages/agendamento/confirmacao.vue` linha 108
- Root cause: `<UButton>` sem `@click` ou `to` prop
- Fix: Adicionar `@click="navigateTo('/consultas')"` ao botão

**`clearTimer` comentado em `useTimerPage`:**

- Symptoms: Timer de recuperação de senha (5 min) não pode ser limpo após uso, podendo persistir estado inconsistente
- Files: `app/composables/userTimePage.ts` linhas 22-25
- Root cause: `clearTimer` foi comentado durante desenvolvimento, nunca restaurado
- Fix: Descomentar `clearTimer`, chamar em `/recuperar-senha-nova` após reset com sucesso

## Missing Critical Features

**Middleware de auth ausente no wizard de agendamento:**

- Problem: `app/pages/agendamento/consulta.vue` não tem `definePageMeta({ middleware: ['auth'] })`. Usuário não autenticado pode acessar `/agendamento/consulta` diretamente.
- Current workaround: API retorna 401, `useApiFetch` redireciona para login
- Blocks: proteção adequada da rota; UX degradada (página carrega antes do redirect)
- Fix: Adicionar `definePageMeta({ middleware: ['auth'] })` em `consulta.vue`

**Notificações sem implementação:**

- Problem: Aba "Notificações" no NavMenu não tem rota (`<NuxtLink>` sem `to`)
- Files: `app/components/NavMenu.vue` linhas 42-50
- Blocks: feature de notificações não existe ainda
- Implementation complexity: nova rota + store + integração com API ou push notifications

**"Exames", "Medicamentos", "Emergência" no Acesso Rápido sem rota:**

- Problem: Três dos quatro botões de acesso rápido em `/home` são `<NuxtLink>` sem `to`
- Files: `app/pages/home.vue` linhas 123-163
- Blocks: features futuras do produto

**PWA sem configuração:**

- Problem: `@vite-pwa/nuxt` instalado mas `pwa: {}` está vazio em nuxt.config.ts — sem manifest, sem ícones, sem service worker
- Files: `nuxt.config.ts` linha 21
- Impact: app não é instalável; sem cache offline
- Fix: Configurar `name`, `icons`, `manifest` no bloco `pwa`

## Test Coverage Gaps

**Cobertura total: 0%**

- What's not tested: toda a aplicação — stores, services, composables, validação de formulários, fluxo de autenticação, wizard de agendamento
- Risk: regressões passam despercebidas; refactors quebrando silenciosamente
- Priority: Alta
- Difficulty to test: médio — Nuxt 4 tem suporte oficial via `@nuxt/test-utils` + Vitest

---

_Concerns audit: 2026-06-22_
_Update as issues are fixed or new ones discovered_
