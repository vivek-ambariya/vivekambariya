"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { CSSProperties, ReactNode } from "react"
import gsap from "gsap"

export type CaseFaceKind = "terminal" | "barn" | "gallery" | "poster" | "clinic" | "mesh" | "foundry" | "sponsor"

export type CaseCard = {
  title: string
  category: string
  image?: string
  face: CaseFaceKind
  href?: string
}

export type CaseStackScrollProps = {
  cards?: CaseCard[]
  tagline?: [string, string]
  ctaLabel?: string
  ctaHref?: string
  countLabel?: string
  cursorLabel?: string
  height?: string
  className?: string
}

const DEFAULT_CARDS: CaseCard[] = [
  { title: "WORKIZO", category: "Marketplace · WebSockets", image: "/uploads/projects/workizo.webp", face: "terminal", href: "#workizo" },
  { title: "ReLoop", category: "B2B · Carbon-Aware Exchange", image: "/uploads/projects/reloop.webp", face: "sponsor", href: "#work" },
  { title: "PixelProof", category: "Computer Vision · Grad-CAM", image: "/uploads/projects/pixelproof.webp", face: "foundry", href: "#pixelproof" },
  { title: "Daily Brew", category: "AI Ops · Storefront", image: "/uploads/projects/daily-brew.webp", face: "gallery", href: "#work" },
  { title: "WORKIZO", category: "Real-Time · Dispatch Engine", image: "/uploads/projects/workizo.webp", face: "terminal", href: "#workizo" },
  { title: "ReLoop Exchange", category: "Dashboard · Carbon Exchange", image: "/uploads/projects/reloop-sell.webp", face: "sponsor", href: "#work" },
  { title: "free-llm-api-hub", category: "Open Source · Contributor", image: "/uploads/projects/free-llm-api-hub.webp", face: "mesh", href: "#work" },
  { title: "AIRINDEX", category: "Data · India AQI Map", image: "/uploads/projects/airindex.webp", face: "barn", href: "#work" },
  { title: "ReLoop Routing", category: "Batching · Multi-Stop Freight", image: "/uploads/projects/reloop-routing.webp", face: "sponsor", href: "#work" },
  { title: "BOXY", category: "Logistics · Multi-stop", image: "/uploads/projects/boxy.webp", face: "poster", href: "#work" },
  { title: "WORKIZO Portal", category: "Booking · Customer App", image: "/uploads/projects/workizo-portal.webp", face: "terminal", href: "#workizo" },
  { title: "AIRINDEX Dashboard", category: "Analytics · National Trend", image: "/uploads/projects/airindex-dashboard.webp", face: "barn", href: "#work" },
  { title: "ReLoop Grading", category: "Vision · Quality Rubric", image: "/uploads/projects/reloop-grading.webp", face: "sponsor", href: "#work" },
  { title: "Cattle Vision", category: "Telemetry · Dashboard", image: "/uploads/projects/cattle-vision.webp", face: "clinic", href: "#work" },
]

const FACE_W = 1280
const FACE_H = 800
const FALL = 1.6

export const slotOf = (k: number, roll: number, n: number) => ((((k - roll + FALL) % n) + n) % n) - FALL

