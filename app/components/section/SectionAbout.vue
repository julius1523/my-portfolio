<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'

const root = ref<HTMLElement>()
const { reveal } = useScrollReveal(root)
const exp = ref<TimelineItem[]>([
  {
    date: 'Feb 2025 - Feb 2026',
    title: 'Programmer\n(Hyperion Core OPC)',
    description: 'Developed and maintained web applications, improved interfaces, and refined development workflows.',
    icon: 'i-lucide-code'
  },
  {
    date: 'Dec 2024 - Feb 2025',
    title: 'Junior Programmer\n(Uplink Integrated Solutions Inc.)',
    description: 'Launched and maintained web applications with a focus on usability and responsive design.',
    icon: 'i-lucide-code'
  },
  {
    date: 'Jun 2023 - Dec 2024',
    title: 'System Support\n(Uplink Integrated Solutions Inc.)',
    description: 'Supported users and resolved system issues while developing applications to simplify daily operations.',
    icon: 'i-lucide-headset'
  },
  {
    date: 'Mar 2022 - Jun 2022',
    title: 'Intern\n(Herbie\'s Catering & Events)',
    description: 'Redesigned the company\'s WordPress website independently to improve its layout and product presentation.',
    icon: 'i-lucide-sprout'
  }
])
const techStacks = [
  { category: 'core', name: 'HTML5', icon: 'i-devicon-html5' },
  { category: 'core', name: 'CSS3', icon: 'i-devicon-css3' },
  { category: 'core', name: 'JavaScript', icon: 'i-logos-javascript' },
  { category: 'core', name: 'Vue.js', icon: 'i-logos-vue' },
  { category: 'core', name: 'Vuetify', icon: 'i-logos-vuetifyjs' },
  { category: 'core', name: 'PHP', icon: 'i-logos-php' },
  { category: 'core', name: 'Laravel', icon: 'i-logos-laravel' },
  { category: 'core', name: 'CodeIgniter', icon: 'i-logos-codeigniter-icon' },
  { category: 'core', name: 'MySQL', icon: 'i-logos-mysql-icon' },
  { category: 'tools', name: 'Bootstrap', icon: 'i-logos-bootstrap' },
  { category: 'tools', name: 'jQuery', icon: 'i-devicon-jquery' },
  { category: 'tools', name: 'Axios', icon: 'i-logos-axios' },
  { category: 'tools', name: 'Pinia', icon: 'i-logos-pinia' },
  { category: 'tools', name: 'Vite', icon: 'i-logos-vitejs' },
  { category: 'tools', name: 'PostgreSQL', icon: 'i-logos-postgresql' },
  { category: 'tools', name: 'GitHub', icon: 'i-simple-icons-github' },
  { category: 'tools', name: 'VS Code', icon: 'i-logos-visual-studio-code' },
  { category: 'tools', name: 'cPanel', icon: 'i-logos-cpanel' },
  { category: 'tools', name: 'Canva', icon: 'i-bxl-canva' },
  { category: 'tools', name: 'Photoshop', icon: 'i-logos-adobe-photoshop' },
  { category: 'tools', name: 'CapCut', icon: 'i-hugeicons-capcut' },
  { category: 'tools', name: 'ChatGPT', icon: 'i-hugeicons-chat-gpt' },
  { category: 'tools', name: 'Claude', icon: 'i-logos-claude-icon' },
  { category: 'cloud', name: 'Render', icon: 'i-simple-icons-render' },
  { category: 'cloud', name: 'Neon', icon: 'i-logos-neon-icon' },
  { category: 'cloud', name: 'Cloudflare R2', icon: 'i-logos-cloudflare-icon' },
  { category: 'learning', name: 'Nuxt', icon: 'i-logos-nuxt-icon' },
  { category: 'learning', name: 'Tailwind CSS', icon: 'i-logos-tailwindcss-icon' },
  { category: 'learning', name: 'UnoCSS', icon: 'i-logos-unocss' },
  { category: 'learning', name: 'TypeScript', icon: 'i-logos-typescript-icon' },
  { category: 'learning', name: 'Figma', icon: 'i-logos-figma' }
]
const techCategory = ref('core')
const tabsItems = [
  {
    label: 'Core', value: 'core'
  },
  {
    label: 'Libraries & Tools', value: 'tools'
  },
  {
    label: 'Cloud', value: 'cloud'
  },
  {
    label: 'Learning', value: 'learning'
  }
]
const filteredTechStacks = computed(() => techStacks.filter(item => item.category === techCategory.value))
const education = [
  {
    title: 'Bachelor of Science in Information Technology',
    institution: 'Cavite State University - Carmona Campus',
    description: 'Graduated with GWA of 1.58 (1.0 highest; 5.0 lowest)'
  },
  {
    title: 'General Academics Strand',
    institution: 'Angelo L. Loyola Senior High School',
    description: 'Graduated with Honors and recipient of "Makabansa" Award'
  }
]
const others = [
  {
    icon: 'i-lucide-gamepad-2',
    description: 'I had 14,256 MMR\nin DotA 2'
  },
  {
    icon: 'i-lucide-sparkles',
    description: 'I am a\nperfectionist'
  },
  {
    icon: 'i-lucide-paw-print',
    description: 'I love cats\nand dogs'
  },
  {
    icon: 'i-lucide-eighth-notes',
    description: 'I love listening\nto pop music'
  },
  {
    icon: 'i-lucide-utensils',
    description: 'I am a\npicky eater'
  }
]

