<script setup lang="ts">
const { goTo } = useSectionNav()
const colorMode = useColorMode()
const open = ref(false)
const colorModeLabel = computed(() =>
  colorMode.value === 'dark' ? 'Light Mode' : 'Dark Mode'
)
const { y } = useWindowScroll()
const visible = ref(true)
const ready = ref(false)

onMounted(() => {
  requestAnimationFrame(() => {
    lastY = y.value
    ready.value = true
  })
})

let lastY = 0

watch(y, (now) => {
  if (!ready.value) return
  if (Math.abs(now - lastY) > 5) {
    visible.value = now < lastY || now <= 80
    lastY = now
  }
})

function select(id: string) {
  open.value = false
  goTo(id)
}
</script>

<template>
  <header class="pointer-events-none fixed inset-x-0 top-3 z-50 sm:top-4">
    <Transition name="fade">
      <div
        v-if="open"
        class="pointer-events-auto fixed inset-0 -z-10 bg-default/60 backdrop-blur-sm lg:hidden"
        @click="open = false"
      />
    </Transition>

    <Transition name="header-slide">
      <UContainer
        v-show="visible || open"
        class="relative flex items-center justify-between"
      >
        <UButton
          class="pill size-11 justify-center rounded-full p-0 transition-transform hover:scale-105 hover:bg-default/80"
          color="neutral"
          variant="ghost"
          aria-label="Back to top"
          @click="select('home')"
        >
          <UIcon
            name="i-custom-app-logo"
            class="size-8 text-primary"
          />
        </UButton>

        <div class="flex items-center gap-2">
          <nav
            class="pill flex items-center gap-0.5 lg:px-2"
            aria-label="Main"
          >
            <UButton
              v-for="s in sections"
              :key="s.id"
              :label="s.label"
              :data-nav="s.id"
              class="hidden rounded-full px-3.5 py-1.5 text-sm text-muted transition-colors hover:text-highlighted lg:inline-flex"
              color="neutral"
              variant="link"
              @click="select(s.id)"
            />

            <UButton
              class="size-8 justify-center rounded-full p-0 lg:hidden"
              color="neutral"
              variant="link"
              :aria-label="open ? 'Close menu' : 'Open menu'"
              :aria-expanded="open"
              aria-controls="mobile-menu"
              @click="open = !open"
            >
              <span class="grid size-4">
                <Transition
                  name="icon-swap"
                  appear
                >
                  <UIcon
                    :key="open ? 'close' : 'menu'"
                    :name="open ? 'i-lucide-x' : 'i-lucide-menu'"
                    class="col-start-1 row-start-1 size-4 text-muted"
                  />
                </Transition>
              </span>
            </UButton>
          </nav>

          <div class="pill max-lg:order-first">
            <UTooltip
              :text="colorModeLabel"
              arrow
              ignore-non-keyboard-focus
            >
              <AppColorModeButton class="text-muted transition-colors hover:text-highlighted" />
            </UTooltip>
          </div>
        </div>

        <Transition name="menu">
          <div
            v-if="open"
            id="mobile-menu"
            class="pointer-events-auto absolute inset-x-4 top-full mt-2 rounded-3xl bg-default/90 p-2 shadow-xl shadow-black/10 ring ring-default backdrop-blur-xl sm:inset-x-6 lg:hidden"
          >
            <nav
              class="flex flex-col gap-0.5"
              aria-label="Mobile"
            >
              <UButton
                v-for="(s, i) in sections"
                :key="s.id"
                :data-nav="s.id"
                :style="{ '--i': i }"
                class="group w-full justify-between rounded-2xl px-4 py-3 text-base text-muted hover:bg-elevated/60 hover:text-highlighted"
                color="neutral"
                variant="ghost"
                @click="select(s.id)"
              >
                {{ s.label }}
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                />
              </UButton>
            </nav>
          </div>
        </Transition>
      </UContainer>
    </Transition>
  </header>
</template>
