<script setup lang="ts">
import { portfolio } from '~/data/portfolio'

const { projects } = portfolio
const root = ref<HTMLElement>()
const { reveal } = useScrollReveal(root)
const page = ref(1)
const paginatedProjects = computed(() => {
  const start = (page.value - 1) * projects.itemsPerPage
  return projects.items.slice(start, start + projects.itemsPerPage)
})

watch(page, async () => {
  await nextTick(reveal)
  root.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
          class="sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          data-reveal
        >
          <div
            v-for="item in paginatedProjects"
            :key="item.title"
            data-reveal
            class="h-full"
          >
            <UPageCard
              :title="item.title"
              :description="item.description"
              :to="item.to"
              target="_blank"
              variant="solid"
              :ui="{
                root: 'group rounded-3xl h-full shadow-sm bg-white dark:bg-zinc-500/5 text-gray-900 dark:text-white border-2 border-transparent transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary-500 hover:bg-white dark:hover:bg-zinc-500/5',
                container: 'p-4 sm:p-4',
                title: 'line-clamp-1 text-gray-900 dark:text-white',
                description: 'line-clamp-2'
              }"
            >
              <template #header>
                <div class="relative overflow-hidden rounded-xl isolate">
                  <img
                    :src="item.image"
                    :alt="item.title"
                    class="w-full object-cover"
                  >
                  <UBadge
                    :label="item.category"
                    variant="solid"
                    size="sm"
                    class="absolute top-3 left-3 rounded-md bg-zinc-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </template>

              <template #footer>
                <div class="flex flex-wrap gap-1.5">
                  <UBadge
                    v-for="tech in item.stack"
                    :key="tech"
                    :label="tech"
                    variant="soft"
                    color="primary"
                    size="sm"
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
            :items-per-page="projects.itemsPerPage"
            :total="projects.items.length"
            variant="outline"
            active-variant="solid"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
