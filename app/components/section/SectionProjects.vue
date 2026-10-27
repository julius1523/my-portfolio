<script setup lang="ts">
import { portfolio } from '~/data/portfolio'

const { projects } = portfolio
const root = ref<HTMLElement>()
const { reveal } = useScrollReveal(root)
const reduce = useReducedMotion()
const page = ref(1)
const itemsPerPage = 4
const paginatedProjects = computed(() => {
  const start = (page.value - 1) * itemsPerPage
  return projects.items.slice(start, start + itemsPerPage)
})

watch(page, async () => {
  await nextTick(reveal)
  root.value?.scrollIntoView({
    behavior: reduce.value ? 'auto' : 'smooth',
    block: 'start'
  })
})
</script>

<template>
  <section
    id="projects"
    ref="root"
  >
    <UContainer>
      <div class="flex flex-col gap-10 sm:gap-18">
        <UPageHeader
          :title="projects.title"
          :description="projects.description"
          data-reveal
          :ui="{
            description: 'whitespace-pre-line text-base sm:text-lg'
          }"
        />
        <UPageGrid
          class="flex flex-col gap-10"
          data-reveal
        >
          <div
            v-for="(item, index) in paginatedProjects"
            :key="item.title"
            class="h-full"
          >
            <UPageCard
              :title="item.title"
              :description="item.description"
              :to="item.to"
              target="_blank"
              variant="naked"
              orientation="horizontal"
              :reverse="$display.lg ? index % 2 === 1 : true"
              :ui="{
                root: 'group rounded-3xl h-full hover:bg-transparent focus-visible:outline-primary',
                header: 'mb-2',
                title: 'text-base sm:text-xl'
              }"
            >
              <div class="aspect-video w-full overflow-hidden rounded-2xl">
                <img
                  :src="item.image"
                  :alt="item.title"
                  class="object-top transition-transform duration-300 ease-out
                         group-hover:scale-105 group-focus-visible:scale-105"
                >
              </div>

              <template #header>
                <span class="text-sm text-muted">{{ item.category }}</span>
              </template>

              <template #title>
                <span
                  class="inline-flex items-center gap-2 transition-colors duration-200 ease-out
                         group-hover:text-primary group-focus-visible:text-primary"
                >
                  {{ item.title }}
                  <UIcon
                    name="i-lucide-arrow-up-right"
                    class="size-5 shrink-0 transition duration-200 ease-out
                           opacity-100 translate-x-0
                           lg:opacity-0 lg:-translate-x-1
                           lg:group-hover:opacity-100 lg:group-hover:translate-x-0
                           lg:group-focus-visible:opacity-100 lg:group-focus-visible:translate-x-0"
                  />
                </span>
              </template>

              <template #footer>
                <div class="flex flex-wrap gap-1.5">
                  <UBadge
                    v-for="tech in item.stack"
                    :key="tech"
                    :label="tech"
                    variant="soft"
                    color="primary"
                    size="md"
                    class="rounded-full"
                  />
                </div>
              </template>
            </UPageCard>
          </div>
        </UPageGrid>

        <div
          class="flex justify-center"
          data-reveal
        >
          <UPagination
            v-model:page="page"
            :items-per-page="itemsPerPage"
            :total="projects.items.length"
            variant="outline"
            active-variant="solid"
            size="xl"
            :ui="{
              item: 'rounded-full',
              first: 'rounded-full',
              prev: 'rounded-full',
              next: 'rounded-full',
              last: 'rounded-full'
            }"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
