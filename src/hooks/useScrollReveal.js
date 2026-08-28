import { useEffect, useRef } from 'react'

/**
 * Attach the returned ref to an element with the `reveal` utility class.
 * When the element scrolls into view, `is-visible` is added and it fades
 * up. Honors prefers-reduced-motion (the CSS makes it appear instantly).
 *
 * @param {Object} [options]
 * @param {number} [options.threshold=0.15] IntersectionObserver threshold.
 * @param {boolean} [options.once=true] Reveal only the first time.
 */
export function useScrollReveal({ threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // If IntersectionObserver is unavailable, just show the element.
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return ref
}
