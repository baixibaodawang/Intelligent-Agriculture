const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function installReveal(app) {
  const observer =
    typeof IntersectionObserver === 'undefined' || prefersReducedMotion()
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            })
          },
          { threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
        )

  app.directive('reveal', {
    mounted(el, binding) {
      const direction = binding.value || 'up'
      el.classList.add('reveal-item', `reveal-${direction}`)
      if (!observer) {
        el.classList.add('is-visible')
        return
      }
      observer.observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
}
