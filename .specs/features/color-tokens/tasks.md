# Tasks: Sistema de Tokens de Cor

**Feature:** color-tokens  
**Status:** Ready  
**Gerado em:** 2026-06-22  

---

## Grafo de dependências

```
T1 (tokens CSS) ──► T2 (app.vue + store)    [P]
                ──► T3 (componentes globais) [P]
                ──► T4 (componentes perfil)  [P]
                ──► T5 (componentes UI)      [P]
                ──► T6 (comps agendamento)   [P]
                ──► T7 (comps endereço)      [P]
                ──► T8 (páginas grupo 1)     [P]
                ──► T9 (páginas grupo 2)     [P]
                ──► T10 (páginas grupo 3)    [P]
```

`[P]` = pode rodar em paralelo após T1 concluído.

---

## T1 — Definir tokens CSS em main.css

**O quê:** Adicionar todos os custom properties em `:root` e o bloco `[data-high-contrast="true"]` em `app/assets/css/main.css`.

**Onde:** `app/assets/css/main.css`

**Depende de:** nada

**Done when:**
- `:root` contém todos os `--c-*` tokens listados no `design.md`
- `[data-high-contrast="true"]` contém todos os overrides P&B
- CSS existente (theme static, body font) está intacto

**Gate:** arquivo salvo sem erros de sintaxe CSS; tokens visíveis no DevTools em `:root`

---

## T2 — Atualizar app.vue e accessibility store

**O quê:**
1. Em `app/app.vue`: remover `filter` do `mainStyle`; adicionar `:data-high-contrast="a11y.highContrast || undefined"` no `<main>`
2. Em `app/stores/accessibility.ts`: remover qualquer referência a `filter` (não há, mas confirmar)

**Onde:** `app/app.vue`, `app/stores/accessibility.ts`

**Depende de:** T1

**Referência design.md:** seção "app.vue depois" e "Remover filter"

**Done when:**
- `mainStyle` não contém mais a chave `filter`
- `<main>` tem `:data-high-contrast="a11y.highContrast || undefined"`
- `:style` ainda mantém `zoom: a11y.fontZoom`

**Gate:** App carrega sem erro no console; alternar alto contraste no perfil adiciona/remove o atributo no DOM

---

## T3 — Tokens em componentes globais

**O quê:** Substituir hex hardcoded por `var(--c-*)` nos componentes raiz.

**Onde:**
- `app/components/CustomCard.vue`
- `app/components/NavMenu.vue`
- `app/components/SettingsToggle.vue`
- `app/components/CustomInput.vue`

**Depende de:** T1

**Mapeamento chave:**
- `color="#042F2E"` → `:color="'var(--c-text-primary)'"` (props de ícone)
- `bg-[#EAFDF9]` → `bg-[var(--c-bg-page)]`
- `border-[#99F6E4]` → `border-[var(--c-border-default)]`
- `text-[#042F2E]` → `text-[var(--c-text-primary)]`
- `text-[#3F3F46]` → `text-[var(--c-text-muted)]`
- `bg-[#99F6E480]` → `bg-[var(--c-border-default)]/50` ou `bg-[var(--c-border-default)]` (badge)
- `border-[#EF4444CC]` → `border-[var(--c-danger-soft)]`
- `text-[#EF4444CC]` → `text-[var(--c-danger-soft)]`
- NavMenu: `#115E59` → `var(--c-brand-dark)`, `#0F766E` → `var(--c-brand-medium)`, `#99f6e4` → `var(--c-border-default)`, `#5eead4` → `var(--c-border-card)`, `#0D4F47` → `var(--c-brand-darker)`, `#CCFBF1` → `var(--c-border-subtle)`

**Done when:** Nenhum hex `#[0-9A-Fa-f]{6}` nos 4 arquivos (exceto `#ffffff`/`#000000` se semanticamente necessários)

**Gate:** `grep -E '#[0-9A-Fa-f]{6,8}' app/components/Custom*.vue app/components/NavMenu.vue app/components/SettingsToggle.vue` retorna vazio ou apenas white/black

---

## T4 — Tokens em componentes de perfil

**O quê:** Substituir hex nos componentes do perfil.

**Onde:**
- `app/components/perfil/form/Dados.vue`
- `app/components/perfil/form/Notification.vue`
- `app/components/perfil/form/Acessibilidade.vue`
- `app/components/perfil/Photo.vue`

**Depende de:** T1

