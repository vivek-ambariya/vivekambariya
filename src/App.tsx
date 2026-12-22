import { useEffect, useRef, useState } from "react"
import { Analytics } from "@vercel/analytics/react"
import SmokeEntryGate from "@/components/ui/smoke-entry-gate"
import Navbar from "@/components/Navbar"
import IntroCover from "@/components/IntroCover"
import HeroSection from "@/components/HeroSection"
import StatsAndClaim from "@/components/StatsAndClaim"
import WorkizoShowcase from "@/components/WorkizoShowcase"
import PixelProofShowcase from "@/components/PixelProofShowcase"
import SelectedWork from "@/components/SelectedWork"
import SkillsAndBackground from "@/components/SkillsAndBackground"
import CaseStackScroll from "@/components/ui/case-stack-scroll"
import ContactFooter from "@/components/ContactFooter"
import { useHeavyScroll } from "@/hooks/useHeavyScroll"

export default function App() {
  const [gated, setGated] = useState(true)
  const [progressPct, setProgressPct] = useState(0)
  const [navSolid, setNavSolid] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)
  const [wkStage, setWkStage] = useState(0)
  const [wkProgress, setWkProgress] = useState(0)
  const [ppStage, setPpStage] = useState(0)
  const [ppProgress, setPpProgress] = useState(0)
  const [narrow, setNarrow] = useState(false)

  const introPinRef = useRef<HTMLDivElement | null>(null)
  const wkPinRef = useRef<HTMLDivElement | null>(null)
  const ppPinRef = useRef<HTMLDivElement | null>(null)

  useHeavyScroll(!gated, introPinRef)

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0

    const update = () => {
      raf = 0
      const isNarrow = window.innerWidth < 760 || reduced
      setNarrow(isNarrow)

      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setProgressPct(max > 0 ? Math.min(1, window.scrollY / max) * 100 : 0)

      const introPin = introPinRef.current
      if (introPin) {
        const solidThreshold = isNarrow
          ? Math.max(60, introPin.offsetHeight - 90)
          : introPin.offsetHeight + window.innerHeight * 0.72
        setNavSolid(window.scrollY > solidThreshold)
        if (!isNarrow) {
          const ir = introPin.getBoundingClientRect()
          const ispan = introPin.offsetHeight - window.innerHeight
          const ip = Math.max(0, Math.min(0.999, -ir.top / (ispan || 1)))
          setWordIndex(Math.floor(ip * 3))
        }
      }

      const wkPin = wkPinRef.current
      if (wkPin && !isNarrow) {
        const r = wkPin.getBoundingClientRect()
        const span = wkPin.offsetHeight - window.innerHeight
        const p = Math.max(0, Math.min(1, -r.top / (span || 1)))
        setWkProgress(p)
        setWkStage(Math.min(4, Math.floor(p * 5.0001)))
      }

      const ppPin = ppPinRef.current
      if (ppPin && !isNarrow) {
        const r = ppPin.getBoundingClientRect()
        const span = ppPin.offsetHeight - window.innerHeight
        const p = Math.max(0, Math.min(1, -r.top / (span || 1)))
        setPpProgress(p)
        setPpStage(Math.min(4, Math.floor(p * 5.0001)))
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <a
        href="#hero"
        style={{
          position: "absolute",
          left: -9999,
          top: 0,
          padding: "10px 14px",
          background: "var(--color-accent)",
          color: "#080808",
          font: "600 13px/1 var(--font-body)",
          zIndex: 99,
        }}
      >
        Skip to content
      </a>

      {gated && <SmokeEntryGate onEnter={() => setGated(false)} />}

      <Navbar progressPct={progressPct} solid={navSolid} />
      <IntroCover introPinRef={introPinRef} wordIndex={wordIndex} />
      <HeroSection />
      <StatsAndClaim />

      <main id="workizo" style={{ maxWidth: 1520, margin: "0 auto", padding: "0 var(--edge)" }}>
        <WorkizoShowcase pinRef={wkPinRef} stage={wkStage} progress={wkProgress} narrow={narrow} />
        <PixelProofShowcase pinRef={ppPinRef} stage={ppStage} progress={ppProgress} narrow={narrow} />
        <SelectedWork />
        <SkillsAndBackground />
      </main>

      <CaseStackScroll />
      <ContactFooter />
      <Analytics />
    </>
  )
}
