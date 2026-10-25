<script setup lang="ts">
const visible = ref(false)
const THRESHOLD = 400

function onScroll() {
  visible.value = window.scrollY > THRESHOLD
}
function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <UTooltip
    text="Scroll to top"
    arrow
  >
    <Transition name="scroll-top">
      <UButton
        v-show="visible"
        class="cursor-pointer fixed bottom-5 right-5 z-50 rounded-full shadow-xl sm:bottom-4 sm:right-4"
        icon="i-lucide-arrow-up"
        color="primary"
        variant="solid"
        size="lg"
        aria-label="Scroll to top"
        @click="scrollToTop"
      />
    </Transition>
  </UTooltip>
</template>
