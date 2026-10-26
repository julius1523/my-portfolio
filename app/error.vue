<!-- app/error.vue -->
<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.status === 404)
const title = computed(() => is404.value ? 'Page not found' : 'Something went wrong')
const description = computed(() => is404.value
  ? 'The page you\'re looking for doesn\'t exist or has moved.'
  : 'An unexpected error occurred. Please try again.')

useSeoMeta({
  title: () => `${title.value}`
})

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <UApp>
    <main class="flex min-h-svh items-center justify-center px-6">
      <div class="max-w-md space-y-4 text-center">
        <p class="text-6xl font-bold text-primary">
          {{ error.status }}
        </p>

        <h1 class="text-2xl font-semibold text-highlighted">
          {{ title }}
        </h1>

        <p class="text-muted">
          {{ description }}
        </p>

        <UButton
          label="Back to home"
          icon="i-lucide-arrow-left"
          size="lg"
          class="rounded-xl"
          @click="goHome"
        />
      </div>
    </main>
  </UApp>
</template>
