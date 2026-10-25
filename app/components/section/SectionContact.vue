<script setup lang="ts">
const root = ref<HTMLElement>()
useScrollReveal(root)
</script>

<template>
  <section
    id="contact"
    ref="root"
  >
    <UContainer>
      <UPageHeader
        title="Contact"
        :description="`Have a project in mind or a role you think I\'d be a good fit for? I\'d love to hear from you. Send me a message, and let\'s talk about how we can work together.`"
        data-reveal
      />
    </UContainer>
  </section>
</template>
