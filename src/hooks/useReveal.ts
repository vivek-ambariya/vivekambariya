import { useEffect, useRef, useState } from "react"

export function useReveal(delayMs = 0) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || !("IntersectionObserver" in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (delayMs > 0) {
            setTimeout(() => setVisible(true), delayMs)
          } else {
            setVisible(true)
          }
          io.disconnect()
        }
      },
      { threshold: 0.14 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delayMs])

  return { ref, visible }
}
