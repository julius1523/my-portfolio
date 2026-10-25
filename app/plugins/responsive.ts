import { useBreakpoints } from '@vueuse/core'

const customBreakpoints = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280
}

export default defineNuxtPlugin((nuxtApp) => {
  const breakpoints = useBreakpoints(customBreakpoints)
  const hydrated = ref(false)

  nuxtApp.hook('app:mounted', () => {
    hydrated.value = true
  })

  const from = (bp: keyof typeof customBreakpoints) =>
    computed(() => hydrated.value && breakpoints.greaterOrEqual(bp).value)

  return {
    provide: {
      display: reactive({
        xs: from('xs'),
        sm: from('sm'),
        md: from('md'),
        lg: from('lg'),
        xl: from('xl')
      })
    }
  }
})
