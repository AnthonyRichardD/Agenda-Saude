# Project Structure

**Root:** `C:\Users\Talita\Documents\GitHub\Agenda-Saude`

## Directory Tree

```
Agenda-Saude/
├── .agents/                    # Lock files do skill system
├── .claude/skills/             # Skills locais (tlc-spec-driven)
├── .specs/                     # Documentação gerada por esta skill
├── .vscode/                    # Configurações do editor
├── app/                        # Código fonte da aplicação
│   ├── app.vue                 # Root da aplicação
│   ├── assets/
│   │   ├── css/main.css        # Tailwind + tokens customizados
│   │   └── icons/              # SVGs (logo.svg, email-icon.svg, shield-icon.svg)
│   ├── components/
│   │   ├── CustomCard.vue      # Card de consulta reutilizável
│   │   ├── CustomInput.vue     # Input customizado com máscara e senha toggle
│   │   ├── CustomToggle.vue    # Toggle genérico
│   │   ├── NavMenu.vue         # Barra de navegação inferior
│   │   ├── SettingsToggle.vue  # Toggle para configurações
│   │   ├── UI/
│   │   │   ├── agendamento/    # Componentes do wizard de agendamento
│   │   │   ├── Form/           # CheckBox.vue, Select.vue
│   │   │   ├── ConfirmDialog.vue
│   │   │   ├── DialogAlert.vue # Modal de alerta global
│   │   │   ├── HeaderBack.vue  # Header com botão voltar
│   │   │   └── Loading.vue     # Overlay de loading
│   │   ├── endereco/           # Card.vue, Form.vue
│   │   └── perfil/             # Photo.vue, form/Dados.vue, form/Notification.vue
│   ├── composables/
│   │   ├── useApiFetch.ts      # Wrapper HTTP com auth
│   │   ├── useAlertStore.ts    # Store de alertas (misposicionado)
│   │   ├── useLoginStore.ts    # Service de login (misposicionado)
│   │   ├── usePatientStore.ts  # Service de criação de paciente (misposicionado)
│   │   └── userTimePage.ts     # Timer para recuperação de senha
│   ├── middleware/
│   │   └── auth.ts             # Guard de autenticação
│   ├── pages/
│   │   ├── index.vue           # Splash screen (/)
│   │   ├── Login.vue           # Login (/login)
│   │   ├── cadastro.vue        # Cadastro de paciente (/cadastro)
│   │   ├── home.vue            # Dashboard (/home)
│   │   ├── consultas.vue       # Lista de consultas (/consultas)
│   │   ├── cancelar-consulta.vue
│   │   ├── recuperar-senha.vue
│   │   ├── recuperar-senha-code.vue
│   │   ├── recuperar-senha-nova.vue
│   │   ├── agendamento/
│   │   │   ├── consulta.vue    # Wizard de agendamento
│   │   │   └── confirmacao.vue # Tela de confirmação
│   │   └── perfil/
│   │       ├── index.vue       # Perfil do usuário
│   │       └── enderecos/
│   │           ├── index.vue
│   │           ├── novo.vue
│   │           └── editar.vue
│   ├── services/
│   │   ├── useAddressService.ts
│   │   ├── useConsultationService.ts
│   │   ├── usePatientService.ts
│   │   └── useRecoverService.ts
│   └── stores/
│       ├── address.ts
│       ├── auth.ts
│       ├── loading.ts
│       ├── nav.ts
│       └── scheduling.ts
├── public/                     # Assets estáticos (favicon, robots.txt)
├── shared/
│   └── utils/
│       └── formatCpf.ts        # Utilitário compartilhado
├── nuxt.config.ts              # Configuração central do Nuxt
├── package.json
├── tsconfig.json
└── eslint.config.mjs
```

## Module Organization

### Pages (Rotas)

**Purpose:** Definição de rotas via sistema de arquivos do Nuxt
**Location:** `app/pages/`
**Key files:** `index.vue` (splash), `Login.vue`, `home.vue`, `consultas.vue`

### Components

**Purpose:** Componentes Vue reutilizáveis, auto-importados com prefixo por subpasta
**Location:** `app/components/`
**Key files:** `CustomInput.vue` (input genérico), `NavMenu.vue`, `UI/DialogAlert.vue`, `UI/Loading.vue`

### State (Stores)

**Purpose:** Estado global via Pinia
**Location:** `app/stores/` + `app/composables/` (stores mal-posicionados)
**Key files:** `auth.ts`, `scheduling.ts`, `loading.ts`

### Services

**Purpose:** Clientes da API REST organizados por domínio
**Location:** `app/services/`
**Key files:** `useConsultationService.ts`, `useAddressService.ts`

## Where Things Live

**Autenticação:**
- Lógica: `app/stores/auth.ts`, `app/composables/useLoginStore.ts`
- Guard: `app/middleware/auth.ts`
- UI: `app/pages/Login.vue`, `app/pages/cadastro.vue`

**Agendamento:**
- Estado: `app/stores/scheduling.ts`
- API: `app/services/useConsultationService.ts`
- UI: `app/pages/agendamento/`, `app/components/UI/agendamento/`

**Perfil / Endereços:**
- API: `app/services/usePatientService.ts`, `app/services/useAddressService.ts`
- Estado: `app/stores/address.ts`
- UI: `app/pages/perfil/`, `app/components/perfil/`, `app/components/endereco/`

**Recuperação de Senha:**
- API: `app/services/useRecoverService.ts`
- Timer: `app/composables/userTimePage.ts`
- UI: `app/pages/recuperar-senha*.vue`

## Special Directories

**`shared/utils/`:**
**Purpose:** Utilitários puros sem dependência do Nuxt (usáveis em server e client)
**Examples:** `formatCpf.ts`

**`app/assets/icons/`:**
**Purpose:** SVGs auto-importados como componentes Vue com prefixo `icon`
**Examples:** `logo.svg` → `<IconLogo />`
