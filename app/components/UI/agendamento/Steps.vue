<script setup lang="ts">
const useSteps = useSchedulingStore()
const props = defineProps({
  maxSteps: {
    type: Number,
    default: 0,
  },
  stepsLabel: {
    type: Array,
    default: [],
  },
})
</script>

<template>
  <div class="w-full h-[70px] flex justify-between items-center mb-9">
    <div
      class="flex flex-col items-center justify-center"
      v-for="step in props.maxSteps"
      :key="step"
    >
      <div
        class="h-9 w-9 rounded-full flex items-center justify-center text-[16px] font-medium"
        :class="{
          'bg-[var(--c-neutral-light)] text-[var(--c-neutral-mid)]': step > useSteps.step,
          'bg-[var(--c-brand-medium)] text-white': step <= useSteps.step,
        }"
      >
        <span v-if="step >= useSteps.step">{{ step }}</span>
        <LucideCheck v-else class="text-white" :size="17" stroke-width="3" />
      </div>
      <p
        class="text-[var(--c-brand-medium)] text-[16px] font-medium"
        :class="{ 'text-[var(--c-neutral-mid)]': step > useSteps.step }"
      >
        {{ props.stepsLabel[step - 1] }}
      </p>
    </div>
  </div>
</template>
