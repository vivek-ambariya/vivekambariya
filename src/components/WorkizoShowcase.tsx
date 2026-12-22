import { WORKIZO_DETAILS, WORKIZO_STEPS, WORKIZO_SYSTEMS } from "@/data/portfolio"
import { useReveal } from "@/hooks/useReveal"

type Props = {
  pinRef: React.RefObject<HTMLDivElement | null>
  stage: number
  progress: number
  narrow: boolean
}

function DetailRow({ label, text, delay }: { label: string; text: string; delay: number }) {
  const { ref, visible } = useReveal(delay)
  return (
    <div
      ref={ref}
      className={`reveal-item ${visible ? "is-visible" : ""}`}
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "8px 40px",
        padding: "18px 0",
        borderBottom: "1px solid var(--rule)",
      }}
    >
      <p
        style={{
          flex: "0 0 190px",
          font: "600 12.5px/24px var(--font-body)",
          letterSpacing: ".07em",
          textTransform: "uppercase",
          color: "var(--muted)",
          margin: 0,
        }}
      >
        {label}
      </p>
      <p
        style={{
          flex: "1 1 340px",
          font: "400 16px/24px var(--font-body)",
          color: "var(--ink2)",
          margin: 0,
          maxWidth: "56ch",
        }}
      >
        {text}
      </p>
    </div>
  )
}