export function cardPose(k: number, roll: number, hover: number, lift: number, n: number) {
  const s = slotOf(k, roll, n)
  let y: number
  let z: number
  let rot: number
  if (s >= 0) {
    y = -s * 0.15 - s * s * 0.003
    z = -s * 0.15
    rot = Math.min(s, 1) * 13
  } else {
    y = -s * 0.75
    z = -s * 0.04
    rot = 0
  }
  if (hover >= 0 && lift > 0) {
    if (k === hover) {
      rot *= 1 - lift
      y -= lift * 0.1
      z += lift * 0.08
    } else if (s < slotOf(hover, roll, n)) y += lift * 0.62
    else y -= lift * 0.05
  }
  const back = Math.min(13, n - FALL)
  const opacity = s < -1 ? Math.max(0, (s + FALL) / 0.6) : s > back - 1.5 ? Math.max(0, (back - s) / 1.5) : 1
  return { y, z, rot, opacity, slot: s }
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

function Nav({ logo, links, cta, dark }: { logo: ReactNode; links: string[]; cta?: string; dark?: boolean }) {
  return (
    <div className={"cs-nav" + (dark ? " cs-nav-dark" : "")}>
      <span className="cs-nav-logo">{logo}</span>
      <span className="cs-nav-links">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
      {cta && <span className="cs-nav-cta">{cta}</span>}
    </div>
  )
}

function Face({ kind }: { kind: CaseFaceKind }) {
  switch (kind) {
    case "terminal":
      return (
        <div className="cs-face cs-f-terminal">
          <Nav logo="workizo" links={["Customer", "Captain", "Admin", "Channels"]} cta="195 commits" dark />
          <div className="cs-f-terminal-in">
            <div className="cs-f-terminal-eye">
              <svg viewBox="0 0 13 9" width="230" height="160" aria-hidden="true">
                <path d="M4 0h5v1H4zM2 1h2v1H2zm7 0h2v1H9zM1 2h1v1H1zm10 0h1v1h-1zM0 3h1v3H0zm12 0h1v3h-1zM5 3h3v3H5zM1 6h1v1H1zm10 0h1v1h-1zM2 7h2v1H2zm7 0h2v1H9zM4 8h5v1H4z" />
              </svg>
            </div>
            <div className="cs-f-terminal-copy">
              <b>
                REAL-TIME
                <br />
                BOOKING
              </b>
              <p>Three role-gated portals synchronized over Django Channels — zero polling, instant dispatch.</p>
              <ul>
                <li>
                  <i>01</i>JWT role gate across three portals
                </li>
                <li>
                  <i>02</i>Aadhaar &amp; PAN OpenCV + EasyOCR
                </li>
                <li>
                  <i>03</i>Razorpay signature verification
                </li>
              </ul>
            </div>
          </div>
        </div>
      )
    case "poster":
      return (
        <div className="cs-face cs-f-poster">
          <Nav logo="boxy" links={["Dispatch", "Routes", "Live GPS"]} cta="Parcel Engine" />
          <div className="cs-f-poster-band">
            <b>
              <span className="cs-dot" />
              Multi-stop
              <br />
              parcel
              <br />
              delivery
            </b>
          </div>
          <p className="cs-f-poster-sub">Chained pickup and dropoff routing with real-time courier state transitions.</p>
        </div>
      )
    case "mesh":
      return (
        <div className="cs-face cs-f-mesh">
          <Nav
            logo={
              <span>
                DEVBRAIN<i>.</i>AI
              </span>
            }
            links={["AST Chunking", "Embeddings", "Semantic"]}
            cta="Code Search"
            dark
          />
          <b className="cs-f-mesh-h">
            Natural language
            <br />
            over <em>indexed</em>
            <br />
            repositories
            <span className="cs-caret" />
          </b>
          <div className="cs-f-mesh-grid" />
        </div>
      )
    case "barn":
      return (
        <div className="cs-face cs-f-barn">
          <Nav logo="CV" links={["Detection", "Tracking", "Alerts"]} cta="Live Feed" dark />
          <div className="cs-f-barn-cols">
            <span>
              Telemetry
              <br />
              Real-time
            </span>
            <span>
              Pipeline
              <br />
              Vision + ML
            </span>
            <span>
              Herd
              <br />
              Monitoring
            </span>
          </div>
          <b className="cs-f-barn-tag">
            AI Cattle
            <br />
            Dashboard
          </b>
          <p className="cs-f-barn-sub">Automated behavior &amp; movement tracking for dairy operations.</p>
        </div>
      )
    case "clinic":
      return (
        <div className="cs-face cs-f-clinic">
          <Nav logo={<span className="cs-ring" />} links={["Features", "Health", "Forecast"]} cta="ML Model" />
          <b className="cs-f-clinic-h">Milk Yield</b>
          <div className="cs-f-clinic-row">
            <p>Predictive health scoring and daily milk-yield forecasting from sensor &amp; feed telemetry.</p>
            <div className="cs-f-clinic-img" />
          </div>
        </div>
      )
    case "gallery":
      return (
        <div className="cs-face cs-f-gallery">
          <Nav logo="nomads café" links={["Menu", "Orders", "Kitchen", "Billing"]} dark />
          <div className="cs-f-gallery-row">
            <div className="cs-f-gallery-tile">
              <span className="cs-play" />
            </div>
            <div className="cs-f-gallery-disc" />
            <div className="cs-f-gallery-tile cs-f-gallery-round" />
          </div>
          <b className="cs-f-gallery-h">Order flow, table to kitchen.</b>
        </div>
      )
    case "foundry":
      return (
        <div className="cs-face cs-f-foundry">
          <div className="cs-f-foundry-top">
            <span className="cs-f-foundry-logo">
              <i />
              <i />
              ID
            </span>
            <span className="cs-f-foundry-name">
              Identity
              <br />
              Pipeline
            </span>
            <b>
              Automated Aadhaar &amp;
              <br />
              PAN verification,
              <br />
              zero manual review
            </b>
          </div>
          <div className="cs-f-foundry-img" />
        </div>
      )
    case "sponsor":
      return (
        <div className="cs-face cs-f-sponsor">
          <Nav logo={<span className="cs-f-sponsor-logo">▦ workizo pay</span>} links={["HMAC", "Parts", "PDF", "Email"]} cta="Verified" />
          <div className="cs-f-sponsor-row">
            <b>
              Server-verified
              <br />
              payments &amp; itemized
              <br />
              invoices
            </b>
            <div className="cs-f-sponsor-img" />
          </div>
        </div>
      )
  }
}

export default function CaseStackScroll({
  cards = DEFAULT_CARDS,
  tagline = ["Scroll or drag the stack.", "Hover a card to inspect."],
  ctaLabel = "All selected work",
  ctaHref = "#work",
  countLabel = "systems",
  cursorLabel = "View\nsystem",
  height = "90svh",
  className = "",
}: CaseStackScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const cursorRef = useRef<HTMLDivElement>(null)
  const state = useRef({ roll: 0, target: 0, hover: -1, lifts: [] as number[], ch: 300, cw: 480, front: 0 })
  const [front, setFront] = useState(0)
  const [hover, setHover] = useState(-1)
  const n = cards.length

  useIsoLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const st = state.current
    st.lifts = cards.map((_, i) => st.lifts[i] ?? 0)

    const size = () => {
      const w = root.clientWidth
      const h = root.clientHeight
      const narrow = w < 720
      st.cw = Math.min(narrow ? w * 0.84 : w * 0.46, (h * 0.62 * FACE_W) / FACE_H)
      st.ch = (st.cw * FACE_H) / FACE_W
      root.style.setProperty("--cs-cw", st.cw + "px")
      root.style.setProperty("--cs-ch", st.ch + "px")
      root.style.setProperty("--cs-k", String(st.cw / FACE_W))
    }

    const place = () => {
      for (let k = 0; k < n; k++) {
        const el = cardRefs.current[k]
        if (!el) continue
        const p = cardPose(k, st.roll, st.hover, st.hover >= 0 ? st.lifts[st.hover] : 0, n)
        el.style.transform =
          "translate3d(-50%," +
          (p.y * st.ch).toFixed(2) +
          "px," +
          (p.z * st.ch).toFixed(2) +
          "px) rotateX(" +
          (-p.rot).toFixed(2) +
          "deg)"
        el.style.opacity = p.opacity.toFixed(3)
        el.style.zIndex = String(Math.round(1000 - p.slot * 10))
        el.style.visibility = p.opacity <= 0 ? "hidden" : "visible"
        el.style.setProperty("--cs-shade", Math.min(0.22, Math.max(0, (p.slot - 3) * 0.025)).toFixed(3))
      }
    }

    const tick = () => {
      const ease = reduced() ? 1 : 0.085
      st.roll += (st.target - st.roll) * ease
      if (Math.abs(st.target - st.roll) < 0.0005) st.roll = st.target
      for (let k = 0; k < n; k++) {
        const goal = k === st.hover ? 1 : 0
        st.lifts[k] += (goal - st.lifts[k]) * (reduced() ? 1 : 0.12)
      }
      const f = ((Math.round(st.roll) % n) + n) % n
      if (f !== st.front) {
        st.front = f
        setFront(f)
      }
      place()
    }

    size()
    place()
    const ro = new ResizeObserver(() => {
      size()
      place()
    })
    ro.observe(root)
    gsap.ticker.add(tick)
    return () => {
      ro.disconnect()
      gsap.ticker.remove(tick)
    }
  }, [n, cards])

  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return
    const st = state.current
    let snap = 0
    let drag: { id: number; y: number; t: number; moved: boolean } | null = null

    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      e.preventDefault()
      const px = e.deltaMode === 1 ? d * 32 : d
      st.target += px / 420
      clearTimeout(snap)
      snap = window.setTimeout(() => {
        st.target = Math.round(st.target)
      }, 160)
    }
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return
      drag = { id: e.pointerId, y: e.clientY, t: st.target, moved: false }
    }
    const onMove = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      const d = drag.y - e.clientY
      if (!drag.moved && Math.abs(d) > 6) {
        drag.moved = true
        root.setPointerCapture(e.pointerId)
      }
      if (drag.moved) st.target = drag.t + d / (st.ch * 0.42)
    }
    const onUp = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return
      if (drag.moved) {
        st.target = Math.round(st.target)
        root.addEventListener("click", (c) => c.stopPropagation(), { capture: true, once: true })
      }
      drag = null
    }

    stage.addEventListener("wheel", onWheel, { passive: false })
    root.addEventListener("pointerdown", onDown)
    root.addEventListener("pointermove", onMove)
    root.addEventListener("pointerup", onUp)
    root.addEventListener("pointercancel", onUp)
    return () => {
      stage.removeEventListener("wheel", onWheel)
      root.removeEventListener("pointerdown", onDown)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerup", onUp)
      root.removeEventListener("pointercancel", onUp)
      clearTimeout(snap)
    }
  }, [n])

  useEffect(() => {
    const root = rootRef.current
    const cur = cursorRef.current
    if (!root || !cur) return
    const x = gsap.quickTo(cur, "x", { duration: reduced() ? 0 : 0.35, ease: "power3.out" })
    const y = gsap.quickTo(cur, "y", { duration: reduced() ? 0 : 0.35, ease: "power3.out" })
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const r = root.getBoundingClientRect()
      x(e.clientX - r.left)
      y(e.clientY - r.top)
    }
    root.addEventListener("pointermove", onMove)
    return () => root.removeEventListener("pointermove", onMove)
  }, [])

  const setLift = (k: number) => {
    state.current.hover = k
    setHover(k)
  }

  const go = (d: number) => {
    state.current.target = Math.round(state.current.target) + d
  }

  const shown = hover >= 0 ? hover : front
  const card = cards[shown]

  return (
    <section
      id="case-stack"
      aria-label="Systems stack"
      ref={rootRef}
      className={"cs-root" + (hover >= 0 ? " cs-lifting" : "") + (className ? " " + className : "")}
      style={{ "--cs-h": height } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault()
          go(1)
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault()
          go(-1)
        }
      }}
    >
      <style>{CSS}</style>

      <div id="csStage" className="cs-stage" ref={stageRef}>
        {cards.map((c, k) => (
          <button
            key={c.title}
            ref={(el) => {
              cardRefs.current[k] = el
            }}
            type="button"
            className={"cs-card" + (k === hover ? " cs-on" : "")}
            aria-label={c.title + ", " + c.category}
            tabIndex={k === front ? 0 : -1}
            onPointerEnter={(e) => e.pointerType === "mouse" && setLift(k)}
            onPointerLeave={(e) => e.pointerType === "mouse" && state.current.hover === k && setLift(-1)}
            onFocus={() => setLift(k)}
            onBlur={() => setLift(-1)}
            onClick={() => {
              if (hover !== k) return setLift(k)
              if (c.href) {
                const target = document.querySelector(c.href)
                target?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" })
              }
            }}
          >
            <span className="cs-card-in">
              {c.image ? <img src={c.image} alt={c.title} draggable={false} /> : <Face kind={c.face} />}
            </span>
          </button>
        ))}
      </div>

      <div className="cs-label cs-left" aria-live="polite">
        <span className="cs-mono" style={{ color: "#ff4b3e" }}>
          {hover >= 0 ? card?.category : shown + 1 + "\\" + n}
        </span>
        <span className="cs-big">{hover >= 0 ? card?.title : card?.category}</span>
      </div>
      <div className="cs-label cs-right">
        <span className="cs-big">
          {n} {countLabel}
        </span>
      </div>
      <div className="cs-mono cs-tag">
        {tagline[0]}
        <br />
        {tagline[1]}
      </div>
      <a className="cs-mono cs-cta" href={ctaHref}>
        <span aria-hidden="true">↳</span> {ctaLabel}
      </a>

      <div ref={cursorRef} className="cs-cursor" aria-hidden="true">
        <span>
          {cursorLabel.split("\n").map((line, idx) => (
            <span key={idx} style={{ display: "contents" }}>
              {idx > 0 && <br />}
              {line}
            </span>
          ))}
          <svg viewBox="0 0 12 12" width="12" height="12">
            <path d="M2 1l9 5-4 1-2 4z" fill="currentColor" />
          </svg>
        </span>
      </div>
    </section>
  )
}

