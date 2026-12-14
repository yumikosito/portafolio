import { useEffect, useRef, useState } from 'react'

/** true mientras el elemento está visible en pantalla (reemplaza a react-on-screen) */
export const useInView = <T extends Element>() => {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, inView] as const
}
