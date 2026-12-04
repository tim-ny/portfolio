export function usePortfolioEffects() {
  onMounted(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // cursor glow
    const onPointerMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    // year
    const yr = document.getElementById('yr')
    if (yr) yr.textContent = String(new Date().getFullYear())

    // career dots light up
    const items = document.querySelectorAll<HTMLElement>('.story-item')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((x) => {
          x.target.classList.toggle('in', x.isIntersecting || x.boundingClientRect.top < 0)
        })
      },
      { rootMargin: '0px 0px -45% 0px' }
    )
    items.forEach((i) => io.observe(i))

    // active nav
    const sections = document.querySelectorAll<HTMLElement>('main section[id]')
    const navLinks = document.querySelectorAll<HTMLAnchorElement>('.topnav a, .mbar a')
    const nio = new IntersectionObserver(
      (entries) => {
        entries.forEach((x) => {
          if (x.isIntersecting) {
            navLinks.forEach((a) => a.classList.toggle('on', a.hash === `#${x.target.id}`))
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => nio.observe(s))

    // subtle parallax
    if (!reduce) {
      const parallaxEls = document.querySelectorAll<HTMLElement>('[data-speed]')
      let tick = false
      const frame = () => {
        tick = false
        parallaxEls.forEach((el) => {
          el.style.transform = `translate3d(0, ${-window.scrollY * Number(el.dataset.speed)}px, 0)`
        })
      }
      const onScroll = () => {
        if (!tick) {
          tick = true
          requestAnimationFrame(frame)
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      frame()

      onBeforeUnmount(() => {
        window.removeEventListener('scroll', onScroll)
      })
    }

    onBeforeUnmount(() => {
      window.removeEventListener('pointermove', onPointerMove)
      io.disconnect()
      nio.disconnect()
    })
  })
}
