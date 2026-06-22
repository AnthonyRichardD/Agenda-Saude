// ─── Mock state (plain arrays — mutated directly, re-read on each useAsyncData call) ──

const mockAddresses: Array<{
  id: number
  patient_id: number
  address_name: string
  zip_code: string
  street: string
  number: string
  city: string
  neighborhood: string
  state: string
  complement: string
  active: boolean
  registration_date: string
}> = [
  {
    id: 1,
    patient_id: 1,
    address_name: 'Casa',
    zip_code: '01310100',
    street: 'Av. Paulista',
    number: '1578',
    city: 'São Paulo',
    neighborhood: 'Bela Vista',
    state: 'SP',
    complement: 'Apto 42',
    active: true,
    registration_date: '2026-01-10T00:00:00',
  },
  {
    id: 2,
    patient_id: 1,
    address_name: 'Trabalho',
    zip_code: '04543907',
    street: 'Rua Funchal',
    number: '263',
    city: 'São Paulo',
    neighborhood: 'Vila Olímpia',
    state: 'SP',
    complement: '',
    active: false,
    registration_date: '2026-02-15T00:00:00',
  },
]
let nextAddressId = 3

const mockUser = {
  id: 1,
  full_name: 'Maria Silva Santos',
  email: 'maria@email.com',
  cpf: '12345678901',
  phone: '11999999999',
  birth_date: '1990-05-15',
  health_conditions: 'Hipertensão',
}

// ─── Static mock data ─────────────────────────────────────────────────────────

const MOCK_SERVICES = [
  { id: 1, name: 'Clínica Geral', duration_minutes: 30, active: true },
  { id: 2, name: 'Cardiologia', duration_minutes: 45, active: true },
  { id: 3, name: 'Dermatologia', duration_minutes: 30, active: true },
  { id: 4, name: 'Pediatria', duration_minutes: 30, active: true },
  { id: 5, name: 'Ortopedia', duration_minutes: 45, active: true },
]

const MOCK_PROFESSIONALS: Record<string, { id: number; name: string }[]> = {
  '1': [{ id: 1, name: 'Dr. João Oliveira' }, { id: 2, name: 'Dra. Ana Costa' }],
  '2': [{ id: 3, name: 'Dr. Rafael Cardoso' }, { id: 4, name: 'Dra. Camila Rocha' }],
  '3': [{ id: 5, name: 'Dr. Paulo Mendes' }, { id: 6, name: 'Dra. Beatriz Lima' }],
  '4': [{ id: 7, name: 'Dra. Fernanda Nunes' }],
  '5': [{ id: 8, name: 'Dr. Marcos Vieira' }],
}

const MOCK_AVAILABLE_DAYS: Record<string, string[]> = {
  '1': ['2026-07-14', '2026-07-15', '2026-07-17', '2026-07-21', '2026-07-22', '2026-07-28'],
  '2': ['2026-07-14', '2026-07-16', '2026-07-23', '2026-07-30'],
  '3': ['2026-07-15', '2026-07-18', '2026-07-22', '2026-07-25', '2026-07-29'],
  '4': ['2026-07-14', '2026-07-15', '2026-07-16', '2026-07-21', '2026-07-22'],
  '5': ['2026-07-15', '2026-07-17', '2026-07-22', '2026-07-24'],
  '6': ['2026-07-14', '2026-07-16', '2026-07-21', '2026-07-23', '2026-07-28'],
  '7': ['2026-07-15', '2026-07-18', '2026-07-22', '2026-07-25'],
  '8': ['2026-07-14', '2026-07-17', '2026-07-21', '2026-07-24', '2026-07-28'],
}
const DEFAULT_AVAILABLE_DAYS = ['2026-07-14', '2026-07-15', '2026-07-17', '2026-07-21', '2026-07-22']

const MOCK_UPCOMING_APPOINTMENTS = [
  {
    id: 1,
    consultation_type: { id: 1, name: 'Clínica Geral' },
    professional: { id: 1, name: 'Dr. João Oliveira' },
    slot: { slot_id: 1, start_time: '2026-07-15T09:00:00', end_time: '2026-07-15T09:30:00' },
    status: 'confirmed',
  },
  {
    id: 2,
    consultation_type: { id: 2, name: 'Cardiologia' },
    professional: { id: 3, name: 'Dr. Rafael Cardoso' },
    slot: { slot_id: 5, start_time: '2026-07-22T14:00:00', end_time: '2026-07-22T14:30:00' },
    status: 'confirmed',
  },
]

