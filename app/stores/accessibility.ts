export const useAccessibilityStore = defineStore('accessibility', () => {
  const fontLevel = ref(0) // 0 = normal, 1 = large, 2 = extra-large
  const highContrast = ref(false)

  const fontZoom = computed(() => {
    if (fontLevel.value === 1) return 1.15
    if (fontLevel.value === 2) return 1.3
    return 1
  })

  function increaseFontLevel() {
    if (fontLevel.value < 2) fontLevel.value++
  }

  function decreaseFontLevel() {
    if (fontLevel.value > 0) fontLevel.value--
  }

  function toggleHighContrast() {
    highContrast.value = !highContrast.value
  }

  if (import.meta.client) {
    const saved = localStorage.getItem('a11y')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        fontLevel.value = parsed.fontLevel ?? 0
        highContrast.value = parsed.highContrast ?? false
      }
      catch {}
    }
  }

  watch([fontLevel, highContrast], () => {
    if (import.meta.client) {
      localStorage.setItem('a11y', JSON.stringify({
        fontLevel: fontLevel.value,
        highContrast: highContrast.value,
      }))
    }
  })

  return { fontLevel, highContrast, fontZoom, increaseFontLevel, decreaseFontLevel, toggleHighContrast }
})