const CSS = `
.cs-root{position:relative;height:var(--cs-h,90svh);min-height:460px;width:100%;overflow:hidden;background:var(--color-bg,#080808);color:var(--color-text,#f4f4f1);font-family:"Inter Tight",var(--font-body),ui-sans-serif,system-ui,sans-serif;container:cs/inline-size;user-select:none;-webkit-user-select:none;border-top:2px solid var(--rule)}
.cs-root img{max-width:none}
.cs-stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 0%;touch-action:pan-x}
.cs-card{position:absolute;left:50%;top:86%;width:var(--cs-cw);height:var(--cs-ch);margin-top:calc(var(--cs-ch) / -2);padding:0;border:0;background:#111;cursor:pointer;transform-origin:50% 50%;backface-visibility:hidden;will-change:transform;outline:none;box-shadow:0 -1px 0 rgb(0 0 0 / .16),0 22px 48px -20px rgb(0 0 0 / .65)}
.cs-card::after{content:"";position:absolute;inset:0;background:#000;opacity:var(--cs-shade,0);pointer-events:none;transition:opacity .2s}
.cs-card:focus-visible{outline:2px solid var(--color-accent,#ff4b3e);outline-offset:4px}
.cs-card-in{position:absolute;inset:0;overflow:hidden;display:block}
.cs-card-in img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.cs-root.cs-lifting .cs-card.cs-on{cursor:none}
.cs-label{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.35rem;pointer-events:none;z-index:20}
.cs-left{left:var(--edge,clamp(18px,2.6vw,40px))}
.cs-right{right:var(--edge,clamp(18px,2.6vw,40px));text-align:right}
.cs-big{font-size:clamp(15px,1.35cqw,22px);font-weight:600;letter-spacing:-.01em;line-height:1.1}
.cs-mono{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:clamp(10px,.72cqw,11.5px);letter-spacing:.06em;text-transform:uppercase;line-height:1.45;color:var(--muted,rgba(244,244,241,.68))}
.cs-tag{position:absolute;left:var(--edge,clamp(18px,2.6vw,40px));bottom:clamp(18px,2.6cqw,34px);z-index:20;pointer-events:none}
.cs-cta{position:absolute;right:var(--edge,clamp(18px,2.6vw,40px));bottom:clamp(16px,2.4cqw,30px);z-index:20;color:var(--color-text,#f4f4f1);text-decoration:none;padding:.55em .95em;background:color-mix(in srgb,var(--color-text,#f4f4f1) 9%,transparent);border:1px solid var(--rule);border-radius:999px;transition:background-color .2s,border-color .2s}
.cs-cta:hover{background:#ff4b3e!important;color:#f4f4f1!important;border-color:#ff4b3e!important}
.cs-cursor{position:absolute;left:0;top:0;z-index:30;pointer-events:none;width:0;height:0}
.cs-cursor>span{position:absolute;left:-38px;top:-38px;width:76px;height:76px;border-radius:50%;background:#f4f4f1;color:#080808;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:9px;letter-spacing:.06em;text-transform:uppercase;text-align:center;line-height:1.2;padding:0 12px;transform:scale(0);transition:transform .35s cubic-bezier(.2,.8,.2,1);box-shadow:0 10px 30px -10px rgba(244,244,241,.35)}
.cs-root.cs-lifting .cs-cursor>span{transform:scale(1)}
@media (hover: none){.cs-cursor{display:none}}
.cs-face{position:absolute;left:0;top:0;width:1280px;height:800px;transform:scale(var(--cs-k,.4));transform-origin:0 0;overflow:hidden;text-align:left;font-family:"Inter Tight",ui-sans-serif,system-ui,sans-serif;color:#0d0d0d;background:#fff}
.cs-face b{font-weight:500}
.cs-nav{position:absolute;left:0;right:0;top:0;height:64px;display:flex;align-items:center;gap:40px;padding:0 40px;font-size:17px;border-bottom:1px solid rgb(0 0 0 / .08);background:inherit;z-index:2}
.cs-nav-dark{color:#f2f2f2;border-color:rgb(255 255 255 / .1)}
.cs-nav-logo{font-weight:700;font-size:22px;letter-spacing:-.02em;display:flex;align-items:center}
.cs-nav-links{display:flex;gap:30px;margin:0 auto;opacity:.75}
.cs-nav-cta{padding:10px 18px;border-radius:6px;background:#2448ff;color:#fff;font-size:15px}
.cs-nav-dark .cs-nav-cta{background:#fff;color:#000}
.cs-f-terminal{background:#f4f4f1;padding:18px}
.cs-f-terminal .cs-nav{position:relative;background:#0d0d0d;font-family:"JetBrains Mono",monospace;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
.cs-f-terminal-in{position:absolute;left:18px;right:18px;top:82px;bottom:18px;display:grid;grid-template-columns:1fr 1fr;background:#f4f4f1}
.cs-f-terminal-eye{display:flex;align-items:center;justify-content:center;background:#f4f4f1}
.cs-f-terminal-eye svg{shape-rendering:crispEdges}
.cs-f-terminal-eye path{fill:#0d0d0d}
.cs-f-terminal-copy{background:#0d0d0d;color:#f3f3f3;padding:56px 48px;font-family:"JetBrains Mono",monospace}
.cs-f-terminal-copy b{display:block;font-size:60px;line-height:.98;font-weight:700;letter-spacing:.02em}
.cs-f-terminal-copy p{font-size:17px;line-height:1.5;opacity:.75;margin:28px 0 30px;max-width:460px}
.cs-f-terminal-copy ul{list-style:none;margin:0;padding:0;font-size:14px;text-transform:uppercase;letter-spacing:.04em}
.cs-f-terminal-copy li{border-top:1px solid rgb(255 255 255 / .15);padding:12px 0;display:flex;gap:24px}
.cs-f-terminal-copy i{font-style:normal;opacity:.5}
.cs-f-barn{background:radial-gradient(120% 90% at 30% 20%,#9a6a2c,#5a3812 60%,#3a230b);color:#f5e9d6}
.cs-f-barn::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(97deg,rgb(0 0 0 / .1) 0 2px,transparent 2px 7px),repeating-linear-gradient(8deg,rgb(255 220 160 / .06) 0 1px,transparent 1px 5px)}
.cs-f-barn .cs-nav{background:transparent}
.cs-f-barn-cols{position:absolute;left:40px;right:40px;top:110px;display:flex;gap:120px;font-size:16px;line-height:1.4;opacity:.85}
.cs-f-barn-tag{position:absolute;left:40px;top:250px;background:#f4f4f1;color:#080808;font-size:104px;line-height:.95;padding:14px 26px 22px;font-weight:600;letter-spacing:-.03em}
.cs-f-barn-sub{position:absolute;left:44px;bottom:60px;font-size:22px;margin:0}
.cs-f-gallery{background:#0d0d0d;color:#eee}
.cs-f-gallery-row{position:absolute;left:40px;right:40px;top:100px;height:430px;display:grid;grid-template-columns:1.1fr .8fr 1fr;gap:28px;align-items:center}
.cs-f-gallery-tile{height:100%;border-radius:22px;background:linear-gradient(135deg,#2b221e,#191412);position:relative;border:1px solid rgba(244,244,241,.12)}
.cs-f-gallery-round{border-radius:50%;height:88%;background:radial-gradient(circle at 35% 35%,#f4f4f1,#4a4a48)}
.cs-f-gallery-disc{width:220px;height:220px;justify-self:center;border-radius:50%;background:radial-gradient(circle,#f4f4f1 0 28%,#241d1b 29% 100%);box-shadow:0 0 0 18px #1c1c1c}
.cs-play{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px;border-radius:50%;background:#fff}
.cs-play::after{content:"";position:absolute;left:34px;top:26px;border-left:24px solid #0d0d0d;border-top:16px solid transparent;border-bottom:16px solid transparent}
.cs-f-gallery-h{position:absolute;left:40px;bottom:64px;font-size:60px;letter-spacing:-.03em;line-height:1}
.cs-f-poster{background:#fff}
.cs-f-poster .cs-nav-cta{background:#0d0d0d}
.cs-f-poster-band{position:absolute;left:0;right:0;top:64px;height:520px;background:#101010;padding:52px 40px}
.cs-f-poster-band b{display:block;font-size:108px;line-height:.92;font-weight:700;letter-spacing:-.04em;color:#f4f4f1}
.cs-dot{display:inline-block;width:54px;height:54px;border-radius:50%;background:#f4f4f1;margin-right:24px;vertical-align:.05em}
.cs-f-poster-sub{position:absolute;left:40px;bottom:72px;margin:0;font-size:28px;max-width:760px;letter-spacing:-.01em}
.cs-f-clinic{background:#f6f7fb}
.cs-f-clinic .cs-nav{background:#f6f7fb}
.cs-ring{width:30px;height:30px;border-radius:50%;border:5px solid #0d0d0d;border-right-color:transparent}
.cs-f-clinic-h{position:absolute;left:30px;top:96px;font-size:200px;line-height:.9;letter-spacing:-.06em;font-weight:600}
.cs-f-clinic-row{position:absolute;left:40px;right:40px;bottom:40px;height:280px;display:grid;grid-template-columns:1fr 1.3fr;gap:40px;align-items:end}
.cs-f-clinic-row p{font-size:26px;line-height:1.3;margin:0;max-width:440px}
.cs-f-clinic-img{height:100%;border-radius:18px;background:linear-gradient(135deg,#1d232a,#415163)}
.cs-f-mesh{background:#0a1210;color:#e9f2ee}
.cs-f-mesh .cs-nav i{color:#2df59a;font-style:normal}
.cs-f-mesh .cs-nav-cta{background:#2df59a;color:#062b19}
.cs-f-mesh-h{position:absolute;left:40px;top:190px;font-family:"JetBrains Mono",monospace;font-weight:500;font-size:80px;line-height:1.02;letter-spacing:-.04em;z-index:1}
.cs-f-mesh-h em{font-style:normal;color:#2df59a}
.cs-caret{display:inline-block;width:.45em;height:.8em;background:#2df59a;margin-left:.15em;vertical-align:-.05em}
.cs-f-mesh-grid{position:absolute;inset:64px 0 0;background:linear-gradient(rgb(45 245 154 / .07) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,rgb(45 245 154 / .07) 1px,transparent 1px) 0 0/48px 48px}
.cs-f-foundry{background:#fff}
.cs-f-foundry-top{position:absolute;left:0;right:0;top:0;height:300px;display:grid;grid-template-columns:auto 1fr 1.25fr;gap:36px;align-items:center;padding:0 48px;border-bottom:1px solid #e6e6e6}
.cs-f-foundry-logo{position:relative;font-size:100px;font-weight:300;letter-spacing:-.06em;display:flex;align-items:center}
.cs-f-foundry-logo i{position:absolute;left:-14px;right:-14px;height:4px;background:#0d0d0d;top:44%}
.cs-f-foundry-logo i+i{top:62%}
.cs-f-foundry-name{font-size:20px;line-height:1.15}
.cs-f-foundry-top b{font-size:52px;line-height:1.02;letter-spacing:-.03em}
.cs-f-foundry-img{position:absolute;left:0;right:0;top:300px;bottom:0;background:linear-gradient(135deg,#18181b,#3f3f46)}
.cs-f-sponsor{background:#f4f4f2}
.cs-f-sponsor .cs-nav{background:#fff}
.cs-f-sponsor .cs-nav-cta{background:#080808}
.cs-f-sponsor-row{position:absolute;left:40px;right:40px;top:120px;bottom:40px;display:grid;grid-template-columns:1fr 1.1fr;gap:40px}
.cs-f-sponsor-row b{font-size:62px;line-height:1.02;letter-spacing:-.035em;padding-top:30px}
.cs-f-sponsor-img{border-radius:20px;background:linear-gradient(135deg,#1a1615,#403636)}
.cs-f-sponsor-logo{font-size:20px}
@container cs (max-width: 720px){
  .cs-stage{top:64px;bottom:72px;overflow:hidden}
  .cs-card{top:82%}
  .cs-label{top:clamp(16px,4cqw,28px);transform:none}
  .cs-big{font-size:15px}
}
@media (prefers-reduced-motion: reduce){
  .cs-cursor>span,.cs-card::after,.cs-cta{transition:none}
}
`
