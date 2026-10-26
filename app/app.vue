<script setup lang="ts">
const appConfig = useAppConfig()

function buildFavicon(color: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="268" height="207" viewBox="0 0 268 207" fill="none">
      <path d="M91 38 V124 C91 154 73 173 48 173 C29 173 18 161 16 146"
            stroke="${color}" stroke-width="26"
            stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M132 38 H167 C179 38 185 42 193 50 L236 94 C246 104 246 110 236 120 L193 162 C184 170 177 173 167 173 H132 Z"
            stroke="${color}" stroke-width="26"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  return 'data:image/svg+xml,' + encodeURIComponent(svg.trim())
}

const faviconHref = computed(() =>
  buildFavicon(resolveColor(appConfig.ui.colors.primary))
)

useHead({
  link: [{ rel: 'icon', type: 'image/svg+xml', href: faviconHref }],
  titleTemplate: (title) => {
    return title ? `${title} — Portfolio` : 'Julius Dolana'
  }
})
</script>

<template>
  <UApp>
    <AppHeader />
    <UMain>
      <NuxtPage />
      <AppScrollTop />
    </UMain>
    <AppFooter />
  </UApp>
</template>
