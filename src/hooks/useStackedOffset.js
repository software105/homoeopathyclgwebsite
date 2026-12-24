import { useEffect, useState } from 'react'

// Measures the combined height of a stack of fixed elements (by id) so another
// fixed element can sit flush beneath them. Elements in the stack can animate
// their own height (e.g. the navbar shrinks its padding on scroll), so this
// keeps re-measuring for a beat after scroll/transition events instead of
// trusting a single read.
export const useStackedOffset = (ids) => {
  const [offset, setOffset] = useState(0)
  const key = ids.join(',')

  useEffect(() => {
    const elements = key.split(',').filter(Boolean).map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return

    const measure = () => {
      const total = elements.reduce((sum, el) => sum + el.getBoundingClientRect().height, 0)
      setOffset(total)
    }
    measure()

    const observer = new ResizeObserver(measure)
    elements.forEach((el) => observer.observe(el, { box: 'border-box' }))

    let frame = null
    let until = 0
    const pump = () => {
      measure()
      frame = performance.now() < until ? requestAnimationFrame(pump) : null
    }
    const follow = () => {
      until = performance.now() + 400 // covers the navbar's 300ms transition
      if (frame === null) frame = requestAnimationFrame(pump)
    }

    window.addEventListener('resize', measure)
    window.addEventListener('scroll', follow, { passive: true })
    elements.forEach((el) => el.addEventListener('transitionrun', follow))
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', follow)
      elements.forEach((el) => el.removeEventListener('transitionrun', follow))
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [key])

  return offset
}