useScrollReveal(root)
watch(techCategory, () => nextTick(reveal))
</script>

<template>
  <section
    id="about"
    ref="root"
  >
    <UContainer>
      <div class="flex flex-col gap-10 sm:gap-15">
        <UPageHeader
          title="About Me"
          :description="`I'm a frontend-focused web developer with over two years of experience building applications with Vue.js and Laravel. My work includes government service platforms that help citizens request documents, pay property taxes, and share feedback online. I draw inspiration from established layouts and UI patterns, adapting them into my own designs.`"
          data-reveal
        />
        <UPageFeature
          title="01 — RELEVANT EXPERIENCE"
          :ui="{
            root: 'w-full',
            wrapper: 'w-full',
            title: 'text-primary',
            description: 'mt-5 whitespace-pre-line'
          }"
          data-reveal
        >
          <template #description>
            <UTimeline
              :orientation="$display.lg ? 'horizontal' : 'vertical'"
              :items="exp"
              size="xl"
            />
          </template>
        </UPageFeature>
        <UPageFeature
          title="02 — TECH STACK & TOOLS"
          :ui="{
            root: 'w-full',
            wrapper: 'w-full',
            title: 'text-primary',
            description: 'mt-5'
          }"
          data-reveal
        >
          <template #description>
            <div class="space-y-5">
              <div class="flex flex-wrap gap-2">
                <UButton
                  v-for="item in tabsItems"
                  :key="item.value"
                  :label="item.label"
                  :size="$display.lg ? 'sm' : 'md'"
                  class="rounded-full"
                  :color="techCategory === item.value ? 'primary' : 'secondary'"
                  :variant="techCategory === item.value ? 'solid' : 'outline'"
                  :aria-pressed="techCategory === item.value"
                  @click="techCategory = item.value"
                />
              </div>
              <UPageGrid class="w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                <div
                  v-for="item in filteredTechStacks"
                  :key="item.name"
                  data-reveal
                >
                  <UPageCard
                    :title="item.name"
                    :icon="item.icon"
                    :ui="{
                      root: 'group h-full rounded-3xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/40',
                      container: 'items-center text-center p-4 sm:p-4',
                      wrapper: 'items-center',
                      leading: 'mb-2',
                      leadingIcon: 'size-8 text-neutral-800 dark:text-neutral-300',
                      title: 'text-sm text-center'
                    }"
                    variant="soft"
                  />
                </div>
              </UPageGrid>
            </div>
          </template>
        </UPageFeature>
        <UPageFeature
          title="03 — EDUCATION"
          :ui="{
            root: 'w-full',
            wrapper: 'w-full',
            title: 'text-primary',
            description: 'mt-5'
          }"
          data-reveal
        >
          <template #description>
            <div class="space-y-5">
              <UPageCard
                v-for="item in education"
                :key="item.title"
                :title="item.institution"
                :description="item.description"
                :ui="{
                  root: 'rounded-3xl',
                  title: 'font-normal'
                }"
                data-reveal
              >
                <template #header>
                  <p class="font-semibold text-lg">
                    {{ item.title }}
                  </p>
                </template>
              </UPageCard>
            </div>
          </template>
        </UPageFeature>
        <UPageFeature
          title="04 — OTHERS"
          :ui="{
            root: 'w-full',
            wrapper: 'w-full',
            title: 'text-primary',
            description: 'mt-5'
          }"
          data-reveal
        >
          <template #description>
            <div class="space-y-5">
              <UPageGrid class="w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                <div
                  v-for="item in others"
                  :key="item.description"
                  data-reveal
                >
                  <UPageCard
                    :title="item.description"
                    :icon="item.icon"
                    :ui="{
                      root: 'group rounded-3xl h-[170px] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/40',
                      container: 'items-center justify-center text-center p-4 sm:p-4',
                      wrapper: 'items-center',
                      leading: 'mb-2 flex-1',
                      leadingIcon: 'size-10 text-primary',
                      title: 'text-base text-center whitespace-pre-line',
                      description: 'line-clamp-2'
                    }"
                    variant="soft"
                  />
                </div>
              </UPageGrid>
            </div>
          </template>
        </UPageFeature>
      </div>
    </UContainer>
  </section>
</template>
