<script setup lang="ts">
const colorMode = useColorMode()
const reduce = useReducedMotion()

function toggle(event: MouseEvent) {
  const next = colorMode.value === 'dark' ? 'light' : 'dark'

  if (!document.startViewTransition || reduce.value) {
    colorMode.preference = next
    return
  }

  const icon = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('[data-theme-icon]')
  if (icon) icon.style.viewTransitionName = 'theme-icon'

  const x = event.clientX
  const y = event.clientY
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  const transition = document.startViewTransition(async () => {
    colorMode.preference = next
    await nextTick()
  })

  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
    )

    document.documentElement.animate(
      [
        { transform: 'rotate(0deg) scale(1)', opacity: 1 },
        { transform: 'rotate(-90deg) scale(0.5)', opacity: 0 }
      ],
      { duration: 300, easing: 'ease-out', fill: 'forwards', pseudoElement: '::view-transition-old(theme-icon)' }
    )

    document.documentElement.animate(
      [
        { transform: 'rotate(90deg) scale(0.5)', opacity: 0 },
        { transform: 'rotate(0deg) scale(1)', opacity: 1 }
      ],
      { duration: 300, easing: 'ease-out', fill: 'forwards', pseudoElement: '::view-transition-new(theme-icon)' }
    )
  })

  transition.finished.finally(() => {
    if (icon) icon.style.viewTransitionName = ''
  })
}
</script>

<template>
  <UButton
    class="size-8 justify-center rounded-full p-0"
    color="neutral"
    variant="link"
    aria-label="Toggle color mode"
    @click="toggle"
  >
    <span
      data-theme-icon
      class="relative block size-4"
    >
      <UIcon
        name="i-lucide-sun"
        class="absolute inset-0 size-4 dark:hidden"
      />
      <UIcon
        name="i-lucide-moon"
        class="absolute inset-0 hidden size-4 dark:block"
      />
    </span>
  </UButton>
</template>
