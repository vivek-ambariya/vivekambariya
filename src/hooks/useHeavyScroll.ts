import { useEffect } from "react"

export function useHeavyScroll(enabled: boolean, introPinRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    if (!enabled) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    let curY = window.scrollY
    let tgtY = curY
    let wRaf = 0
    let animating = false

    const stepScroll = () => {
      const diff = tgtY - curY
      if (Math.abs(diff) < 0.6) {
        curY = tgtY
        window.scrollTo({ top: curY, behavior: "instant" })
        wRaf = 0
        animating = false
        return
      }
      curY += diff * 0.085
      window.scrollTo({ top: curY, behavior: "instant" })
      wRaf = requestAnimationFrame(stepScroll)
    }

    const onWheel = (e: WheelEvent) => {
      const target = e.target as HTMLElement | null
      if (e.ctrlKey || target?.closest?.("#csStage") || target?.closest?.("#smokeGate")) return
      e.preventDefault()

      const dy = (e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY) * 0.45
      const maxY = document.documentElement.scrollHeight - window.innerHeight
      tgtY = Math.max(0, Math.min(maxY, tgtY + dy))

      const introPin = introPinRef.current
      if (introPin) {
        const introEnd = introPin.offsetHeight - window.innerHeight
        const heroTop = introPin.offsetHeight
        if (dy > 0 && tgtY > introEnd + 24 && tgtY < heroTop) tgtY = heroTop
        else if (dy < 0 && tgtY < heroTop - 24 && tgtY > introEnd) tgtY = introEnd
      }

      if (!animating) {
        curY = window.scrollY
        animating = true
      }
      if (!wRaf) wRaf = requestAnimationFrame(stepScroll)
    }

    const onScroll = () => {
      if (!animating) {
        curY = window.scrollY
        tgtY = curY
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("scroll", onScroll)
      if (wRaf) cancelAnimationFrame(wRaf)
    }
  }, [enabled, introPinRef])
}
