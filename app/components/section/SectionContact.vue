<script setup lang="ts">
import { portfolio } from '~/data/portfolio'

const { contact } = portfolio
const root = ref<HTMLElement>()
const { schema, state, loading, isValid, submit } = useContactForm()

useScrollReveal(root)
</script>

<template>
  <section
    id="contact"
    ref="root"
  >
    <UContainer class="pb-5 lg:pb-15">
      <div class="flex flex-col gap-10 sm:gap-18">
        <UPageHeader
          :title="contact.title"
          :description="contact.description"
          data-reveal
          :ui="{
            description: 'whitespace-pre-line text-base sm:text-lg'
          }"
        />

        <div class="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div
            class="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-x-0 lg:gap-y-3"
            data-reveal
          >
            <UButton
              :label="contact.email.label"
              :icon="contact.email.icon"
              :to="`mailto:${contact.email.email}`"
              aria-label="Send me an email"
              color="neutral"
              variant="link"
              size="xl"
              trailing-icon="i-lucide-arrow-up-right"
              class="group w-full hover:text-primary px-0"
              :ui="{
                label: 'flex-1 text-left',
                trailingIcon: 'transition-all duration-300 lg:opacity-0 lg:-translate-x-1 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 lg:group-focus-visible:opacity-100 lg:group-focus-visible:translate-x-0'
              }"
            />
            <UButton
              v-for="social in contact.socials"
              :key="social.label"
              :label="social.label"
              :icon="social.icon"
              :to="social.link"
              :aria-label="social.label"
              target="_blank"
              color="neutral"
              variant="link"
              size="xl"
              trailing-icon="i-lucide-arrow-up-right"
              class="group w-full hover:text-primary px-0"
              :ui="{
                label: 'flex-1 text-left',
                trailingIcon: 'transition-all duration-300 lg:opacity-0 lg:-translate-x-1 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 lg:group-focus-visible:opacity-100 lg:group-focus-visible:translate-x-0'
              }"
            />
          </div>

          <UCard
            class="w-full rounded-3xl p-2 sm:p-2"
            data-reveal
          >
            <UForm
              :schema="schema"
              :state="state"
              class="space-y-5"
              @submit="submit"
            >
              <UFormField
                label="Name"
                name="name"
                required
              >
                <UInput
                  v-model="state.name"
                  type="text"
                  placeholder="Enter your name"
                  autocomplete="name"
                  size="xl"
                  class="w-full"
                  :ui="{
                    base: 'rounded-lg'
                  }"
                />
              </UFormField>

              <UFormField
                label="Email"
                name="email"
                required
              >
                <UInput
                  v-model="state.email"
                  type="email"
                  placeholder="Enter your email"
                  autocomplete="email"
                  size="xl"
                  class="w-full"
                  :ui="{
                    base: 'rounded-lg'
                  }"
                />
              </UFormField>

              <UFormField
                label="Message"
                name="message"
                required
              >
                <UTextarea
                  v-model="state.message"
                  type="text"
                  :rows="6"
                  placeholder="Enter your message"
                  size="xl"
                  class="w-full"
                  :ui="{
                    base: 'rounded-lg'
                  }"
                />
              </UFormField>

              <UButton
                type="submit"
                label="Send Email"
                :loading="loading"
                :disabled="!isValid"
                size="xl"
                class="w-full lg:w-44 justify-center rounded-full py-3"
              />
            </UForm>
          </UCard>
        </div>
      </div>
    </UContainer>
  </section>
</template>
