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
          class="flex flex-col gap-15"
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
                title: 'text-xl sm:text-2xl text-primary'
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

              <template #footer>
                <div class="flex flex-col items-start gap-4">
                  <div class="flex flex-wrap gap-1.5">
                    <UBadge
                      v-for="tech in item.stack"
                      :key="tech"
                      :label="tech"
                      variant="soft"
                      color="secondary"
                      size="md"
                      class="rounded-full"
                    />
                  </div>

                  <UButton
                    as="span"
                    label="View Project"
                    variant="link"
                    color="primary"
                    trailing-icon="i-lucide-arrow-right"
                    tabindex="-1"
                    aria-hidden="true"
                    size="lg"
                    class="px-0 transition duration-300 ease-out
                          lg:opacity-0 lg:-translate-x-4
                          lg:group-hover:opacity-100 lg:group-hover:translate-x-0
                          lg:group-focus-visible:opacity-100 lg:group-focus-visible:translate-x-0"
                    :ui="{ trailingIcon: 'size-5 max-lg:hidden transition-transform duration-200 lg:group-hover:translate-x-1' }"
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
            :show-controls="false"
            show-edges
            active-variant="subtle"
            size="lg"
            :ui="{
              item: 'rounded-full size-11 p-0 justify-center text-muted',
              first: 'rounded-full size-11 p-0 justify-center text-muted',
              prev: 'rounded-full size-11 p-0 justify-center text-muted',
              next: 'rounded-full size-11 p-0 justify-center text-muted',
              last: 'rounded-full size-11 p-0 justify-center text-muted'
            }"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