const MOCK_HISTORY_APPOINTMENTS = [
  {
    id: 10,
    consultation_type: { id: 1, name: 'Clínica Geral' },
    professional: { id: 2, name: 'Dra. Ana Costa' },
    slot: { slot_id: 20, start_time: '2026-05-10T10:00:00', end_time: '2026-05-10T10:30:00' },
    status: 'completed',
  },
  {
    id: 11,
    consultation_type: { id: 3, name: 'Dermatologia' },
    professional: { id: 5, name: 'Dr. Paulo Mendes' },
    slot: { slot_id: 21, start_time: '2026-04-03T15:30:00', end_time: '2026-04-03T16:00:00' },
    status: 'completed',
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateSlots(date: string, count = 6) {
  return Array.from({ length: count }, (_, i) => {
    const hour = 8 + i
    const pad = (n: number) => String(n).padStart(2, '0')
    return {
      slot_id: parseInt(date.replace(/-/g, '')) + i,
      start_time: `${date}T${pad(hour)}:00:00`,
      end_time: `${date}T${pad(hour)}:30:00`,
    }
  })
}

// ─── Mock resolver (pure function, no Vue reactivity) ─────────────────────────

async function resolveMock<T>(url: string, options: Record<string, unknown>): Promise<T> {
  await new Promise((r) => setTimeout(r, 250))

  const method = ((options.method as string) || 'GET').toUpperCase()
  const body = (options.body as Record<string, unknown>) || {}

  // Auth
  if (url === '/auth/login' && method === 'POST')
    return { is_error: false, data: { token: 'mock-jwt-token-2026', user: { ...mockUser } } } as T

  // Patient
  if (url === '/patient/create' && method === 'POST')
    return { is_error: false, message: 'Paciente criado com sucesso' } as T

  if (url === '/patient/me' && method === 'GET')
    return { ...mockUser } as T

  if (url === '/patient/me/edit' && method === 'PATCH') {
    Object.assign(mockUser, body)
    return { is_error: false } as T
  }

  // Consultation types
  if (url === '/consultationtype/list' && method === 'GET')
    return MOCK_SERVICES as T

  // Professionals by service
  const profMatch = url.match(/^\/consultationtype\/(\w+)\/professionals$/)
  if (profMatch && method === 'GET') {
    const id = profMatch[1]
    return (MOCK_PROFESSIONALS[id] ?? MOCK_PROFESSIONALS['1']) as T
  }

  // Available days by professional
  const daysMatch = url.match(/^\/professionals\/(\w+)\/available-days$/)
  if (daysMatch && method === 'GET') {
    const id = daysMatch[1]
    return (MOCK_AVAILABLE_DAYS[id] ?? DEFAULT_AVAILABLE_DAYS) as T
  }

  // Available slots by professional + date
  const slotsMatch = url.match(/^\/professionals\/\w+\/available-slots/)
  if (slotsMatch && method === 'GET') {
    const date = new URLSearchParams(url.split('?')[1] ?? '').get('date') ?? '2026-07-15'
    return generateSlots(date) as T
  }

  // Create appointment
  if (url === '/appointments/create' && method === 'POST')
    return { is_error: false, message: 'Consulta agendada com sucesso' } as T

  // Appointments
  if (url === '/appointments/upcoming' && method === 'GET')
    return MOCK_UPCOMING_APPOINTMENTS as T

  if (url === '/appointments/history' && method === 'GET')
    return MOCK_HISTORY_APPOINTMENTS as T

  // Address list
  if (url === '/address/list' && method === 'GET')
    return { is_error: false, data: [...mockAddresses] } as T

  // Create address
  if (url === '/address/create' && method === 'POST') {
    const newAddr = {
      id: nextAddressId++,
      patient_id: 1,
      active: false,
      registration_date: new Date().toISOString(),
      ...body,
    }
    mockAddresses.push(newAddr as (typeof mockAddresses)[0])
    return { is_error: false, data: newAddr } as T
  }

  // Update address
  const updateMatch = url.match(/^\/address\/update\/(\d+)$/)
  if (updateMatch && method === 'PATCH') {
    const id = parseInt(updateMatch[1])
    const idx = mockAddresses.findIndex((a) => a.id === id)
    if (idx !== -1) Object.assign(mockAddresses[idx], body)
    return { is_error: false } as T
  }

  // Delete address
  const deleteMatch = url.match(/^\/address\/delete\/(\d+)$/)
  if (deleteMatch && method === 'DELETE') {
    const id = parseInt(deleteMatch[1])
    const idx = mockAddresses.findIndex((a) => a.id === id)
    if (idx !== -1) mockAddresses.splice(idx, 1)
    return { is_error: false } as T
  }

  // Set primary address
  const primaryMatch = url.match(/^\/address\/set-primary\/(\d+)$/)
  if (primaryMatch && method === 'PATCH') {
    const id = parseInt(primaryMatch[1])
    mockAddresses.forEach((a) => { a.active = a.id === id })
    return { is_error: false } as T
  }

  // Password recovery
  if (url === 'email/recover-patient' && method === 'POST')
    return { is_error: false, message: 'Código enviado para o e-mail cadastrado' } as T

  if (url === 'email/verify-code' && method === 'POST')
    return { is_error: false, tempToken: 'mock-reset-token-xyz' } as T

  if (url === 'email/reset-patient' && method === 'POST')
    return { is_error: false, message: 'Senha redefinida com sucesso' } as T

  console.warn(`[MOCK] Unhandled: ${method} ${url}`)
  return null as T
}

// ─── Drop-in for useFetch/useAsyncData — works in any context (setup, watchers, handlers) ──

export function useApiFetch<T>(url: string, options: Record<string, unknown> = {}) {
  const data = shallowRef<T | null>(null)
  const error = shallowRef<Error | null>(null)
  const pending = ref(true)

  const promise = resolveMock<T>(url, options)
    .then(result => {
      data.value = result
    })
    .catch(err => {
      error.value = err instanceof Error ? err : new Error(String(err))
    })
    .finally(() => {
      pending.value = false
    })
    .then(() => ({ data, error, pending }))

  return Object.assign(promise, { data, error, pending })
}
