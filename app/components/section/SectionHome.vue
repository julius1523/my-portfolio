<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const root = ref<HTMLElement>()
const links = ref<ButtonProps[]>([
  {
    label: 'Hire Me',
    to: 'https://www.facebook.com/JuliusDolana',
    trailingIcon: 'i-lucide-arrow-up-right',
    ui: {
      trailingIcon: 'size-5'
    },
    class: 'w-full sm:w-44 justify-center rounded-full py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white dark:from-primary-400 dark:to-primary-600 hover:brightness-110 hover:shadow-lg transition duration-300'
  },
  {
    label: 'Download Resume',
    to: '/files/Julius_Dolana_Resume.pdf',
    download: 'Julius_Dolana_Resume.pdf',
    external: true,
    color: 'primary',
    variant: 'outline',
    class: 'w-full sm:w-44 justify-center rounded-lg rounded-full py-3 border-1'
  }
])

useScrollReveal(root)
</script>

<template>
  <section
    id="home"
    ref="root"
  >
    <UContainer>
      <UPageHero
        :title="`Hi, I am Julius,\nFront-End Web Developer`"
        :description="`I enjoy turning complex ideas into something that feel simple and easy to use.\nBased in Cavite, Philippines, I build with curiosity, creativity, and care.`"
        :links="links"
        :ui="{
          container: 'py-5 sm:py-5 lg:py-10',
          title: 'text-4xl sm:text-5xl whitespace-pre-line',
          description: 'whitespace-pre-line mt-2',
          links: 'gap-x-3'
        }"
        class="pt-10 lg:pt-20"
        data-reveal
      >
        <template #top>
          <div class="flex w-full justify-center">
            <UAvatar
              src="/images/Julius.webp"
              alt="Julius Dolana"
              class="size-35 lg:size-40 overflow-hidden rounded-full"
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
