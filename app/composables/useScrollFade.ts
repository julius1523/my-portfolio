import type { CSSProperties, Ref } from 'vue'

interface UseScrollFadeOptions {
  orientation?: 'horizontal' | 'vertical'
  size?: number
  threshold?: number
}

export function useScrollFade(
  target: Ref<HTMLElement | null | undefined>,
  options: UseScrollFadeOptions = {}
) {
  const { orientation = 'horizontal', size = 30, threshold = 1 } = options

  const atStart = ref(true)
  const atEnd = ref(true)

  function update() {
    const el = target.value
    if (!el) return

    const horizontal = orientation === 'horizontal'
    const position = horizontal ? el.scrollLeft : el.scrollTop
    const total = horizontal ? el.scrollWidth : el.scrollHeight
    const visible = horizontal ? el.clientWidth : el.clientHeight

    atStart.value = position <= threshold
    atEnd.value = position + visible >= total - threshold
  }

  let resizeObserver: ResizeObserver | undefined
  let mutationObserver: MutationObserver | undefined
  let cleanupEl: (() => void) | undefined

  function observe() {
    resizeObserver?.disconnect()
    mutationObserver?.disconnect()
    cleanupEl?.()

    const el = target.value
    if (!el) return

    el.addEventListener('scroll', update, { passive: true })
    cleanupEl = () => el.removeEventListener('scroll', update)

    resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(el)
    Array.from(el.children).forEach(child => resizeObserver!.observe(child))

    mutationObserver = new MutationObserver(() => {
      Array.from(el.children).forEach(child => resizeObserver!.observe(child))
      update()
    })
    mutationObserver.observe(el, { childList: true })

    update()
  }

  watch(target, observe, { immediate: true, flush: 'post' })

  onScopeDispose(() => {
    resizeObserver?.disconnect()
    mutationObserver?.disconnect()
    cleanupEl?.()
  })

  const fadeStyle = computed<CSSProperties>(() => {
    const direction = orientation === 'horizontal' ? 'to right' : 'to bottom'
    const start = atStart.value ? 0 : size
    const end = atEnd.value ? 0 : size

    const mask = `linear-gradient(${direction}, transparent 0, #000 ${start}px, #000 calc(100% - ${end}px), transparent 100%)`

    return {
      '--scroll-fade-start': `${start}px`,
      '--scroll-fade-end': `${end}px`,
      'maskImage': mask,
      'WebkitMaskImage': mask
    } as CSSProperties
  })

  const reduce = useReducedMotion()

  function scrollToCenter(child: HTMLElement | null | undefined, behavior?: ScrollBehavior) {
    const el = target.value
    if (!el || !child) return

    const resolved = behavior ?? (reduce.value ? 'auto' : 'smooth')
    const elRect = el.getBoundingClientRect()
    const childRect = child.getBoundingClientRect()

    if (orientation === 'horizontal') {
      const offset = childRect.left - elRect.left - (el.clientWidth - childRect.width) / 2
      el.scrollTo({ left: el.scrollLeft + offset, behavior: resolved })
    } else {
      const offset = childRect.top - elRect.top - (el.clientHeight - childRect.height) / 2
      el.scrollTo({ top: el.scrollTop + offset, behavior: resolved })
    }
  }

  return { atStart, atEnd, fadeStyle, update, scrollToCenter }
}
