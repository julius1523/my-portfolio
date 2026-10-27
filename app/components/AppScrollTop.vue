<script setup lang="ts">
const reduce = useReducedMotion()
const { y } = useWindowScroll({
  behavior: () => (reduce.value ? 'auto' : 'smooth')
})
const visible = ref(false)

watch(y, (now, prev) => {
  if (Math.abs(now - prev) > 5) visible.value = now < prev && now > 400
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
        class="pill fixed bottom-5 right-5 z-50 size-11 cursor-pointer justify-center rounded-full p-0 text-muted transition-colors hover:bg-default/80 hover:text-highlighted sm:bottom-4 sm:right-4"
        icon="i-lucide-arrow-up"
        variant="ghost"
        color="neutral"
        size="lg"
        aria-label="Scroll to top"
        @click="y = 0"
      />
    </Transition>
  </UTooltip>
</template>
