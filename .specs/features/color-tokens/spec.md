# Spec: Sistema de Tokens de Cor + Modo Alto Contraste P&B

**ID:** color-tokens  
**Status:** Specified  
**Tipo:** Refatoração de infraestrutura de design + Feature de acessibilidade  
**Tamanho:** Large  

---

## Problema

Todas as cores do app estão hardcoded em classes Tailwind arbitrárias (`bg-[#EAFDF9]`, `text-[#042F2E]`, etc.) espalhadas por ~22 arquivos. Isso impede qualquer sistema de theming. A funcionalidade de alto contraste atual usa `filter: contrast(1.5)` — um hack de CSS que não dá controle semântico por elemento e afeta imagens.

---

## Objetivo

Extrair todas as cores para um sistema de CSS custom properties (design tokens) em `main.css`, substituir os hex hardcoded nos componentes por `var(--c-*)`, e definir um conjunto de overrides para o modo `[data-high-contrast="true"]` que resulta em um app preto e branco legível.

---

## Requisitos

### Tokens (infraestrutura)

| ID | Requisito |
|----|-----------|
| CT-01 | Todos os hex colors hardcoded em `.vue` devem ser substituídos por `var(--c-*)` |
| CT-02 | Os tokens devem ser definidos em `:root` em `app/assets/css/main.css` |
| CT-03 | Nenhum arquivo `.vue` deve conter hex `#xxxxxx` após a refatoração (exceto valores de white/black puros que já são tokens) |
| CT-04 | A semântica dos tokens deve refletir o papel da cor, não o valor (`--c-bg-page`, não `--c-teal-50`) |

### Alto Contraste P&B

| ID | Requisito |
|----|-----------|
| CT-05 | O seletor `[data-high-contrast="true"]` em `main.css` deve sobrescrever todos os tokens da paleta teal/brand para escala cinza/preto |
| CT-06 | Cores de status (danger/red) devem ser preservadas no modo alto contraste por razão semântica |
| CT-07 | Cores de acento da home (exames, medicamentos, emergência) devem virar tons de cinza no modo P&B |
| CT-08 | `app.vue` deve aplicar `data-high-contrast="true"` no `<main>` via binding reativo ao store |
| CT-09 | O store `accessibility.ts` deve remover o `filter: contrast()` e passar a controlar apenas via data attribute |
| CT-10 | A preferência deve persistir em `localStorage` com a chave `a11y` (já implementado) |

### Não-requisitos

- Não criar tema escuro (dark mode) — apenas P&B de alto contraste
- Não refatorar classes de tamanho, espaçamento ou layout
- Não tocar em cores de terceiros (`@nuxt/ui` internals)
- Não adicionar toggle de tema para rotas fora do perfil

---

## Paleta Original → Tokens

### Brand teal

| Hex | Token | Papel |
|-----|-------|-------|
| `#042F2E` | `--c-text-primary` | Texto principal |
| `#134E4A` | `--c-text-heading` | Títulos, labels |
| `#0F766E` | `--c-brand-medium` | Texto secundário de ação |
| `#0D9488` | `--c-brand` | Cor primária de ação (botões, ícones) |
| `#115E59` | `--c-brand-dark` | Hover de botões primários |
| `#0D4F47` | `--c-brand-darker` | Active/NavMenu ativo |

### Superfícies teal

| Hex | Token | Papel |
|-----|-------|-------|
| `#EAFDF9` | `--c-bg-page` | Fundo de página |
| `#FCFFFE` | `--c-bg-card` | Fundo de cards/formulários |
| `#F0F4F4` | `--c-bg-muted` | Fundo de botões muted |
| `#f1f1f1` | `--c-bg-hover` | Hover genérico |
| `#5EEAD4` | `--c-border-card` | Bordas de card (forte) |
| `#99F6E4` | `--c-border-default` | Bordas padrão, divisores |
| `#CCFBF1` | `--c-border-subtle` | Bordas sutis, surface de avatar |
| `#C8FFF6` | `--c-surface-accent` | Fundo do card de lembrete |

### Texto neutro

| Hex | Token | Papel |
|-----|-------|-------|
| `#3F3F46` | `--c-text-muted` | Texto de apoio |
| `#3F3F46CC` | `--c-text-muted-soft` | Texto de apoio com opacidade |
| `#ffffff` | `--c-text-white` | Texto sobre fundo escuro |

### Neutros de superfície

| Hex | Token | Papel |
|-----|-------|-------|
| `#F5F5F5` | `--c-neutral-bg` | Fundo loading |
| `#DBDBDB` | `--c-neutral-light` | Step indicator inativo |
| `#B8B8B8` | `--c-neutral-mid` | Step indicator border |

### Danger

| Hex | Token | Papel |
|-----|-------|-------|
| `#EF4444` | `--c-danger` | Cor de erro/cancel |
| `#EF4444CC` | `--c-danger-soft` | Danger com opacidade |
| `#B91C1C` | `--c-danger-dark` | Danger escuro, hover |
| `#FEE2E2` | `--c-danger-bg` | Fundo de alerta de erro |

### Acentos (home — acesso rápido)

| Hex | Token | Papel |
|-----|-------|-------|
| `#8165FFCC` | `--c-accent-exames` | Ícone de exames |
| `#7C3AED` | `--c-accent-exames-hover` | Hover exames |
| `#C98CDD` | `--c-accent-meds` | Ícone medicamentos |
| `#D946EF` | `--c-accent-meds-hover` | Hover medicamentos |
| `#D49090` | `--c-accent-emergency` | Ícone emergência |