**Mapeamento chave:**
- `bg-[#FCFFFE]` → `bg-[var(--c-bg-card)]`
- `border-[#CCFBF1]` → `border-[var(--c-border-subtle)]`
- `text-[#134E4A]` → `text-[var(--c-text-heading)]`
- `border-[#99F6E4]` → `border-[var(--c-border-default)]`
- `color="#0D9488"` → `:color="'var(--c-brand)'"` (Photo.vue)
- `bg-[#CCFBF1]` → `bg-[var(--c-border-subtle)]` (Photo.vue avatar bg)

**Done when:** Nenhum hex nos 4 arquivos (exceto `#ffffff`)

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/components/perfil/` retorna vazio ou apenas white

---

## T5 — Tokens em componentes UI

**O quê:** Substituir hex nos componentes de UI genéricos.

**Onde:**
- `app/components/UI/HeaderBack.vue`
- `app/components/UI/Loading.vue`
- `app/components/UI/DialogAlert.vue`
- `app/components/UI/Form/Select.vue`
- `app/components/UI/Form/CheckBox.vue`

**Depende de:** T1

**Mapeamento chave:**
- `color="#0D9488"` → `:color="'var(--c-brand)'"` (HeaderBack)
- `color="#042F2E"` → `:color="'var(--c-text-primary)'"` (HeaderBack)
- `#0F766E` → `var(--c-brand-medium)` (Loading)
- `#F5F5F5` → `var(--c-neutral-bg)` (Loading)
- `#99F6E4` → `var(--c-border-default)` (Loading)
- DialogAlert: `#EF4444` → `var(--c-danger)`, `#B91C1C` → `var(--c-danger-dark)`, `#fee2e2` → `var(--c-danger-bg)`, `#0D9488` → `var(--c-brand)`, `#000000` → manter como está (overlay)
- Select: `#042F2E` → `var(--c-text-primary)`, `#99F6E4` → `var(--c-border-default)`
- CheckBox: `#0F766E` → `var(--c-brand-medium)`

**Done when:** Nenhum hex nos 5 arquivos (exceto `#000000` no overlay do DialogAlert)

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/components/UI/` retorna apenas `#000000` ou vazio

---

## T6 — Tokens em componentes de agendamento

**O quê:** Substituir hex nos componentes do wizard de agendamento.

**Onde:**
- `app/components/UI/agendamento/Steps.vue`
- `app/components/UI/agendamento/MedicSelect.vue`
- `app/components/UI/agendamento/form/stepOne.vue`
- `app/components/UI/agendamento/form/stepTwo.vue`
- `app/components/UI/agendamento/form/stepThree.vue`
- `app/components/UI/agendamento/form/StepFour.vue`

**Depende de:** T1

**Mapeamento chave:**
- `#FCFFFE` → `var(--c-bg-card)`, `#CCFBF1` → `var(--c-border-subtle)` (cards de step)
- `#042F2E` → `var(--c-text-primary)`, `#134E4A` → `var(--c-text-heading)`
- `#0F766E` → `var(--c-brand-medium)`, `#99F6E4` → `var(--c-border-default)`
- Steps.vue: `#DBDBDB` → `var(--c-neutral-light)`, `#B8B8B8` → `var(--c-neutral-mid)`
- stepThree: `#D8E9FF` → `var(--c-info-bg)`, `#1A4592` → `var(--c-info-text)`
- `#F0F4F4` → `var(--c-bg-muted)` (botão de seleção)

**Done when:** Nenhum hex nos 6 arquivos

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/components/UI/agendamento/` retorna vazio

---

## T7 — Tokens em componentes de endereço

**O quê:** Substituir hex nos componentes de endereço.

**Onde:**
- `app/components/endereco/Card.vue`
- `app/components/endereco/Form.vue`

**Depende de:** T1

**Mapeamento chave:**
- `#FCFFFE` → `var(--c-bg-card)`, `#CCFBF1` → `var(--c-border-subtle)`
- `#115E59` → `var(--c-brand-dark)`, `#042F2E` → `var(--c-text-primary)`
- `#99F6E4` → `var(--c-border-default)`, `#3F3F46` → `var(--c-text-muted)`
- `#B91C1C` → `var(--c-danger-dark)` (botão deletar)

