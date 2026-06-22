# Design: Sistema de Tokens de Cor

**Feature:** color-tokens  
**Status:** Designed  

---

## Decisões de Arquitetura

### 1. CSS Custom Properties no `:root` (não Tailwind theme)

**Escolha:** Definir tokens via CSS custom properties em `main.css`, referenciar com Tailwind arbitrary values `[var(--c-*)]`.

**Alternativas descartadas:**
- *Tailwind theme config com named colors:* exigiria mudar `bg-[#...]` para `bg-c-text-primary` — Tailwind v4 suporta, mas requer configuração e não funciona com arbitrary values existentes do `@nuxt/ui`
- *Refatorar para rem/em:* fora do escopo (seria reescrever o design inteiro)

**Por quê custom properties:**
- Funciona sem tocar em `tailwind.config` ou `nuxt.config`
- O seletor `[data-high-contrast="true"]` sobrescreve os tokens sem JS
- Tailwind v4 aceita `bg-[var(--c-bg-page)]` nativamente

### 2. Data attribute no `<main>` (não classe no `<html>`)

**Escolha:** Aplicar `data-high-contrast="true"` no `<main class="max-w-md mx-auto">` em `app.vue`.

**Por quê `<main>` e não `<html>` ou `<body>`:**
- O app é um PWA mobile que vive dentro do `max-w-md` — qualquer coisa fora do `<main>` não é visível ao usuário
- Evita conflito com tokens do `@nuxt/ui` que podem estar no `<html>`
- Isolamento limpo: o alto contraste afeta apenas o conteúdo do app

### 3. Remover `filter: contrast()` do store

**O que muda:** `accessibility.ts` remove o computed `fontZoom` que retornava `filter` — não, espera. O `fontZoom` retorna a escala de zoom. O `filter: contrast(1.5)` estava sendo aplicado via `mainStyle` em `app.vue`. Esse binding é removido; a lógica passa para os CSS tokens.

**`app.vue` antes:**
```js
const mainStyle = computed(() => ({
  zoom: a11y.fontZoom,
  filter: a11y.highContrast ? 'contrast(1.5)' : undefined,
}))
```

**`app.vue` depois:**
```js
const mainStyle = computed(() => ({
  zoom: a11y.fontZoom,
}))
```

E no template:
```html
<main :style="mainStyle" :data-high-contrast="a11y.highContrast || undefined">
```

> `|| undefined` garante que o atributo seja removido do DOM quando `false`, em vez de ter `data-high-contrast="false"` que o seletor CSS também poderia capturar.

### 4. Sintaxe Tailwind para tokens

| Tipo de classe | Antes | Depois |
|---|---|---|
| Background | `bg-[#EAFDF9]` | `bg-[var(--c-bg-page)]` |
| Text color | `text-[#042F2E]` | `text-[var(--c-text-primary)]` |
| Border color | `border-[#CCFBF1]` | `border-[var(--c-border-subtle)]` |
| Color prop (ícone) | `color="#042F2E"` | `:color="'var(--c-text-primary)'"` |

> Atenção: `color="#042F2E"` em componentes Lucide é uma prop Vue, não uma classe Tailwind. Deve virar `:color="'var(--c-text-primary)'"` (binding dinâmico com string).

### 5. Ícones Lucide com cor dinâmica

Os ícones Lucide recebem `color` como prop estática (string). Para que respondam ao tema, devemos usar binding dinâmico:

```html
<!-- antes -->
<LucideCalendar color="#134E4A" :size="16" />

<!-- depois -->
<LucideCalendar :color="'var(--c-text-heading)'" :size="16" />
```

---

## Estrutura do `main.css` após a refatoração

