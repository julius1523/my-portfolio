import type { Ref } from 'vue'
import gsap from 'gsap'

export function useScrollReveal(root: Ref<HTMLElement | undefined>, selector = '[data-reveal]') {
  let observer: IntersectionObserver | undefined
  let queue: HTMLElement[] = []
  let timer: number | undefined
  const seen = new WeakSet<Element>()

  function flush() {
    timer = undefined
    const batch = queue
    queue = []
    gsap.to(batch, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12,
      overwrite: true
    })
  }

  function reveal() {
    if (!observer || !root.value) return

    root.value.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      observer!.observe(el)
    })
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer!.unobserve(entry.target)
        queue.push(entry.target as HTMLElement)
      }
      if (queue.length && timer === undefined) timer = window.setTimeout(flush, 50)
    }, {
      rootMargin: '0px 0px -15% 0px'
    })

    reveal()
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    clearTimeout(timer)
  })

  return { reveal }
}
