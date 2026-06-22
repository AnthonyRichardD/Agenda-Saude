<script setup>
const alertStore = useAlertStore()
const { isOpen } = storeToRefs(alertStore)

const useNavMenu = useNavStore()
const { disabledRoutes } = storeToRefs(useNavMenu)
const router = useRouter()
const navIsActive = computed(() => {
  return !disabledRoutes.value.includes(router.currentRoute.value.path)
})

const a11y = useAccessibilityStore()
const mainStyle = computed(() => ({
  zoom: a11y.fontZoom,
}))
</script>

<template>
  <div>
    <main class="w-full max-w-md mx-auto bg-gray-100 h-full min-h-dvh relative" :style="mainStyle" :data-high-contrast="a11y.highContrast || undefined">
      <UILoading />
      <UIDialogAlert v-if="isOpen" />
      <UApp>
        <NuxtPage :class="{ 'pb-[70px]': navIsActive }" />

        <NavMenu v-if="navIsActive" />
      </UApp>
    </main>
  </div>
</template>
