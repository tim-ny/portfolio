export function usePortfolioEffects() {
  const route = useRoute()
  let cleanup: (() => void) | undefined

  const setup = () => {
    cleanup?.()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onPointerMove = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${event.clientX}px`)
      document.documentElement.style.setProperty('--my', `${event.clientY}px`)
    }
    if (!reduce) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }

    const header = document.querySelector<HTMLElement>('.topbar')
    const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const storyItems = document.querySelectorAll<HTMLElement>('.story-item')
    const storyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            'in',
            entry.isIntersecting || entry.boundingClientRect.top < 0
          )
        })
      },
      { rootMargin: '0px 0px -35% 0px' }
    )
    storyItems.forEach((item) => storyObserver.observe(item))

    let removeParallax: (() => void) | undefined
    if (!reduce) {
      const parallaxElements = document.querySelectorAll<HTMLElement>('[data-speed]')
      let ticking = false
      const frame = () => {
        ticking = false
        parallaxElements.forEach((element) => {
          element.style.transform = `translate3d(0, ${-window.scrollY * Number(element.dataset.speed)}px, 0)`
        })
      }
      const onParallaxScroll = () => {
        if (!ticking) {
          ticking = true
          requestAnimationFrame(frame)
        }
      }
      window.addEventListener('scroll', onParallaxScroll, { passive: true })
      frame()
      removeParallax = () => window.removeEventListener('scroll', onParallaxScroll)
    }

    cleanup = () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      removeParallax?.()
      storyObserver.disconnect()
    }
  }

  onMounted(() => {
    setup()
    watch(
      () => route.fullPath,
      () => nextTick(setup)
    )
  })

  onBeforeUnmount(() => cleanup?.())
}
