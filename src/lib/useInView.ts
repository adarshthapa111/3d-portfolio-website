import { useEffect, useState, type RefObject } from 'react'

interface Options {
  /** Stop watching after the first time the element is seen. */
  once?: boolean
  rootMargin?: string
}

/**
 * True while the element is on screen. Used to reveal content as you climb,
 * and to pause decorative animation (flags, mandalas) when it is off screen.
 */
export function useInView(ref: RefObject<Element | null>, { once = false, rootMargin = '0px' }: Options = {}) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, once, rootMargin])

  return inView
}