**Done when:** Nenhum hex nos 2 arquivos

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/components/endereco/` retorna vazio

---

## T8 — Tokens em páginas grupo 1

**O quê:** Substituir hex nas páginas principais de entrada e home.

**Onde:**
- `app/pages/index.vue`
- `app/pages/Login.vue`
- `app/pages/cadastro.vue`
- `app/pages/home.vue`

**Depende de:** T1

**Mapeamento chave:**
- `bg-[#EAFDF9]` → `bg-[var(--c-bg-page)]` (todas as páginas)
- `border-[#CCFBF1]` → `border-[var(--c-border-subtle)]`
- `text-[#042F2E]` → `text-[var(--c-text-primary)]`
- `text-[#0F766E]` → `text-[var(--c-brand-medium)]`
- home.vue acentos: `bg-[#8165FFCC]` → `bg-[var(--c-accent-exames)]`, `bg-[#C98CDD]` → `bg-[var(--c-accent-meds)]`, `bg-[#D49090]` → `bg-[var(--c-accent-emergency)]`
- home.vue hovers: `hover:bg-[#7C3AED]` → `hover:bg-[var(--c-accent-exames-hover)]`, etc.
- home.vue surface: `bg-[#C8FFF6]` → `bg-[var(--c-surface-accent)]`
- Login/cadastro: `bg-[#134E4A]` → `bg-[var(--c-text-heading)]` (botão submit)
- `bg-[#115E59]` → `bg-[var(--c-brand-dark)]` (hover do botão)

**Done when:** Nenhum hex nos 4 arquivos (exceto `#ffffff` em botões de texto branco)

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/pages/index.vue app/pages/Login.vue app/pages/cadastro.vue app/pages/home.vue` retorna apenas `#ffffff` ou vazio

---

## T9 — Tokens em páginas grupo 2

**O quê:** Substituir hex nas páginas de consultas e agendamento.

**Onde:**
- `app/pages/consultas.vue`
- `app/pages/cancelar-consulta.vue`
- `app/pages/agendamento/consulta.vue`
- `app/pages/agendamento/confirmacao.vue`

**Depende de:** T1

**Mapeamento chave:**
- `bg-[#EAFDF9]` → `bg-[var(--c-bg-page)]`
- `text-[#0F766E]` → `text-[var(--c-brand-medium)]`
- cancelar: `bg-[#FEE2E2]` → `bg-[var(--c-danger-bg)]`, `text-[#B91C1C]` → `text-[var(--c-danger-dark)]`, `border-[#B91C1C]` → `border-[var(--c-danger-dark)]`
- cancelar: `bg-[#EF4444]` → `bg-[var(--c-danger)]`
- confirmacao: `bg-[#FCFFFE]` → `bg-[var(--c-bg-card)]`, `border-[#CCFBF1]` → `border-[var(--c-border-subtle)]`
- agendamento/consulta: `bg-[#0D9488]` → `bg-[var(--c-brand)]`

**Done when:** Nenhum hex nos 4 arquivos (exceto `#ffffff` e `#f1f1f1` se necessários)

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/pages/consultas.vue app/pages/cancelar-consulta.vue app/pages/agendamento/` retorna apenas white/hover ou vazio

---

## T10 — Tokens em páginas grupo 3

**O quê:** Substituir hex nas páginas de recuperação de senha, perfil e endereços.

**Onde:**
- `app/pages/recuperar-senha.vue`
- `app/pages/recuperar-senha-code.vue`
- `app/pages/recuperar-senha-nova.vue`
- `app/pages/perfil/index.vue`
- `app/pages/perfil/enderecos/index.vue`
- `app/pages/perfil/enderecos/novo.vue`
- `app/pages/perfil/enderecos/editar.vue`

**Depende de:** T1

**Mapeamento chave:**
- `bg-[#EAFDF9]` → `bg-[var(--c-bg-page)]` (todas)
- `text-[#042F2E]` → `text-[var(--c-text-primary)]`
- `text-[#3F3F46CC]` → `text-[var(--c-text-muted-soft)]`
- `border-[#CCFBF1]` → `border-[var(--c-border-subtle)]`
- recuperar-senha: `bg-[#134E4A]` → `bg-[var(--c-text-heading)]` (botões), `bg-[#115E59]` → `bg-[var(--c-brand-dark)]`
- recuperar-senha-nova: `bg-[#D8E9FF]` → `bg-[var(--c-info-bg)]`, `text-[#20488F]` → `text-[var(--c-info-text-alt)]`
- perfil/index: `bg-[#FCFFFE]` → `bg-[var(--c-bg-card)]`, `border-[#CCFBF1]` → `border-[var(--c-border-subtle)]`

**Done when:** Nenhum hex nos 7 arquivos (exceto `#ffffff`)

**Gate:** `grep -rE '#[0-9A-Fa-f]{6,8}' app/pages/recuperar-senha* app/pages/perfil/` retorna apenas white ou vazio

---

## Verificação final

Após todos os tasks concluídos, rodar:

```bash
grep -rE '#[0-9A-Fa-f]{6,8}' app/ --include="*.vue"
```

Resultado esperado: apenas ocorrências de `#ffffff`, `#000000`, `#F0F4F4` (bg-muted no hover de botão) ou vazio.
