<script setup lang="ts">
const root = ref<HTMLElement>()
const { reveal } = useScrollReveal(root)
const projects = [
  {
    category: 'Web Development',
    title: 'Real Property Tax Online Payment Services',
    description: 'Citizens request their statement of account and pay online.',
    image: '/images/RPTOPS.webp',
    to: 'https://rptops.egovcarmona.ph/index',
    stack: ['Laravel', 'Vue', 'Vuetify', 'MySQL']
  },
  {
    category: 'Web Development',
    title: 'Feedback Mechanism',
    description: 'Citizens submit their feedback for a service availed with admin panel.',
    image: '/images/Feedback.webp',
    to: 'https://feedback.egovcarmona.ph/index',
    stack: ['Laravel', 'Vue', 'Vuetify', 'MySQL']
  },
  {
    category: 'Web Development',
    title: 'Citizen\'s Charter',
    description: 'Citizens submit their feedback for a service availed with admin panel.',
    image: '/images/Charter.webp',
    to: 'https://citizencharter.egovcarmona.ph/',
    stack: ['Laravel', 'Vue', 'Vuetify', 'MySQL']
  },
  {
    category: 'Web Development',
    title: 'Muntinlupa Public Wi-Fi Captive Portal',
    description: 'Citizens log in to the captive portal to access public Wi-Fi services.',
    image: '/images/Wi-Fi.webp',
    to: '/files/OCR.pdf',
    stack: ['Laravel', 'Bootstrap']
  },
  {
    category: 'UI/UX Design',
    title: 'Optical Character Recognition Mobile App Prototype',
    description: 'Users capture or upload images to extract text using this app.',
    image: '/images/OCR.webp',
    to: 'https://www.figma.com/proto/nlt80mynZCxv0901T9eW8D/OCR--Revamped-?node-id=6-57&t=GiNRoszD1nomrrA9-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
    stack: ['Figma']
  },
  {
    category: 'Technical Documentation',
    title: 'RPTOPS User\'s Manual',
    description: 'Guides users through requesting, viewing, and paying their real property tax statements of account.',
    image: '/images/RPTOPS_Users_Manual.webp',
    to: '/files/RPTOPS_Users_Manual.pdf',
    stack: ['Photoshop']
  },
  {
    category: 'Technical Documentation',
    title: 'Feedback Mechanism User\'s Manual',
    description: 'Guides users in submitting feedback and admins in managing feedback, departments, and employees.',
    image: '/images/Feedback_Users_Manual.webp',
    to: '/files/Feedback_Users_Manual.pdf',
    stack: ['Photoshop']
  },
  {
    category: 'Technical Documentation',
    title: 'Citizen\'s Charter User\'s Manual',
    description: 'Guides users in browsing government services and admins in managing service information.',
    image: '/images/Charter_Users_Manual.webp',
    to: '/files/Charter_Users_Manual.pdf',
    stack: ['Photoshop']
  },
  {
    category: 'Technical Documentation',
    title: 'EBOSS Online User\'s Manual',
    description: 'Guides users through applying for, renewing, and managing business permits online.',
    image: '/images/EBOSS_Online_Users_Manual.webp',
    to: '/files/EBOSS_Online_Users_Manual.pdf',
    stack: ['Photoshop']
  },
  {
    category: 'Technical Documentation',
    title: 'EBOSS Tri-Fold',
    description: 'Provides a quick guide to business permit applications, renewals, and requirements.',
    image: '/images/EBOSS_Trifold.webp',
    to: '/files/EBOSS_Trifold.pdf',
    stack: ['Photoshop']
  },
  {
    category: 'Technical Documentation',
    title: 'RPT Collection User\'s Manual',
    description: 'Guides administrators through managing real property tax collections and payment records.',
    image: '/images/RPT_Collection_Users_Manual.webp',
    to: '/files/RPT_Collection_Users_Manual.pdf',
    stack: ['Canva', 'Photoshop']
  },
  {
    category: 'Multimedia Production',
    title: 'Audio Visual Presentation',
    description: 'Showcases the features and capabilities of the City of Carmona\'s Emergency Response System.',
    image: '/images/AVP.webp',
    to: 'https://drive.google.com/file/d/14Fxqkbm4wNeh94Ni4ht0SKaF0VehTdsi/view',
    stack: ['CapCut']
  }
]
const page = ref(1)
const itemsPerPage = 6
const paginatedProjects = computed(() => {
  const start = (page.value - 1) * itemsPerPage
  return projects.slice(start, start + itemsPerPage)
})

useScrollReveal(root)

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
      <div class="flex flex-col gap-10 sm:gap-15">
        <UPageHeader
          title="Projects"
          :description="`My work includes web applications, user manuals, and an audiovisual presentation. Across these projects, I focus on clear content, consistent design, and thoughtful presentation.`"
          data-reveal
        />
        <UPageGrid
          class="sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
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
              variant="outline"
              :ui="{
                root: 'rounded-3xl h-full',
                container: 'p-4 sm:p-4',
                title: 'line-clamp-1',
                description: 'line-clamp-2' }"
            >
              <template #header>
                <div class="relative overflow-hidden rounded-xl isolate">
                  <img
                    :src="item.image"
                    :alt="item.title"
                    class="w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  >
                  <UBadge
                    :label="item.category"
                    variant="solid"
                    size="sm"
                    class="absolute top-3 left-3 rounded-md bg-zinc-700 text-white"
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
            :items-per-page="itemsPerPage"
            :total="projects.length"
            variant="outline"
            active-variant="solid"
          />
        </div>
      </div>
    </UContainer>
  </section>
</template>