export default function WorkizoShowcase({ pinRef, stage, progress, narrow }: Props) {
  const beat = WORKIZO_STEPS[Math.max(0, Math.min(WORKIZO_STEPS.length - 1, stage))]
  const linksReveal = useReveal(165)

  return (
    <>
      <div id="wkPin" ref={pinRef} style={{ position: "relative", height: narrow ? "auto" : "360vh" }}>
        <div
          id="wkStick"
          style={{
            position: narrow ? "relative" : "sticky",
            top: narrow ? "auto" : 76,
            padding: "8px 0 16px",
          }}
        >
          <section aria-labelledby="h-wk" style={{ padding: "10px 0 16px" }}>
            <p
              style={{
                font: "600 12px/14px var(--font-body)",
                letterSpacing: ".08em",
                textTransform: "uppercase",
                color: "var(--k)",
                margin: "0 0 8px",
              }}
            >
              Flagship — chapter 01
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: "10px 28px",
              }}
            >
              <h2
                id="h-wk"
                style={{
                  font: "800 clamp(38px,5.6vw,78px)/0.95 var(--font-heading)",
                  letterSpacing: "-0.04em",
                  margin: "0 0 0 -0.04em",
                }}
              >
                WORKIZO
              </h2>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 14px",
                  font: "600 12px/16px var(--font-body)",
                  letterSpacing: ".07em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                }}
              >
                <span style={{ color: "var(--color-text)" }}>195 commits</span>
                <span>·</span>
                <span style={{ color: "var(--color-text)" }}>Lead developer &amp; team lead</span>
                <span>·</span>
                <span>React</span>
                <span>·</span>
                <span>Django REST Framework</span>
                <span>·</span>
                <span>Django Channels</span>
                <span>·</span>
                <span>MySQL</span>
              </div>
            </div>
            <p
              style={{
                font: "500 clamp(15px,1.5vw,19px)/1.4 var(--font-body)",
                letterSpacing: "-0.01em",
                maxWidth: "58ch",
                margin: "10px 0 0",
                color: "var(--ink2)",
              }}
            >
              Real-time home-services marketplace connecting customers with verified professionals — electricians,
              plumbers, carpenters, AC technicians.
            </p>
          </section>

          <div
            className="wk-cols"
            style={{
              borderTop: "2px solid var(--rule)",
              display: "flex",
              flexWrap: "wrap",
              gap: "calc(1.2*var(--lead)) clamp(28px,5vw,72px)",
              paddingTop: "calc(0.8*var(--lead))",
            }}
          >
            <div style={{ flex: "1 1 240px", maxWidth: 330 }}>
              <p
                style={{
                  font: "600 12.5px/14px var(--font-body)",
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  margin: "0 0 18px",
                }}
              >
                One booking, end to end
              </p>
              <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column" }}>
                {WORKIZO_STEPS.map((s, idx) => {
                  const done = narrow || idx <= stage
                  const hot = narrow || idx === stage
                  return (
                    <li
                      key={s.num}
                      data-wk-step={idx}
                      style={{
                        display: "flex",
                        gap: 14,
                        padding: "11px 0",
                        borderTop: "1px solid var(--rule)",
                        borderBottom: idx === WORKIZO_STEPS.length - 1 ? "1px solid var(--rule)" : undefined,
                      }}
                    >
                      <span
                        style={{
                          font: "700 12px/18px var(--font-heading)",
                          color: done ? "#ff4b3e" : "var(--muted)",
                          fontFeatureSettings: "'tnum' 1",
                          flex: "none",
                          width: 22,
                        }}
                      >
                        {s.num}
                      </span>
                      <span
                        style={{
                          font: "600 15.5px/18px var(--font-body)",
                          letterSpacing: "-0.005em",
                          color: hot ? "var(--color-text)" : "var(--muted)",
                          opacity: hot ? 1 : 0.65,
                        }}
                      >
                        {s.label}
                      </span>
                    </li>
                  )
                })}
              </ol>
              <p
                id="wkCaption"
                style={{
                  font: "400 15px/24px var(--font-body)",
                  color: "var(--ink2)",
                  margin: "22px 0 0",
                  maxWidth: "34ch",
                  minHeight: 120,
                }}
              >
                {beat.caption}
              </p>
            </div>

            <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: "calc(1*var(--lead))" }}>
              <div>
                <div style={{ position: "relative", height: 3, background: "var(--rule)", margin: "0 0 14px" }}>
                  <div
                    id="wkFill"
                    style={{
                      position: "absolute",
                      inset: "0 auto 0 0",
                      width: narrow ? "100%" : `${Math.max(8, progress * 100).toFixed(1)}%`,
                      background: "#ff4b3e",
                    }}
                  />
                </div>
                <div
                  className="wk-strip"
                  style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 8 }}
                >
                  {WORKIZO_STEPS.map((s, idx) => {
                    const done = narrow || idx <= stage
                    const hot = narrow || idx === stage
                    return (
                      <div key={s.num} style={{ minWidth: 0, opacity: done ? 1 : 0.6 }}>
                        <div
                          style={{
                            width: 11,
                            height: 11,
                            background: done ? "var(--color-accent)" : "var(--rule)",
                            margin: "0 0 9px",
                          }}
                        />
                        <p
                          style={{
                            font: "700 11.5px/15px var(--font-heading)",
                            letterSpacing: ".06em",
                            textTransform: "uppercase",
                            margin: 0,
                            color: hot ? "var(--color-text)" : "var(--muted)",
                          }}
                        >
                          {s.label}
                        </p>
                        <p
                          style={{
                            font: "400 11.5px/16px var(--font-body)",
                            color: hot ? "var(--ink2)" : "var(--muted)",
                            margin: "5px 0 0",
                          }}
                        >
                          {s.sublabel}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div>
                <p
                  style={{
                    font: "600 11.5px/14px var(--font-body)",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    margin: "0 0 12px",
                  }}
                >
                  Three portals, role-based JWT
                </p>
                {(["customer", "captain", "admin"] as const).map((lane, idx) => {
                  const [statusText, active] = beat.lanes[lane]
                  return (
                    <div
                      key={lane}
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "6px 16px",
                        alignItems: "baseline",
                        borderTop: "1px solid var(--rule)",
                        borderBottom: idx === 2 ? "1px solid var(--rule)" : undefined,
                        padding: "12px 0",
                        opacity: narrow || active ? 1 : 0.45,
                        transition: "opacity .3s ease-out",
                      }}
                    >
                      <p
                        style={{
                          flex: "0 0 88px",
                          font: "800 12.5px/18px var(--font-heading)",
                          letterSpacing: ".05em",
                          margin: 0,
                        }}
                      >
                        {lane.toUpperCase()}
                      </p>
                      <p
                        style={{
                          flex: "1 1 200px",
                          font: "400 14px/20px var(--font-body)",
                          color: "var(--ink2)",
                          margin: 0,
                        }}
                      >
                        {statusText}
                      </p>
                    </div>
                  )
                })}
              </div>

              <div>
                <p
                  style={{
                    font: "600 11.5px/14px var(--font-body)",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    margin: "0 0 12px",
                  }}
                >
                  What runs underneath
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,170px),1fr))",
                    gap: 10,
                  }}
                >
                  {WORKIZO_SYSTEMS.map((sys) => {
                    const hot = narrow || beat.sys.includes(sys.id)
                    return (
                      <div
                        key={sys.id}
                        style={{
                          border: `1px solid ${hot ? "var(--color-accent)" : "var(--rule)"}`,
                          background: hot ? "var(--tint)" : "transparent",
                          padding: 12,
                          opacity: hot ? 1 : 0.34,
                          transition: "opacity .3s ease-out,border-color .3s ease-out,background .3s ease-out",
                        }}
                      >
                        <p
                          style={{
                            font: "800 11.5px/15px var(--font-heading)",
                            letterSpacing: ".06em",
                            margin: 0,
                          }}
                        >
                          {sys.title}
                        </p>
                        <p style={{ font: "400 12.5px/18px var(--font-body)", color: "var(--ink2)", margin: "7px 0 0" }}>
                          {sys.desc}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-label="Workizo detail" style={{ padding: "calc(1.5*var(--lead)) 0 calc(2.5*var(--lead))" }}>
        <div style={{ borderTop: "2px solid var(--rule)" }} />
        {WORKIZO_DETAILS.map((row, idx) => (
          <DetailRow key={row.label} label={row.label} text={row.text} delay={idx * 55} />
        ))}
        <div
          ref={linksReveal.ref}
          className={`reveal-item ${linksReveal.visible ? "is-visible" : ""}`}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 40px",
            padding: "18px 0",
            borderBottom: "2px solid var(--rule)",
          }}
        >
          <p
            style={{
              flex: "0 0 190px",
              font: "600 12.5px/24px var(--font-body)",
              letterSpacing: ".07em",
              textTransform: "uppercase",
              color: "var(--muted)",
              margin: 0,
            }}
          >
            Where it lives
          </p>
          <div style={{ flex: "1 1 340px", display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              className="btn btn-primary"
              href="https://workizo-deploy.vercel.app"
              target="_blank"
              rel="noopener"
              style={{ textDecoration: "none", padding: "11px 16px" }}
            >
              Live demo — workizo-deploy.vercel.app
            </a>
            <a
              className="btn btn-secondary"
              href="https://github.com/vivek-ambariya/Workizo-A_service_company"
              target="_blank"
              rel="noopener"
              style={{ textDecoration: "none", padding: "11px 16px", color: "var(--color-text)" }}
            >
              Repository
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
