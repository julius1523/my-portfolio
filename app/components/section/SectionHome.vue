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
    <UContainer class="pt-5 lg:pt-15">
      <UPageHero
        :title="home.title"
        :description="home.description"
        :links="home.links"
        :ui="{
          container: 'py-5 sm:py-5 lg:py-10',
          title: 'text-4xl sm:text-5xl whitespace-pre-line',
          description: 'whitespace-pre-line text-base sm:text-lg mt-2',
          links: 'gap-x-3'
        }"
        data-reveal
      >
        <template #top>
          <div class="flex w-full flex-col items-center gap-2">
            <UAvatar
              v-bind="home.avatar"
              class="size-35 sm:size-40 overflow-hidden rounded-full"
              :ui="{
                image: 'transition-transform duration-300 ease-out hover:scale-105'
              }"
            />

            <UBadge
              v-if="home.availability?.show"
              color="success"
              variant="subtle"
              size="lg"
              class="rounded-full px-3"
            >
              <template #leading>
                <span class="relative flex size-2">
                  <span
                    class="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75 motion-reduce:animate-none"
                  />
                  <span class="relative inline-flex size-2 rounded-full bg-success" />
                </span>
              </template>
              {{ home.availability.label }}
            </UBadge>
          </div>
        </template>
      </UPageHero>
    </UContainer>
  </section>
</template>
