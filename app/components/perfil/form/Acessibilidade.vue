<script setup lang="ts">
const a11y = useAccessibilityStore()

const fontLabels = ['Normal', 'Grande', 'Extra grande']

const highContrast = computed({
  get: () => a11y.highContrast,
  set: (val: boolean) => {
    if (val !== a11y.highContrast) a11y.toggleHighContrast()
  },
})
</script>

<template>
  <div class="w-full bg-[var(--c-bg-card)] rounded-[15px] border-2 border-[var(--c-border-subtle)] p-[20px] space-y-6">
    <div class="w-full flex justify-between items-center mb-8">
      <h1 class="text-[var(--c-text-heading)] text-[16px] font-semibold">
        Acessibilidade
      </h1>
      <LucideEye :color="'var(--c-text-primary)'" :size="16" :stroke-width="2" />
    </div>

    <div class="w-full space-y-3">
      <div class="w-full space-y-1">
        <h2 class="text-[var(--c-text-primary)] text-[14px] font-semibold">
          Tamanho da Fonte
        </h2>
        <p class="text-[12px] text-[var(--c-text-muted)]">
          {{ fontLabels[a11y.fontLevel] }}
        </p>
      </div>
      <div class="flex items-center gap-4">
        <button
          type="button"
          class="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--c-border-subtle)] bg-[var(--c-bg-page)] text-[var(--c-text-primary)] font-bold text-[13px] disabled:opacity-40"
          :disabled="a11y.fontLevel === 0"
          @click="a11y.decreaseFontLevel()"
        >
          A-
        </button>
        <div class="flex gap-1.5">
          <span
            v-for="i in 3"
            :key="i"
            class="w-2 h-2 rounded-full transition-colors"
            :class="a11y.fontLevel >= i - 1 ? 'bg-teal-600' : 'bg-[var(--c-border-subtle)]'"
          />
        </div>
        <button
          type="button"
          class="flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--c-border-subtle)] bg-[var(--c-bg-page)] text-[var(--c-text-primary)] font-bold text-[17px] disabled:opacity-40"
          :disabled="a11y.fontLevel === 2"
          @click="a11y.increaseFontLevel()"
        >
          A+
        </button>
      </div>
    </div>

    <hr class="border-[var(--c-border-default)]" />

    <SettingsToggle
      title="Alto Contraste"
      description="Aumentar contraste para melhor visibilidade"
      v-model="highContrast"
    />
  </div>
</template>
