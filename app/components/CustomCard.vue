<script setup lang="ts">
import moment from 'moment'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const formattedDate = computed(() => {
  if (!props.data.slot?.start_time) return ''
  const date = new Date(props.data.slot?.start_time)

  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
})
</script>

<template>
  <div
    v-if="props.data"
    class="flex flex-col w-full rounded-[15px] items-center max-w-2xl bg-white border-2 border-[var(--c-border-card)] pl-8 pt-6 pr-2 pb-4"
  >
    <div class="flex w-full">
      <div class="flex w-full flex-col">
        <h1 class="relative text-[var(--c-text-primary)] w-full text-[16px] font-semibold">
          {{ data.consultation_type.name }}
          <div
            class="absolute top-0 right-0 px-3 py-0.5 rounded-full flex items-center justify-center bg-[var(--c-border-default)]/50"
          >
            <p class="text-[var(--c-text-muted)] text-[10px] font-medium text-center">
              Confirmada
            </p>
          </div>
        </h1>
        <p class="text-[var(--c-text-muted)] text-[14px] font-normal">
          {{ data.professional.name }}
        </p>
      </div>
    </div>
    <div class="flex w-full flex-col gap-1.5 mb-[10px] mt-2.5">
      <div class="flex items-center gap-1">
        <LucideCalendar class="mt-[-1px]" :color="'var(--c-text-heading)'" :size="16" />
        <p class="text-[var(--c-text-muted)] text-[14px] font-normal text-start">
          {{ formattedDate }}
        </p>
      </div>
      <div class="flex flex-row items-center gap-1">
        <LucideClock :color="'var(--c-text-heading)'" :size="16" />
        <p class="text-[var(--c-text-muted)] text-[14px] font-normal text-start">
          {{ moment(data.slot?.start_time).format('HH:mm') }}
        </p>
      </div>
    </div>

    <div class="flex flex-row justify-center gap-3 w-full pr-4">
      <button
        class="flex-1 h-[30px] text-[12px] border-2 border-[var(--c-border-default)] rounded-[8px] text-[var(--c-text-primary)] hover:bg-[var(--c-bg-hover)]/70 active:scale-95 transition-all duration-150 ease-in-out"
      >
        Ver Detalhes
      </button>
      <button
        class="flex-1 h-[30px] text-[12px] border-2 border-[var(--c-danger-soft)] rounded-[8px] text-[var(--c-danger-soft)] hover:bg-[var(--c-bg-hover)]/70 active:scale-95 transition-all duration-150 ease-in-out"
      >
        Cancelar
      </button>
    </div>
  </div>
</template>
