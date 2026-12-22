import { SKILL_GROUPS } from "@/data/portfolio"
import { useReveal } from "@/hooks/useReveal"

function SkillCol({ title, items, delay }: { title: string; items: string; delay: number }) {
  const { ref, visible } = useReveal(delay)
  return (
    <div
      ref={ref}
      className={`reveal-item ${visible ? "is-visible" : ""}`}
      style={{ borderTop: "2px solid var(--rule)", paddingTop: 14 }}
    >
      <p
        style={{
          font: "600 12.5px/16px var(--font-body)",
          letterSpacing: ".08em",
          textTransform: "uppercase",
          color: "var(--muted)",
          margin: "0 0 12px",
        }}
      >
        {title}
      </p>
      <p style={{ font: "500 16.5px/28px var(--font-body)", margin: 0 }}>{items}</p>
    </div>
  )
}

export default function SkillsAndBackground() {
  const bgReveal = useReveal(0)

  return (
    <>
      <section id="skills" aria-labelledby="h-skills" style={{ padding: "calc(2*var(--lead)) 0" }}>
        <p
          style={{
            font: "600 13px/14px var(--font-body)",
            letterSpacing: ".08em",
            textTransform: "uppercase",
            color: "var(--k)",
            margin: "0 0 18px",
          }}
        >
          Skills
        </p>
        <h2
          id="h-skills"
          style={{
            font: "800 clamp(28px,3.4vw,42px)/1.06 var(--font-heading)",
            letterSpacing: "-0.025em",
            margin: "0 0 calc(1.5*var(--lead)) -0.05em",
          }}
        >
          What I reach for
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,215px),1fr))",
            gap: "var(--lead) clamp(24px,4vw,56px)",
          }}
        >
          {SKILL_GROUPS.map((g, idx) => (
            <SkillCol key={g.title} title={g.title} items={g.items} delay={idx * 55} />
          ))}
        </div>
      </section>

      <section
        id="background"
        aria-labelledby="h-bg"
        style={{
          padding: "calc(2*var(--lead)) 0 calc(2.5*var(--lead))",
          borderTop: "2px solid var(--rule)",
          marginTop: "calc(1.5*var(--lead))",
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--lead) clamp(28px,6vw,96px)",
        }}
      >
        <div style={{ flex: "0 0 230px" }}>
          <p
            style={{
              font: "600 13px/14px var(--font-body)",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "var(--k)",
              margin: "26px 0 12px",
            }}
          >
            Background
          </p>
          <h2 id="h-bg" style={{ font: "800 22px/1.2 var(--font-heading)", letterSpacing: "-0.018em", margin: 0 }}>
            Dvij InfoTech
            <br />
            Backend &amp; Node.js
          </h2>
          <p style={{ font: "400 14px/22px var(--font-body)", color: "var(--muted)", margin: "12px 0 0" }}>
            Currently working as a Backend Engineer &amp; Node.js Developer. B.E. Computer Engineering, LJIET Ahmedabad
            (Class of 2028).
          </p>
        </div>
        <div
          ref={bgReveal.ref}
          className={`reveal-item ${bgReveal.visible ? "is-visible" : ""}`}
          style={{ flex: "1 1 400px", paddingTop: 26 }}
        >
          <p
            style={{
              font: "500 clamp(18px,2vw,23px)/1.5 var(--font-body)",
              letterSpacing: "-0.01em",
              margin: 0,
              maxWidth: "48ch",
            }}
          >
            I ship iteratively and document. Repos carry a full README with architecture diagrams, because explaining a
            system forces me to notice where it's weak.
          </p>
          <p
            style={{
              font: "400 16.5px/27px var(--font-body)",
              color: "var(--ink2)",
              margin: "20px 0 0",
              maxWidth: "52ch",
            }}
          >
            I start from a real constraint and build outward, rather than assembling features off a checklist.
          </p>
        </div>
      </section>
    </>
  )
}
