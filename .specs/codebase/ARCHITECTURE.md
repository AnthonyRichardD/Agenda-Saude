# Architecture

**Pattern:** SPA mobile-first (max-width 448px), organizada por camadas dentro de `app/`

## High-Level Structure

```
Browser (SPA/PWA)
    └── Nuxt 4 (client-side rendering)
         ├── Pages (app/pages/) — rotas automáticas pelo sistema de arquivos
         ├── Components (app/components/) — UI reutilizável
         ├── Composables (app/composables/) — lógica compartilhada + stores de auth
         ├── Services (app/services/) — chamadas à API REST
         ├── Stores (app/stores/) — estado global via Pinia
         └── Middleware (app/middleware/) — guards de rota
              └── REST API Externa (http://186.208.11.106:5001/api)
```

## Identified Patterns

### Service Layer

**Location:** `app/services/`
**Purpose:** Encapsular chamadas HTTP à API REST
**Implementation:** Funções composable que retornam métodos usando `useApiFetch`
**Example:** `app/services/useConsultationService.ts`

### Pinia Stores (Composition API style)

**Location:** `app/stores/`
**Purpose:** Estado global reativo entre páginas
**Implementation:** `defineStore` com Composition API (`ref`, `reactive`, `computed`)
**Stores existentes:**
- `auth` — autenticação, token, dados do usuário
- `scheduling` — wizard de agendamento (step, formData, listas)
- `address` — endereço selecionado (stub mínimo)
- `loading` — estado de loading global
- `nav` — rotas onde o NavMenu fica oculto
- `alert` — modal de alerta global (título, mensagem, tipo)

### Composables como "Stores de Serviço"

**Location:** `app/composables/`
**Purpose:** Mistura de stores (useAlertStore, useLoginStore, usePatientStore) e utilitários (useApiFetch, useTimerPage)
**Inconsistência:** Alguns stores estão em `composables/` em vez de `stores/` — `useLoginStore`, `usePatientStore`, `useAlertStore` usam `defineStore` mas vivem em `composables/`

### Multi-Step Wizard (Agendamento)

**Location:** `app/pages/agendamento/consulta.vue` + `app/components/UI/agendamento/`
**Purpose:** Wizard de 4 passos para agendamento de consulta
**Implementation:** `useSchedulingStore` controla `step` (1-4); cada passo é um componente separado (`StepOne`–`StepFour`) renderizado condicionalmente com `v-if`
**Flow:** Serviço → Médico → Data → Horário → Confirmação (`/agendamento/confirmacao`)

### API Client (useApiFetch)

**Location:** `app/composables/useApiFetch.ts`
**Purpose:** Wrapper sobre `useFetch` do Nuxt com Bearer token e logout automático no 401
**Implementation:** Injeta `Authorization` header em toda requisição; redireciona para `/login` em respostas 401

## Data Flow

### Authentication Flow

```
/ (index) → /login → POST /auth/login
  → token salvo em cookie 'auth_token'
  → user salvo em cookie 'user'
  → redirect /home
```

### Scheduling Flow

```
/home → /agendamento/consulta
  Step 1: GET /consultationtype/list → seleciona serviço
  Step 2: GET /consultationtype/{id}/professionals → seleciona médico
  Step 3: GET /professionals/{id}/available-days → seleciona data
  Step 4: GET /professionals/{id}/available-slots?date=X → seleciona slot
  → POST /appointments/create
  → /agendamento/confirmacao
```

### Password Recovery Flow

```
/recuperar-senha → POST email/recover-patient (inicia timer 5min)
  → /recuperar-senha-code → POST email/verify-code
  → /recuperar-senha-nova → POST email/reset-patient
```

## Code Organization

**Approach:** Camadas horizontais dentro de `app/`, com subpastas por feature em `components/` e `pages/`

**Structure:**
```
app/
├── app.vue               # Root: UILoading, UIDialogAlert, NavMenu, NuxtPage
├── assets/css/           # Tailwind + custom tokens
├── assets/icons/         # SVGs auto-importados com prefixo 'icon'
├── components/
│   ├── (raiz)            # Componentes globais: CustomInput, CustomCard, NavMenu, SettingsToggle
│   ├── UI/               # Componentes de UI genéricos (Loading, Dialog, HeaderBack, Form)
│   ├── UI/agendamento/   # Componentes específicos do wizard
│   ├── perfil/           # Componentes do perfil
│   └── endereco/         # Componentes de endereço
├── composables/          # Lógica compartilhada + alguns stores mal-posicionados
├── middleware/           # auth.ts
├── pages/                # Rotas automáticas
├── services/             # Clientes da API REST
└── stores/               # Pinia stores
shared/
└── utils/                # Utilitários cross-layer (formatCpf.ts)
```

**Module boundaries:** Não há módulos explícitos — toda a aplicação é um único módulo Nuxt com auto-imports globais.
