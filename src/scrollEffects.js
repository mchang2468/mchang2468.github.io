import { useEffect } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Scroll animations, re-run on every page change:
// 1. Elements marked data-reveal fade and rise into place as they enter the screen.
//    Items that arrive together are staggered slightly.
// 2. On the home page, the hero photo drifts slower than the page (parallax)
//    and the name block lifts and fades as you scroll past it.
export function useScrollEffects(pathname) {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return

    document.documentElement.classList.add('reveal-ready')

    // --- Reveal on scroll ---
    // Wait for the loading screen to clear so the first reveals are actually seen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, k) => {
            e.target.style.transitionDelay = `${Math.min(k, 6) * 80}ms`
            e.target.classList.add('is-visible')
            observer.unobserve(e.target)
          })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )
    const startReveals = () =>
      document
        .querySelectorAll('[data-reveal]:not(.is-visible)')
        .forEach((t) => observer.observe(t))
    const stillLoading = document.documentElement.classList.contains('is-loading')
    if (stillLoading) window.addEventListener('loader:done', startReveals, { once: true })
    else startReveals()

    // --- Hero parallax (home page only) ---
    const hero = document.querySelector('.hero')
    const media = document.querySelector('.hero__media')
    const content = document.querySelector('.hero__content')
    let frame = 0

    const update = () => {
      frame = 0
      if (!hero || !media || !content) return
      const h = hero.offsetHeight
      const y = Math.min(window.scrollY, h)
      const p = y / h
      media.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 + p * 0.06})`
      content.style.transform = `translate3d(0, ${y * -0.15}px, 0)`
      content.style.opacity = String(Math.max(0, 1 - p * 1.4))
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    if (hero && media && content) {
      window.addEventListener('scroll', onScroll, { passive: true })
      update()
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('loader:done', startReveals)
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])
}
