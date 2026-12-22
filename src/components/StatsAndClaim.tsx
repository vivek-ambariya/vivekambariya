import { STATS } from "@/data/portfolio"
import { useReveal } from "@/hooks/useReveal"

function RevealStat({ value, label, delay }: { value: string; label: string; delay: number }) {
  const { ref, visible } = useReveal(delay)
  return (
    <div ref={ref} className={`reveal-item ${visible ? "is-visible" : ""}`}>
      <p
        style={{
          font: "800 clamp(38px,4.4vw,56px)/1 var(--font-heading)",
          color: "#ff4b3e",
          margin: "0 0 0 -0.04em",
          letterSpacing: "-0.03em",
        }}
      >
        {value}
      </p>
      <p
        style={{
          font: "600 12.5px/16px var(--font-body)",
          letterSpacing: ".08em",
          textTransform: "uppercase",
          color: "var(--muted)",
          margin: "14px 0 0",
          maxWidth: "22ch",
        }}
      >
        {label}
      </p>
    </div>
  )
}

export default function StatsAndClaim() {
  const claim1 = useReveal(0)
  const claim2 = useReveal(55)

  return (
    <>
      <div style={{ maxWidth: 1520, margin: "0 auto", padding: "0 var(--edge)" }}>
        <hr style={{ height: 2, border: 0, margin: 0, background: "var(--rule)" }} />
        <section
          aria-label="By the numbers"
          style={{
            padding: "calc(1.5*var(--lead)) 0 calc(2*var(--lead))",
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--lead) clamp(32px,7vw,110px)",
          }}
        >
          {STATS.map((s, idx) => (
            <RevealStat key={s.value} value={s.value} label={s.label} delay={idx * 55} />
          ))}
        </section>
      </div>

      <section
        aria-label="The claim"
        style={{
          color: "#f4f4f1",
          minHeight: "min(88vh,760px)",
          display: "flex",
          alignItems: "center",
          marginTop: "calc(1*var(--lead))",
          backgroundColor: "#101010",
        }}
      >
        <div style={{ maxWidth: 1520, margin: "0 auto", padding: "calc(3*var(--lead)) var(--edge)", width: "100%" }}>
          <p
            ref={claim1.ref}
            className={`reveal-item ${claim1.visible ? "is-visible" : ""}`}
            style={{
              font: "800 clamp(30px,4.6vw,62px)/1.06 var(--font-heading)",
              letterSpacing: "-0.028em",
              margin: "0 0 0 -0.05em",
              maxWidth: "26ch",
            }}
          >
            I don't build demos.
          </p>
          <p
            ref={claim2.ref}
            className={`reveal-item ${claim2.visible ? "is-visible" : ""}`}
            style={{
              font: "600 clamp(21px,2.6vw,34px)/1.35 var(--font-heading)",
              letterSpacing: "-0.018em",
              margin: "calc(1.5*var(--lead)) 0 0",
              maxWidth: "30ch",
            }}
          >
            I build systems with authentication, payments, real-time state, and the edge cases that only appear once
            something actually runs.
          </p>
        </div>
      </section>
    </>
  )
}
