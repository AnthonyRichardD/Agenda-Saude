<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import { useConsultationService } from '~/services/useConsultationService'
interface IService {
  id: number
  name: string
  duration_minutes: number
  active: boolean
}

const schema = z.object({
  service: z.string().min(1, 'Serviço é obrigatório'),
})

type Schema = z.output<typeof schema>

const useScheduling = useSchedulingStore()
const state = reactive<Partial<Schema>>({
  service: useScheduling.formData.service || '',
})

async function onSubmit(event: FormSubmitEvent<Schema>) {
  useScheduling.formData.service = event.data.service

  useScheduling.nextStep()
}

const consultationService = useConsultationService()
const getList = async () => {
  const { data, error } = await consultationService.getConsultations()

  if (error.value) {
    console.error('Erro ao buscar serviços:', error.value.message)
  }

  if (data.value) {
    useScheduling.services = data.value.map((service: IService) => ({
      label: service.name,
      value: String(service.id),
    }))
  }
}

await getList()
</script>

<template>
  <div>
    <UForm :schema="schema" :state="state" class="space-y-4" @submit="onSubmit">
      <div
        class="w-full bg-[var(--c-bg-card)] rounded-[15px] border-2 border-[var(--c-border-subtle)] p-[20px] space-y-7"
      >
        <h1 class="text-[var(--c-text-primary)] text-[16px] font-semibold">
          Selecione o Serviço
        </h1>
        <UFormField label="Serviço" name="service" v-slot="{ error }">
          <UIFormSelect
            v-model="state.service"
            name="service"
            :error="!!error"
            :options="useScheduling.services"
            placeholder="Selecione um serviço"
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
