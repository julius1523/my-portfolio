import type * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

interface UseFormOptions<S extends z.ZodObject> {
  schema: S
  initialState: z.output<S>
  onSubmit: (data: z.output<S>) => Promise<unknown>
  successMessage?: string | false
  errorMessage?: string
  resetOnSuccess?: boolean
}

export function useForm<S extends z.ZodObject>(options: UseFormOptions<S>) {
  type Data = z.output<S>

  const toast = useToast()
  const loading = ref(false)

  let baseline: Data = structuredClone(toRaw(options.initialState))
  const state = reactive(structuredClone(baseline) as object) as Data

  const isValid = computed(() => options.schema.safeParse(state).success)

  function reset(next?: Partial<Data>) {
    if (next) baseline = { ...baseline, ...structuredClone(toRaw(next)) }
    Object.assign(state as object, structuredClone(baseline))
  }

  function getErrorMessage(error: unknown) {
    const data = (error as { data?: { message?: string } } | undefined)?.data
    return data?.message ?? options.errorMessage ?? 'Something went wrong. Please try again.'
  }

  async function submit(event: FormSubmitEvent<Data>) {
    loading.value = true

    try {
      await options.onSubmit(event.data)

      if (options.successMessage !== false) {
        toast.add({
          title: options.successMessage ?? 'Saved successfully.',
          icon: 'i-lucide-circle-check',
          color: 'primary'
        })
      }

      if (options.resetOnSuccess) reset()
    } catch (error) {
      console.error(error)

      toast.add({
        title: 'Error',
        description: getErrorMessage(error),
        icon: 'i-lucide-circle-alert',
        color: 'error'
      })
    } finally {
      loading.value = false
    }
  }

  return { schema: options.schema, state, loading, isValid, submit, reset }
}
