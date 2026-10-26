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
        class="cursor-pointer fixed bottom-5 right-5 z-50 rounded-full sm:bottom-4 sm:right-4
               bg-default/60 backdrop-blur-md backdrop-saturate-150
               text-default ring ring-default shadow-lg
               hover:bg-elevated/70 active:bg-elevated/80"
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