### Info/blue (step 3 + recuperação de senha)

| Hex | Token | Papel |
|-----|-------|-------|
| `#D8E9FF` | `--c-info-bg` | Fundo de card info |
| `#1A4592` | `--c-info-text` | Texto de info |
| `#20488F` | `--c-info-text-alt` | Variante do texto info |

---

## Mapeamento Alto Contraste P&B

| Token | Normal | Alto Contraste |
|-------|--------|----------------|
| `--c-text-primary` | `#042F2E` | `#000000` |
| `--c-text-heading` | `#134E4A` | `#000000` |
| `--c-brand-medium` | `#0F766E` | `#222222` |
| `--c-brand` | `#0D9488` | `#000000` |
| `--c-brand-dark` | `#115E59` | `#000000` |
| `--c-brand-darker` | `#0D4F47` | `#000000` |
| `--c-bg-page` | `#EAFDF9` | `#ffffff` |
| `--c-bg-card` | `#FCFFFE` | `#ffffff` |
| `--c-bg-muted` | `#F0F4F4` | `#e0e0e0` |
| `--c-bg-hover` | `#f1f1f1` | `#eeeeee` |
| `--c-border-card` | `#5EEAD4` | `#000000` |
| `--c-border-default` | `#99F6E4` | `#555555` |
| `--c-border-subtle` | `#CCFBF1` | `#888888` |
| `--c-surface-accent` | `#C8FFF6` | `#f5f5f5` |
| `--c-text-muted` | `#3F3F46` | `#333333` |
| `--c-text-muted-soft` | `#3F3F46CC` | `#333333CC` |
| `--c-neutral-light` | `#DBDBDB` | `#cccccc` |
| `--c-neutral-mid` | `#B8B8B8` | `#888888` |
| `--c-neutral-bg` | `#F5F5F5` | `#f0f0f0` |
| `--c-danger` | `#EF4444` | **mantido** |
| `--c-danger-soft` | `#EF4444CC` | **mantido** |
| `--c-danger-dark` | `#B91C1C` | **mantido** |
| `--c-danger-bg` | `#FEE2E2` | `#f0f0f0` |
| `--c-accent-exames` | `#8165FFCC` | `#333333CC` |
| `--c-accent-exames-hover` | `#7C3AED` | `#000000` |
| `--c-accent-meds` | `#C98CDD` | `#555555` |
| `--c-accent-meds-hover` | `#D946EF` | `#000000` |
| `--c-accent-emergency` | `#D49090` | `#444444` |
| `--c-info-bg` | `#D8E9FF` | `#eeeeee` |
| `--c-info-text` | `#1A4592` | `#000000` |
| `--c-info-text-alt` | `#20488F` | `#000000` |

---

## Arquivos Afetados

**Infraestrutura (2):**
- `app/assets/css/main.css`
- `app/app.vue` + `app/stores/accessibility.ts`

**Componentes globais (5):**
- `app/components/CustomCard.vue`
- `app/components/NavMenu.vue`
- `app/components/SettingsToggle.vue`
- `app/components/CustomInput.vue`
- `app/components/CustomToggle.vue` *(sem hex, skip)*

**Componentes perfil (4):**
- `app/components/perfil/form/Dados.vue`
- `app/components/perfil/form/Notification.vue`
- `app/components/perfil/form/Acessibilidade.vue`
- `app/components/perfil/Photo.vue`

**Componentes UI (5):**
- `app/components/UI/HeaderBack.vue`
- `app/components/UI/Loading.vue`
- `app/components/UI/DialogAlert.vue`
- `app/components/UI/Form/Select.vue`
- `app/components/UI/Form/CheckBox.vue`

**Componentes agendamento (5):**
- `app/components/UI/agendamento/Steps.vue`
- `app/components/UI/agendamento/MedicSelect.vue`
- `app/components/UI/agendamento/form/stepOne.vue`
- `app/components/UI/agendamento/form/stepTwo.vue`
- `app/components/UI/agendamento/form/stepThree.vue`
- `app/components/UI/agendamento/form/StepFour.vue`

**Componentes endereço (2):**
- `app/components/endereco/Card.vue`
- `app/components/endereco/Form.vue`

**Páginas (13):**
- `app/pages/index.vue`
- `app/pages/Login.vue`
- `app/pages/cadastro.vue`
- `app/pages/home.vue`
- `app/pages/consultas.vue`
- `app/pages/cancelar-consulta.vue`
- `app/pages/agendamento/consulta.vue`
- `app/pages/agendamento/confirmacao.vue`
- `app/pages/recuperar-senha.vue`
- `app/pages/recuperar-senha-code.vue`
- `app/pages/recuperar-senha-nova.vue`
- `app/pages/perfil/index.vue`
- `app/pages/perfil/enderecos/index.vue`
- `app/pages/perfil/enderecos/novo.vue`
- `app/pages/perfil/enderecos/editar.vue`

---

## Critério de Aceite Global

- `grep -r '#[0-9A-Fa-f]\{6\}' app/ --include="*.vue"` retorna apenas cores de danger, white, black ou zero ocorrências
- Alternar alto contraste no perfil muda visivelmente fundo, bordas e textos da teal palette para P&B
- Sem regressão visual no modo normal
- Persistência: fechar e reabrir o app mantém a preferência
