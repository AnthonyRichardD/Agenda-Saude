<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useConsultationService } from '~/services/useConsultationService'

const schema = z.object({
  medic: z.string().min(1, 'Escolha um médico'),
})

type Schema = z.output<typeof schema>

const useScheduling = useSchedulingStore()
const state = reactive<Partial<Schema>>({
  medic: useScheduling.formData.doctor || '',
})

async function onSubmit(event: FormSubmitEvent<Schema>) {
  useScheduling.formData.doctor = event.data.medic
  useScheduling.nextStep()
}

const consultationService = useConsultationService()
const getProfessionals = async () => {
  const { data, error } = await consultationService.getProfessionalsByService(
    useScheduling.formData.service
  )

  if (error.value) {
    console.error('Erro ao buscar serviços:', error.value.message)
  }

  if (data.value) {
    useScheduling.doctors = data.value.map((professional: any) => ({
      label: professional.name,
      value: String(professional.id),
      description: 'Disponível para consultas',
    }))
  }
}

getProfessionals()
</script>

<template>
  <div>
    <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
      <div
        class="w-full bg-[var(--c-bg-card)] rounded-[15px] border-2 border-[var(--c-border-subtle)] p-[20px] space-y-7"
      >
        <h1 class="text-[var(--c-text-primary)] text-[16px] font-semibold">
          Escolha o Médico
        </h1>

        <UFormField name="medic" v-slot="{ error }">
          <UIAgendamentoMedicSelect
            v-model="state.medic"
            :options="useScheduling.doctors"
            :error="!!error"
          />
        </UFormField>
      </div>

      <div class="flex justify-end">
        <UButton
          type="submit"
          class="bg-[var(--c-brand-dark)] w-full text-[var(--c-bg-muted)] text-[16px] font-extrabold flex justify-center items-center h-[50px] rounded-[15px] hover:bg-[var(--c-brand-dark)]"
        >
          Continuar
        </UButton>
      </div>
    </UForm>
  </div>
</template>
