<script setup lang="ts">
import { portfolio } from '~/data/portfolio'

const { about } = portfolio
const root = ref<HTMLElement>()
const { reveal } = useScrollReveal(root)
const filterRef = ref<HTMLElement>()
const { fadeStyle: filterFade, scrollToCenter } = useScrollFade(filterRef)
const techCategory = ref('Core')
const filteredTechStacks = computed(() => about.techStacks.filter(item => item.category === techCategory.value))

function selectTechCategory(value: string, event: MouseEvent) {
  techCategory.value = value
  scrollToCenter(event.currentTarget as HTMLElement)
}

useScrollReveal(root)

watch(techCategory, () => nextTick(reveal))
</script>

<template>
  <section
    id="about"
    ref="root"
  >
    <UContainer>
      <div class="flex flex-col gap-10 sm:gap-18">
        <UPageHeader
          :title="about.title"
          :description="about.description"
          data-reveal
          :ui="{
            description: 'whitespace-pre-line text-base sm:text-lg'
          }"
        />
        <div class="flex flex-col gap-10 sm:gap-18">
          <UPageFeature
            :title="about.sections.experience.toUpperCase()"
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
                :items="about.experience"
                size="xl"
              />
            </template>
          </UPageFeature>
          <UPageFeature
            :title="about.sections.techStack.toUpperCase()"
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
                <div
                  ref="filterRef"
                  class="scroll-bleed flex gap-2 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
                  :style="filterFade"
                >
                  <UButton
                    v-for="item in about.techFilter"
                    :key="item.value"
                    :label="item.label"
                    size="lg"
                    class="shrink-0 rounded-full"
                    :color="techCategory === item.value ? 'primary' : 'secondary'"
                    :variant="techCategory === item.value ? 'subtle' : 'outline'"
                    :aria-pressed="techCategory === item.value"
                    @click="selectTechCategory(item.value, $event)"
                  />
                </div>
                <UPageGrid class="w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4">
                  <div
                    v-for="item in filteredTechStacks"
                    :key="item.name"
                  >
                    <UPageCard
                      :title="item.name"
                      :icon="item.icon"
                      :ui="{
                        root: 'group h-full rounded-3xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/40',
                        container: 'grid items-center justify-center text-center p-4 sm:p-4',
                        wrapper: 'items-center min-w-0 w-full',
                        leading: 'mb-2',
                        leadingIcon: 'size-8 flex items-center text-neutral-800 dark:text-neutral-300',
                        title: 'text-sm sm:text-base leading-tight text-center whitespace-pre-line line-clamp-2'
                      }"
                      variant="soft"
                    />
                  </div>
                </UPageGrid>
              </div>
              <div
                class="text-xs italic mt-5"
                data-reveal
              >
                *The order is arranged from most frequently used to least frequently used.*
              </div>
            </template>
          </UPageFeature>
          <UPageFeature
            :title="about.sections.education.toUpperCase()"
            :ui="{
              root: 'w-full',
              wrapper: 'w-full',
              title: 'text-primary',
              description: 'mt-5'
            }"
            data-reveal
          >
            <template #description>
              <div class="space-y-10">
                <UPageCard
                  v-for="item in about.education"
                  :key="item.title"
                  :title="item.institution"
                  :description="item.description"
                  :ui="{
                    root: 'rounded-3xl',
                    title: 'font-normal'
                  }"
                  variant="outline"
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
            :title="about.sections.randomFacts.toUpperCase()"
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
                <UPageGrid class="w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-4">
                  <div
                    v-for="item in about.randomFacts"
                    :key="item.description"
                    data-reveal
                  >
                    <UPageCard
                      :title="item.description"
                      :icon="item.icon"
                      :ui="{
                        root: 'group h-[150px] rounded-3xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10 dark:hover:shadow-black/40',
                        container: 'grid items-center justify-center text-center p-4 sm:p-4',
                        wrapper: 'items-center min-w-0 w-full',
                        leading: 'mb-5',
                        leadingIcon: 'size-10 text-primary',
                        title: 'text-sm sm:text-base leading-tight text-center whitespace-pre'
                      }"
                      variant="soft"
                    />
                  </div>
                </UPageGrid>
              </div>
            </template>
          </UPageFeature>
        </div>
      </div>
    </UContainer>
  </section>
</template>