```css
@import 'tailwindcss';
@import '@nuxt/ui';

@theme static {
  /* ... existente ... */
}

:root {
  /* Existente */
  --ui-primary: var(--ui-color-primary-700);
  --ui-secondary: var(--color-customTeal-900);

  /* === DESIGN TOKENS === */

  /* Brand */
  --c-brand:          #0D9488;
  --c-brand-dark:     #115E59;
  --c-brand-darker:   #0D4F47;
  --c-brand-medium:   #0F766E;

  /* Text */
  --c-text-primary:    #042F2E;
  --c-text-heading:    #134E4A;
  --c-text-muted:      #3F3F46;
  --c-text-muted-soft: #3F3F46CC;
  --c-text-white:      #ffffff;

  /* Backgrounds */
  --c-bg-page:    #EAFDF9;
  --c-bg-card:    #FCFFFE;
  --c-bg-muted:   #F0F4F4;
  --c-bg-hover:   #f1f1f1;

  /* Borders / Surfaces */
  --c-border-card:    #5EEAD4;
  --c-border-default: #99F6E4;
  --c-border-subtle:  #CCFBF1;
  --c-surface-accent: #C8FFF6;

  /* Neutral (steps, loading) */
  --c-neutral-bg:    #F5F5F5;
  --c-neutral-light: #DBDBDB;
  --c-neutral-mid:   #B8B8B8;

  /* Danger (preservados no alto contraste) */
  --c-danger:      #EF4444;
  --c-danger-soft: #EF4444CC;
  --c-danger-dark: #B91C1C;
  --c-danger-bg:   #FEE2E2;

  /* Acentos home */
  --c-accent-exames:          #8165FFCC;
  --c-accent-exames-hover:    #7C3AED;
  --c-accent-meds:            #C98CDD;
  --c-accent-meds-hover:      #D946EF;
  --c-accent-emergency:       #D49090;

  /* Info / blue */
  --c-info-bg:       #D8E9FF;
  --c-info-text:     #1A4592;
  --c-info-text-alt: #20488F;
}

/* Alto contraste: preto e branco */
[data-high-contrast="true"] {
  --c-brand:          #000000;
  --c-brand-dark:     #000000;
  --c-brand-darker:   #000000;
  --c-brand-medium:   #222222;
  --c-text-primary:    #000000;
  --c-text-heading:    #000000;
  --c-text-muted:      #333333;
  --c-text-muted-soft: #333333CC;
  --c-bg-page:    #ffffff;
  --c-bg-card:    #ffffff;
  --c-bg-muted:   #e0e0e0;
  --c-bg-hover:   #eeeeee;
  --c-border-card:    #000000;
  --c-border-default: #555555;
  --c-border-subtle:  #888888;
  --c-surface-accent: #f5f5f5;
  --c-neutral-bg:    #f0f0f0;
  --c-neutral-light: #cccccc;
  --c-neutral-mid:   #888888;
  --c-danger-bg:   #f0f0f0;
  --c-accent-exames:          #333333CC;
  --c-accent-exames-hover:    #000000;
  --c-accent-meds:            #555555;
  --c-accent-meds-hover:      #000000;
  --c-accent-emergency:       #444444;
  --c-info-bg:       #eeeeee;
  --c-info-text:     #000000;
  --c-info-text-alt: #000000;
}
```

---

## Fluxo de dados

```
useAccessibilityStore
  highContrast: boolean ──► app.vue <main :data-high-contrast="...">
                                         │
                              CSS seletor [data-high-contrast="true"]
                                         │
                              Overrides dos --c-* tokens
                                         │
                              Todos os componentes filhos refletem P&B
```

---

## Riscos e mitigações

| Risco | Mitigação |
|-------|-----------|
| `color` prop de ícones Lucide não responde a CSS vars em SSR | App é CSR-only (SPA), sem problema |
| `@nuxt/ui` components internos usam seus próprios tokens | Não tocamos nesses — apenas nos elementos do app |
| Hex `#ffffff` e `#000000` aparecem no grep após refatoração | Aceito — são exceções semânticas (texto branco sobre botão, etc.) — documentar no critério de aceite |
| `filter: contrast()` removido pode ser notado | Era apenas um workaround — a nova solução é mais correta |
