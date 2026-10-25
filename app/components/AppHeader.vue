<script setup lang="ts">
const { goTo } = useSectionNav()
const colorMode = useColorMode()
const open = ref(false)
const colorModeLabel = computed(() =>
  colorMode.value === 'dark' ? 'Light Mode' : 'Dark Mode'
)

function select(id: string) {
  if (open.value) {
    open.value = false
  }
  goTo(id)
}
</script>

<template>
  <UHeader
    v-model:open="open"
    class="[--ui-header-height:3.5rem]"
    :ui="{
      content: '[--ui-header-height:3.5rem] group data-[state=closed]:animate-[menu-hold_200ms_linear]',
      body: 'group-data-[state=open]:animate-[slide-y-in_250ms_ease-out] group-data-[state=closed]:animate-[slide-y-out_200ms_ease-in_forwards]',
      overlay: '[--ui-header-height:3.5rem]'
    }"
  >
    <template #left>
      <UIcon
        name="i-simple-icons-nuxt"
        class="size-8 text-primary"
        role="button"
        tabindex="0"
        aria-label="Back to top"
        @click="select('home')"
        @keydown.enter="select('home')"
      />
    </template>

    <template #right>
      <nav class="hidden lg:flex items-center gap-1.5">
        <UButton
          v-for="s in sections"
          :key="s.id"
          :label="s.label"
          :data-nav="s.id"
          class="rounded-md text-muted transition-colors hover:text-highlighted"
          color="neutral"
          variant="link"
          @click="select(s.id)"
        />
      </nav>

      <UTooltip
        :text="colorModeLabel"
        arrow
        ignore-non-keyboard-focus
      >
        <AppColorModeButton class="text-muted transition-colors hover:text-highlighted" />
      </UTooltip>
    </template>

    <template #toggle="{ open: isOpen, toggle }">
      <UButton
        class="lg:hidden p-1.5"
        color="neutral"
        variant="link"
        :aria-label="isOpen ? 'Close menu' : 'Open menu'"
        @click="toggle"
      >
        <span class="grid size-4">
          <Transition
            name="icon-swap"
            appear
          >
            <UIcon
              :key="isOpen ? 'close' : 'menu'"
              :name="isOpen ? 'i-lucide-x' : 'i-lucide-menu'"
              class="col-start-1 row-start-1 size-4 text-muted transition-colors hover:text-highlighted"
            />
          </Transition>
        </span>
      </UButton>
    </template>

    <template #body>
      <nav class="flex flex-col gap-1.5">
        <UButton
          v-for="s in sections"
          :key="s.id"
          :label="s.label"
          :data-nav="s.id"
          class="rounded-md text-muted transition-colors hover:text-highlighted -mx-2.5"
          color="neutral"
          variant="link"
          size="xl"
          @click="select(s.id)"
        />
      </nav>
    </template>
  </UHeader>
</template>
