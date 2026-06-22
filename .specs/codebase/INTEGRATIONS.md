# External Integrations

## REST API Backend

**Service:** API própria (não identificada — IP externo)
**Purpose:** Backend principal da aplicação — autenticação, pacientes, consultas, endereços
**Implementation:** `app/composables/useApiFetch.ts` como cliente HTTP centralizado
**Configuration:** `nuxt.config.ts` → `runtimeConfig.public.apiBase`
**Authentication:** Bearer JWT token (`auth_token` cookie)
**Base URL:** `http://186.208.11.106:5001/api`

### Endpoints consumidos

**Auth:**
- `POST /auth/login` — login, retorna `{ data: { token, user }, is_error }`

**Paciente:**
- `POST /patient/create` — cadastro de novo paciente
- `GET /patient/me` — dados do paciente logado
- `PATCH /patient/me/edit` — atualização de dados

**Consultas / Agendamento:**
- `GET /consultationtype/list` — tipos de serviço disponíveis
- `GET /consultationtype/{id}/professionals` — profissionais por serviço
- `GET /professionals/{id}/available-days` — dias disponíveis
- `GET /professionals/{id}/available-slots?date={date}` — horários disponíveis
- `POST /appointments/create` — criar agendamento `{ professional_id, consultation_type_id, slot_id }`
- `GET /appointments/upcoming` — próximas consultas
- `GET /appointments/history` — histórico de consultas

**Endereço:**
- `GET /address/list` — listar endereços do paciente
- `POST /address/create` — criar endereço
- `PATCH /address/update/{id}` — atualizar endereço
- `DELETE /address/delete/{id}` — remover endereço
- `PATCH /address/set-primary/{id}` — definir endereço principal

**Recuperação de Senha:**
- `POST email/recover-patient` — solicitar código por email
- `POST email/verify-code` — validar código
- `POST email/reset-patient` — redefinir senha (requer Bearer token temporário)

## Google Fonts

**Service:** Google Fonts (via @nuxt/fonts)
**Purpose:** Carregar fonte Inter
**Configuration:** `nuxt.config.ts` → `fonts.families`
**Authentication:** não requer

## PWA (Progressive Web App)

**Service:** @vite-pwa/nuxt
**Purpose:** Transformar o app em PWA instalável
**Configuration:** `nuxt.config.ts` → `pwa: {}` (atualmente vazio — sem configuração real)
**Status:** módulo instalado mas não configurado — sem manifest, sem service worker customizado

## Webhooks

Nenhum webhook implementado.

## Background Jobs

Nenhum sistema de filas ou jobs em background.

## Observações de Risco

- A URL da API contém um IP público hardcoded (`186.208.11.106`) — sem domínio, sem HTTPS. Ver CONCERNS.md.
- Existe uma URL de localhost comentada no nuxt.config.ts, sugerindo que o IP é o ambiente de produção real, não temporário.
