# Project State

**Última atualização:** 2026-06-22

---

## Features em andamento

| Feature | Status | Spec |
|---------|--------|------|
| color-tokens | Specified + Designed + Tasks ready | `.specs/features/color-tokens/` |
| mock-layer | Specified | `.specs/features/mock-layer/` |

---

## Decisões registradas

### 2026-06-22 — Acessibilidade: alto contraste P&B via CSS tokens
- **Decisão:** Usar CSS custom properties (design tokens) em vez de `filter: contrast()` para o modo alto contraste
- **Motivo:** `filter` não dá controle semântico por elemento; tokens permitem mapear cores exatas para P&B
- **Alternativa descartada:** Tailwind theme config (conflito com `@nuxt/ui`)
- **Ver:** `.specs/features/color-tokens/design.md`

### 2026-06-22 — Acessibilidade: alto contraste aplica `data-high-contrast` no `<main>` (não `<html>`)
- **Motivo:** App vive dentro de `max-w-md`; evita conflito com tokens do `@nuxt/ui`

### 2026-06-22 — Danger colors preservadas no modo P&B
- **Motivo:** Vermelho de erro/cancel tem significado semântico crítico num app de saúde

---

## Bugs conhecidos (do brownfield mapping)

1. NavMenu duplicado em `/consultas`
2. Botão "Ver minhas consultas" sem rota em `/agendamento/confirmacao`
3. `clearTimer` comentado em `useTimerPage`
4. Middleware de auth ausente em `/agendamento/consulta`
5. Zero testes no projeto

---

## Preferências do projeto

- Commits atômicos por task
- Sem comentários no código exceto WHY não-óbvio
