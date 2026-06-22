# Testing Infrastructure

## Test Frameworks

**Unit/Integration:** nenhum instalado
**E2E:** nenhum instalado
**Coverage:** nenhum

## Test Organization

**Location:** não existe diretório de testes
**Naming:** sem padrão definido
**Structure:** não aplicável

## Testing Patterns

Nenhum padrão de teste existe no projeto. O codebase não contém arquivos de teste de qualquer tipo.

## Test Execution

**Commands:**
```json
// Não há scripts de teste no package.json
"scripts": {
  "build": "nuxt build",
  "dev": "nuxt dev",
  "generate": "nuxt generate",
  "preview": "nuxt preview",
  "postinstall": "nuxt prepare"
}
```

## Coverage Targets

**Current:** 0%
**Goals:** não documentado
**Enforcement:** não automatizado

## Test Coverage Matrix

| Code Layer | Required Test Type | Location Pattern | Run Command |
|---|---|---|---|
| Services (`app/services/`) | unit | `app/services/*.spec.ts` | não definido |
| Stores (`app/stores/`) | unit | `app/stores/*.spec.ts` | não definido |
| Composables (`app/composables/`) | unit | `app/composables/*.spec.ts` | não definido |
| Pages (`app/pages/`) | e2e | — | não definido |
| Wizard de agendamento | integration | — | não definido |
| Middleware auth | unit | — | não definido |
| `shared/utils/` | unit | `shared/utils/*.spec.ts` | não definido |

> Nenhuma camada possui testes atualmente. Ver CONCERNS.md — ausência total de testes é risco de alta prioridade.

## Parallelism Assessment

Não aplicável — sem testes implementados.

## Gate Check Commands

Não existem gate checks definidos. Antes de implementar qualquer feature, é necessário configurar um framework de testes (Vitest recomendado para Nuxt 4).

```bash
# Instalação sugerida para gate checks futuros:
# npx nuxi module add vitest   (unit/integration)
# npx nuxi module add @nuxt/test-utils  (helpers Nuxt)
```
