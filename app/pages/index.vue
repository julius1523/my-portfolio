<script setup lang="ts">
useScrollSpy(sections.map(s => s.id))
useSeoMeta({
  title: 'Julius Dolana',
  description: 'Portfolio of Julius Dolana | Web Developer'
})
</script>

<template>
  <div class="space-y-15 sm:space-y-40">
    <SectionHome />
    <SectionAbout />
    <SectionProjects />
    <SectionContact />
  </div>
</template>
