<script setup lang="ts">
const alertStore = useAlertStore()
const { title, message, type } = storeToRefs(alertStore)

const close = (): void => {
  alertStore.hideAlert()
}

onMounted(() => {
  setTimeout(() => {
    alertStore.hideAlert()
  }, 5000)
})

const getCloseButtonColor = (): string => {
  switch (type.value) {
    case 'error':
      return 'var(--c-danger)'
    default:
      return '#000000'
  }
}
</script>

<template>
  <Transition name="toast-slide">
    <div
      class="fixed top-0 left-0 w-full z-50 flex justify-center pointer-events-none"
    >
      <div class="max-w-md w-full p-4">
        <div
          @click.stop
          class="rounded-[10px] p-4 flex gap-3 items-start relative pointer-events-auto shadow-lg"
          :class="{
            'bg-[var(--c-danger-bg)]': type === 'error',
            'bg-white': type === 'success',
          }"
        >
          <LucideX
            :size="20"
            :color="getCloseButtonColor()"
            @click="close"
            class="absolute top-3 right-3 cursor-pointer"
          />
          <LucideAlertCircle
            v-if="type === 'error'"
            class="mt-[2px]"
            :color="'var(--c-danger-dark)'"
            :size="18"
          />
          <LucideCheckCircle
            v-if="type === 'success'"
            class="mt-[2px]"
            :color="'var(--c-brand)'"
            :size="18"
          />
          <div
            :class="{
              'text-[var(--c-danger-dark)]': type === 'error',
              'text-[var(--c-brand)]': type === 'success',
            }"
            class="flex flex-col items-start"
          >
            <h3 class="font-semibold text-[16px]">
              {{ title }}
            </h3>
            <p class="text-[12px]">
              {{ message }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: all 0.3s ease-out;
}

.toast-slide-enter-from,
.toast-slide-leave-to {
  opacity: 0;
  transform: translateY(-50px);
}
</style>
