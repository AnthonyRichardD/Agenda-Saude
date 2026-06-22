<script setup lang="ts">
const useScheduling = useSchedulingStore()
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useConsultationService } from '~/services/useConsultationService'
import moment from 'moment'

const schema = z.object({
  slot: z.union([
    z.undefined().refine((val) => !!val, {
      message: 'Selecione um horário',
    }),
    z.object({
      slot_id: z.number(),
      start_time: z.string(),
      end_time: z.string(),
    }),
  ]),
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  slot: useScheduling.formData.slot || undefined,
})

const useLoading = useLoadingStore()

const consultationService = useConsultationService()
const alertStore = useAlertStore()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  useScheduling.formData.slot = event.data.slot

  useLoading.loading = true

  if (!useScheduling.formData.slot) {
    console.error('Slot is required to create a consultation')
    return
  }

  const payload = {
    professional_id: Number(useScheduling.formData.doctor),
    consultation_type_id: Number(useScheduling.formData.service),
    slot_id: Number(useScheduling.formData.slot.slot_id),
  }
  try {
    const { data, error } =
      await consultationService.createConsultation(payload)
    if (error.value) {
      alertStore.showAlert('Erro ao agendar consulta', error.value.data.message)
    }

    if (data.value && !data.value.is_error) {
      navigateTo('/agendamento/confirmacao')
    }
  } catch (error) {
    console.error('Erro ao buscar serviços:', error)
  } finally {
    useLoading.loading = false
  }
}

const getAvailableSlot = async (professionalId: string, date: string) => {
  const { data, error } =
    await consultationService.getAvailableSlotByProfessional(
      professionalId,
      date
    )

  if (error.value) {
    console.error('Erro ao buscar serviços:', error.value.message)
  }

  if (data.value) {
    useScheduling.slots = data.value
  }
}

await getAvailableSlot(
  useScheduling.formData.doctor,
  useScheduling.formData.date
)

const form = ref()
watch(
  () => state.slot,
  () => {
    if (form.value) {
      form.value.validate('slot')
    }
  }
)
</script>

<template>
  <div>
    <UForm
      ref="form"
      :schema="schema"
      :state="state"
      class="space-y-4"
      @submit="onSubmit"
    >
      <div
        class="w-full bg-[var(--c-bg-card)] rounded-[15px] border-2 border-[var(--c-border-subtle)] p-[20px] space-y-7"
      >
        <h1 class="text-[var(--c-text-primary)] text-[16px] font-semibold">
          Escolha o Horário
        </h1>

        <UFormField class="text-center" name="slot" v-slot="{ error }">
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="slot in useScheduling.slots"
              @click="state.slot = slot"
              :key="slot.slot_id"
              class="border-2 cursor-pointer border-[var(--c-border-default)] rounded-[10px] p-3 text-center text-[var(--c-text-heading)] text-[16px] font-medium"
              :class="{
                'bg-[var(--c-brand-medium)] text-white !border-[var(--c-brand-medium)]':
                  state.slot?.slot_id == slot.slot_id,
              }"
            >
              {{ moment(slot.start_time).format('HH:mm') }}
            </div>
          </div>
        </UFormField>
      </div>

      <div class="flex justify-end">
        <UButton
          type="submit"
          class="bg-[var(--c-brand-dark)] w-full text-[var(--c-bg-muted)] text-[16px] font-extrabold flex justify-center items-center h-[50px] rounded-[15px] hover:bg-[var(--c-brand-dark)]"
        >
          Confirmar Agendamento
        </UButton>
      </div>
    </UForm>
  </div>
</template>
