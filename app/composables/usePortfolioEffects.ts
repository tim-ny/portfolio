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
    const rootStyle = document.documentElement.style

    const updateScrollMetrics = () => {
      const y = window.scrollY
      header?.classList.toggle('scrolled', y > 8)

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const progress = Math.min(1, Math.max(0, y / maxScroll))
      rootStyle.setProperty('--scroll-progress', progress.toFixed(4))

      const fadeWindow = Math.max(360, window.innerHeight * 0.78)
      const heroFade = Math.max(0.12, 1 - Math.min(1, y / fadeWindow) * 0.88)
      rootStyle.setProperty('--hero-fade', heroFade.toFixed(3))
    }

    updateScrollMetrics()
    window.addEventListener('scroll', updateScrollMetrics, { passive: true })
    window.addEventListener('resize', updateScrollMetrics, { passive: true })

    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]')
    let revealObserver: IntersectionObserver | undefined
    if (reduce || typeof IntersectionObserver === 'undefined') {
      revealItems.forEach((el) => el.classList.add('is-revealed'))
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 60) {
              entry.target.classList.add('is-revealed')
              revealObserver?.unobserve(entry.target)
            }
          })
        },
        { rootMargin: '0px 0px 80px 0px', threshold: 0.01 }
      )
      revealItems.forEach((el) => revealObserver?.observe(el))
    }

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
      window.removeEventListener('scroll', updateScrollMetrics)
      window.removeEventListener('resize', updateScrollMetrics)
      removeParallax?.()
      storyObserver.disconnect()
      revealObserver?.disconnect()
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
