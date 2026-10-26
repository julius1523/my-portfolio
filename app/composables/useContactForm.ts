import * as z from 'zod'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.email('Please enter a valid email address'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(1000, 'Message is too long (max 1000 characters)')
})

export function useContactForm() {
  const { public: { web3formsKey } } = useRuntimeConfig()

  return useForm({
    schema,
    initialState: { name: '', email: '', message: '' },
    resetOnSuccess: true,
    successMessage: 'Message sent. Thanks for reaching out!',
    onSubmit: async (data) => {
      if (!web3formsKey) throw new Error('Missing NUXT_PUBLIC_WEB3FORMS_KEY')

      const res = await $fetch<{ success: boolean, message?: string }>('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: {
          access_key: web3formsKey,
          subject: `New portfolio message from ${data.name}`,
          from_name: 'Portfolio',
          replyto: data.email,
          ...data
        }
      })

      if (!res.success) throw new Error(res.message)
    }
  })
}
