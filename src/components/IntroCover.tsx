import { useEffect, useState } from "react"

const WORDS = ["systems", "code", "git"] as const

type Props = {
  introPinRef: React.RefObject<HTMLDivElement | null>
  wordIndex: number
}

export default function IntroCover({ introPinRef, wordIndex }: Props) {
  const [displayed, setDisplayed] = useState<string>(WORDS[0])
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const next = WORDS[Math.max(0, Math.min(WORDS.length - 1, wordIndex))]
    if (next === displayed) return
    setFading(true)
    const t = setTimeout(() => {
      setDisplayed(next)
      setFading(false)
    }, 150)
    return () => clearTimeout(t)
  }, [wordIndex, displayed])

  return (
    <div id="introPin" ref={introPinRef} style={{ position: "relative", height: "300vh", background: "#080808" }}>
      <section
        id="intro"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "#080808",
          color: "#f4f4f1",
        }}
      >
        <div id="introBg" aria-hidden="true" />
        <div id="introVignette" aria-hidden="true" />
        <div id="introGrain" aria-hidden="true" />
        <div
          style={{
            position: "relative",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            alignItems: "center",
            textAlign: "center",
            padding: "calc(3*var(--lead)) var(--edge) calc(0.75*var(--lead))",
          }}
        >
          <h1
            style={{
              font: "800 clamp(13px,1.25vw,17px)/1 var(--font-heading)",
              letterSpacing: ".26em",
              textTransform: "uppercase",
              color: "#f4f4f1",
              margin: 0,
            }}
          >
            Vivek Ambariya
          </h1>
          <p
            style={{
              font: "600 clamp(14px,1.5vw,20px)/1.4 var(--font-heading)",
              letterSpacing: ".005em",
              color: "rgba(244,244,241,.92)",
              margin: "14px 0 0",
              maxWidth: "46ch",
            }}
          >
            Full-stack developer&nbsp; —&nbsp; Node.js Developer
          </p>
          <p
            style={{
              font: "800 clamp(92px,22vw,300px)/0.82 var(--font-heading)",
              letterSpacing: "-0.05em",
              color: "#f4f4f1",
              margin: "clamp(8px,1.4vh,22px) 0 0",
              width: 976,
              height: 130,
              fontSize: 120,
            }}
          >
            <span
              id="introWord"
              style={{
                display: "inline-block",
                opacity: fading ? 0 : 1,
                transition: "opacity .16s ease-out",
              }}
            >
              {displayed}
            </span>
            <span style={{ color: "#ff4b3e" }}>.</span>
          </p>
        </div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "var(--edge)",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            font: "600 11px/1 var(--font-body)",
            letterSpacing: ".16em",
            textTransform: "uppercase",
            color: "rgba(244,244,241,.6)",
          }}
        >
          <span style={{ writingMode: "vertical-rl" }}>Scroll</span>
          <span style={{ display: "block", width: 2, height: 46, background: "rgba(244,244,241,.4)" }} />
        </div>
      </section>
    </div>
  )
}
