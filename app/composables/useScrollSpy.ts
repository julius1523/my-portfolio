export function useSectionNav() {
  const active = useState<string>('active-section', () => 'home')
  const locked = useState<boolean>('section-lock', () => false)

  function setActive(id: string) {
    active.value = id
    document.documentElement.dataset.section = id
  }

  function setHash(id: string) {
    history.replaceState(history.state, '', `#${id}`)
  }

  function goTo(id: string) {
    const el = document.getElementById(id)
    if (!el) return

    setActive(id)
    locked.value = true
    setHash(id)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })

    const unlock = () => {
      locked.value = false
      clearTimeout(timer)
      window.removeEventListener('scrollend', unlock)
    }
    const timer = setTimeout(unlock, 1200)
    window.addEventListener('scrollend', unlock, { once: true })
  }

  return { active, locked, setActive, setHash, goTo }
}

export function useScrollSpy(ids: readonly string[]) {
  const { active, locked, setActive, setHash } = useSectionNav()
  let ticking = false

  function activate(id: string) {
    if (locked.value || active.value === id) return
    setActive(id)
    setHash(id)
  }

  function compute() {
    ticking = false

    const first = ids[0]
    const last = ids[ids.length - 1]
    if (!first || !last) return

    const line = window.innerHeight * 0.4
    let current: string = first

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= line) current = id
    }

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    if (atBottom) current = last

    activate(current)
  }

  function onScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(compute)
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })

    const hash = window.location.hash.slice(1)

    if (hash && ids.includes(hash)) {
      setActive(hash)
    } else {
      compute()
    }
  })

  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
}
