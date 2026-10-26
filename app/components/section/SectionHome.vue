<script setup lang="ts">
import { portfolio } from '~/data/portfolio'

const { home } = portfolio
const root = ref<HTMLElement>()

useScrollReveal(root)
</script>

<template>
  <section
    id="home"
    ref="root"
  >
    <UContainer class="pt-10 lg:pt-20">
      <UPageHero
        :title="home.title"
        :description="home.description"
        :links="home.links"
        :ui="{
          container: 'py-5 sm:py-5 lg:py-10',
          title: 'text-4xl sm:text-5xl whitespace-pre-line',
          description: 'whitespace-pre-line mt-2',
          links: 'gap-x-3'
        }"
        data-reveal
      >
        <template #top>
          <div class="flex w-full justify-center">
            <UAvatar
              v-bind="home.avatar"
              class="size-35 sm:size-40 overflow-hidden rounded-full"
              :ui="{
                image: 'transition-transform duration-300 ease-out hover:scale-105'
              }"
            />
          </div>
        </template>
      </UPageHero>
    </UContainer>
  </section>
</template>
