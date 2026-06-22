# Code Conventions

## Naming Conventions

**Files:**
- Pages: kebab-case (`recuperar-senha-code.vue`, `cancelar-consulta.vue`)
- Componentes: PascalCase (`CustomInput.vue`, `NavMenu.vue`, `CustomCard.vue`)
- Stores: camelCase sem sufixo (`auth.ts`, `scheduling.ts`, `loading.ts`)
- Services/Composables: camelCase com prefixo `use` (`useApiFetch.ts`, `useConsultationService.ts`)
- Inconsistência: alguns arquivos de página usam PascalCase (`Login.vue`) e outros kebab-case (`home.vue`)

**Components:**
- PascalCase nos nomes dos arquivos
- Auto-importados pelo Nuxt — prefixo pelo diretório: `UI/Loading.vue` → `<UILoading />`
- SVGs: prefixo `icon` → `IconLogo` (configurado em nuxt.config.ts)
- Lucide: prefixo `Lucide` → `<LucideArrowLeft />` (configurado pelo módulo)

**Stores/Composables:**
- Prefixo `use` em todos: `useAuthStore`, `useSchedulingStore`, `useConsultationService`
- Stores Pinia: sufixo `Store` quando em `composables/`, sem sufixo quando em `stores/`

**Variables:**
- camelCase: `formData`, `nextConsultations`, `currentTab`
- Interfaces: prefixo `I` + PascalCase: `IAuthUser`, `IAddress`, `ICreateAddress`

## Code Organization

**Import/Dependency Declaration:**
- Nuxt auto-imports: `defineStore`, `ref`, `reactive`, `computed`, `useCookie`, `navigateTo`, `useRouter` — não precisam de import explícito
- Imports explícitos necessários: libraries externas (`zod`, `moment`, `lucide-vue-next`), serviços, componentes com caminho relativo

**File Structure (SFC):**
```vue
<script setup lang="ts">
  // imports explícitos
  // definePageMeta (se houver middleware)
  // stores/composables
  // estado reativo
  // computed
  // funções/handlers
  // await (top-level)
</script>

<template>
  <!-- markup -->
</template>
```

## Form Validation

**Pattern:** Zod schema + `<UForm :schema="schema" :state="state" @submit="onSubmit">`
**State:** `reactive<Partial<Schema>>({})` inicializado com strings vazias
**Submit handler:** recebe `FormSubmitEvent<Schema>` com dados tipados
**Example:** `app/pages/Login.vue`, `app/pages/cadastro.vue`

## API Calls

**Pattern:** Service function → `useApiFetch` → desestrutura `{ data, error }` → verifica `error.value` → verifica `data.value?.is_error`
```ts
const { data, error } = await service.method()
if (error.value) { /* handle */ return }
if (data.value && !data.value.is_error) { /* success */ }
```

## Error Handling

**Pattern:** try/catch em handlers de form + verificação de `error.value` do useFetch
**Alerts:** `useAlertStore().showAlert(title, message, type)` para erros ao usuário
**Console:** `console.error` para erros internos
**Falta:** sem error boundary global; páginas individuais tratam erros localmente

## Type Safety

**Approach:** TypeScript com `lang="ts"` em todos os scripts
**Interfaces:** definidas inline nos arquivos que as usam (não há arquivo de tipos centralizado)
**Problema:** Services usam `any` em quase todos os retornos: `useApiFetch<any>(...)`

## Comments

**Style:** Comentários esparsos; ausentes na maioria do código
**Exceção:** `shared/utils/formatCpf.ts` tem comentários numerados explicando os passos
**Código comentado:** presente em `useTimerPage.ts` (clearTimer comentado)
