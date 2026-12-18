import { useEffect, useRef, useState } from 'react'

const DURATION = 1400

/** "16,000+" → { prefix: '', n: 16000, suffix: '+' }. Null when there is nothing to count ("1m 6s"). */
function parse(value: string) {
  const m = value.match(/^(\D*)(\d[\d,]*)(\D*)$/)
  if (!m) return null
  return { prefix: m[1], n: Number(m[2].replace(/,/g, '')), commas: m[2].includes(','), suffix: m[3] }
}

/**
 * A number that counts up from zero the first time it scrolls into view.
 *
 * The page is rendered ahead of time with the final value, and that is what search
 * engines, screen readers and anyone without JavaScript get. Only a number that is
 * still below the fold when the page wakes up is reset to zero and counted, so a
 * number already on screen never jumps. Reduced-motion settings skip it entirely.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [text, setText] = useState(value)

  useEffect(() => {
    const el = ref.current
    const parsed = parse(value)
    if (!el || !parsed || parsed.n < 10) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    const show = (n: number) =>
      `${parsed.prefix}${parsed.commas ? Math.round(n).toLocaleString('en-US') : Math.round(n)}${parsed.suffix}`

    setText(show(0))
    let frame = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION)
          const eased = 1 - Math.pow(1 - t, 4) // fast at first, settling gently on the value
          setText(t < 1 ? show(parsed.n * eased) : value)
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      setText(value)
    }
  }, [value])

  return <span ref={ref}>{text}</span>
}
