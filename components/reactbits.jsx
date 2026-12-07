'use client'

// Utilitaires maison : apparition des sections au scroll.
// Les vrais composants React Bits sont dans components/<Nom>.jsx (installés via shadcn).
import { useEffect, useRef, useState } from 'react'

export function useInView(opts = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, opts)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen]
}

export function FadeContent({ children, id, className = '' }) {
  const [ref, seen] = useInView()
  return <section id={id} ref={ref} className={'rv ' + (seen ? 'on ' : '') + className}>{children}</section>
}
