<script setup lang="ts">
import {
  Pill,
  Plus,
  CalendarPlus,
  FileText,
  Phone,
  Syringe,
} from 'lucide-vue-next'
import { useConsultationService } from '~/services/useConsultationService'

definePageMeta({
  middleware: ['auth'],
})

const auth = useAuthStore()
const user = ref(auth.getUser())

const nextConsultations = ref([])

const consultationService = useConsultationService()
const useLoading = useLoadingStore()

const getConsultations = async () => {
  useLoading.loading = true
  try {
    const { data, error } =
      await consultationService.getNextConsultations('upcoming')

    if (error.value) {
      console.error('Erro ao buscar serviços:', error.value.message)
    }

    if (data.value && !data.value.is_error) {
      nextConsultations.value = data.value
    }
  } catch (error) {
    console.error('Erro ao buscar serviços:', error)
  } finally {
    useLoading.loading = false
  }
}

await getConsultations()
</script>

<template>
  <div
    class="flex flex-col w-full min-h-dvh bg-[var(--c-bg-page)] p-[20px] pb-[70px] py-8 gap-3"
  >
    <div class="flex flex-row items-center justify-between gap-3">
      <div class="flex flex-col">
        <h1 class="text-[var(--c-text-primary)] font-semibold text-[16px]">
          Olá, {{ user?.full_name?.split(' ')[0] }}
        </h1>
        <p class="text-[var(--c-brand-medium)] text-[14px] font-medium">
          Como está sua saúde hoje?
        </p>
      </div>
      <div class="w-[65px] h-[65px] border-2 border-[var(--c-border-default)] rounded-full bg-[var(--c-border-subtle)] flex items-center justify-center overflow-hidden">
        <LucideUser :size="36" :color="'var(--c-brand)'" />
      </div>
    </div>

    <div class="flex flex-row items-center justify-between mt-4">
      <h1 class="text-[var(--c-text-primary)] font-semibold text-[16px]">
        Proximas Consultas
      </h1>
      <button
        type="button"
        @click="navigateTo('/agendamento/consulta')"
        class="flex flex-row items-center justify-center gap-1 h-[28px] px-2 text-[12px] text-white bg-[var(--c-brand)] rounded-[8px] hover:bg-[var(--c-brand-medium)] active:bg-[var(--c-brand-dark)] active:scale-95 transition-all duration-150 ease-in-out"
      >
        <Plus :size="13" />
        Agendar
      </button>
    </div>

    <UCarousel
      v-if="nextConsultations.length > 0"
      :items="nextConsultations"
      :ui="{
        item: 'basis-full',
        container: 'rounded-lg',
      }"
      loop
      :autoplay="{ delay: 8000 }"
      wheel-gestures
      class="w-full"
    >
      <template #default="{ item }">
        <CustomCard :data="item" />
      </template>
    </UCarousel>

    <UCard v-else>
      <div class="text-center p-4">
        <p class="font-medium text-[var(--c-brand-medium)]">
          Você não possui nenhuma consulta agendada.
        </p>
      </div>
    </UCard>

    <h1 class="text-[var(--c-text-primary)] font-semibold text-[16px]">Acesso Rápido</h1>
    <UCard
      class="flex flex-col w-full h-fit rounded-[15px] items-center max-w-2xl"
    >
      <div class="flex flex-row justify-center gap-4 w-full">
        <NuxtLink
          to="/agendamento/consulta"
          class="group flex flex-col items-center justify-center gap-1 w-[80px]"
        >
          <div
            class="bg-[var(--c-border-subtle)] rounded-[10px] p-3 transition-all duration-150 group-hover:bg-[var(--c-border-default)] group-active:scale-95"
          >
            <CalendarPlus :size="22" />
          </div>
          <p class="text-[var(--c-text-muted)] text-[12px] font-normal text-center">
            Agendar
          </p>
        </NuxtLink>

        <NuxtLink
          class="group flex flex-col items-center justify-center gap-1 w-[80px]"
        >
          <div
            class="bg-[var(--c-accent-exames)] rounded-[10px] p-3 transition-all duration-150 group-hover:bg-[var(--c-accent-exames-hover)] group-active:scale-95"
          >
            <FileText :size="22" />
          </div>
          <p class="text-[var(--c-text-muted)] text-[12px] font-normal text-center">
            Exames
          </p>
        </NuxtLink>
      </div>

      <div class="flex flex-row justify-center gap-4 mt-2 w-full">
        <NuxtLink
          class="group flex flex-col items-center justify-center gap-1 w-[80px]"
        >
          <div
            class="bg-[var(--c-accent-meds)] rounded-[10px] p-3 transition-all duration-150 group-hover:bg-[var(--c-accent-meds-hover)] group-active:scale-95"
          >
            <Pill :size="22" />
          </div>
          <p class="text-[var(--c-text-muted)] text-[12px] font-normal text-center">
            Medicamentos
          </p>
        </NuxtLink>

        <NuxtLink
          class="group flex flex-col items-center justify-center gap-1 w-[80px]"
        >
          <div
            class="bg-[var(--c-accent-emergency)] rounded-[10px] p-3 transition-all duration-150 group-hover:bg-[var(--c-danger)] group-active:scale-95"
          >
            <Phone :size="22" />
          </div>
          <p class="text-[var(--c-text-muted)] text-[12px] font-normal text-center">
            Emergência
          </p>
        </NuxtLink>
      </div>
    </UCard>

    <h1 class="text-[var(--c-text-primary)] font-semibold text-[16px]">Lembretes de Saúde</h1>
    <UCard
      class="bg-[var(--c-surface-accent)] flex flex-col w-full h-fit rounded-[15px] max-w-2xl"
    >
      <div class="flex flex-row items-start gap-1">
        <Syringe :size="20" />
        <h1 class="text-[var(--c-text-primary)] text-[14px] font-semibold text-start">
          Campanha de Vacinação
        </h1>
      </div>
      <div class="flex items-start mt-2">
        <p class="text-[var(--c-brand-medium)] text-[14px] font-medium text-start">
          Não esqueça de tomar sua vacina anual <br />contra a gripe. <br />
          Disponivel em todas as UBS.
        </p>
      </div>
    </UCard>
  </div>
</template>
