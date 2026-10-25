<script setup lang="ts">
const { goTo } = useSectionNav()
const colorMode = useColorMode()
const colorModeLabel = computed(() =>
  colorMode.value === 'dark' ? 'Light Mode' : 'Dark Mode'
)
</script>

<template>
  <UFooter>
    <template #left>
      <p class="text-muted text-sm">
        © {{ new Date().getFullYear() }} Julius Dolana
      </p>
    </template>

    <template #right>
      <UButton
        v-for="s in sections"
        :key="s.id"
        color="neutral"
        variant="link"
        :label="s.label"
        class="hidden lg:flex text-muted hover:text-highlighted font-normal"
        @click="goTo(s.id)"
      />

      <UTooltip
        :text="colorModeLabel"
        arrow
      >
        <AppColorModeButton class="hidden lg:flex text-muted transition-colors hover:text-highlighted" />
      </UTooltip>
    </template>
  </UFooter>
</template>
