import { SELECTED_PROJECTS, type ProjectItem } from "@/data/portfolio"
import { useReveal } from "@/hooks/useReveal"

function ProjectRow({ item, index, total }: { item: ProjectItem; index: number; total: number }) {
  const { ref, visible } = useReveal(index * 55)
  return (
    <article
      ref={ref}
      className={`reveal-item ${visible ? "is-visible" : ""}`}
      style={{
        borderTop: index === 0 ? "2px solid var(--rule)" : "1px solid var(--rule)",
        borderBottom: index === total - 1 ? "2px solid var(--rule)" : undefined,
        padding: "calc(1.2*var(--lead)) 0",
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--lead) clamp(28px,5vw,64px)",
      }}
    >
      <div style={{ flex: "0 0 170px" }}>
        <p
          style={{
            font: "700 13px/18px var(--font-heading)",
            color: "var(--acc-ink)",
            fontFeatureSettings: "'tnum' 1",
            margin: 0,
          }}
        >
          {item.num}
        </p>
        {item.badge && (
          <p
            style={{
              font: "600 12.5px/18px var(--font-body)",
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "var(--muted)",
              margin: "10px 0 0",
            }}
          >
            {item.badge}
          </p>
        )}
        <p style={{ font: "400 13px/20px var(--font-body)", color: "var(--muted)", margin: "8px 0 0" }}>
          {item.stack}
        </p>
      </div>
      <div style={{ flex: "1 1 380px", minWidth: 0 }}>
        <h3
          style={{
            font: "800 clamp(22px,2.4vw,29px)/1.12 var(--font-heading)",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            font: "400 16px/26px var(--font-body)",
            color: "var(--ink2)",
            margin: "14px 0 0",
            maxWidth: "58ch",
          }}
        >
          {item.description}
        </p>
        {item.subtext && (
          <p style={{ font: "400 15px/24px var(--font-body)", color: "var(--muted)", margin: "12px 0 0", maxWidth: "58ch" }}>
            {item.subtext}
          </p>
        )}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
          {item.demoUrl && (
            <a
              className="btn btn-primary"
              href={item.demoUrl}
              target="_blank"
              rel="noopener"
              style={{ textDecoration: "none", padding: "10px 14px" }}
            >
              Live demo
            </a>
          )}
          <a
            className="btn btn-secondary"
            href={item.repoUrl}
            target="_blank"
            rel="noopener"
            style={{ textDecoration: "none", padding: "10px 14px", color: "var(--color-text)" }}
          >
            Repository
          </a>
        </div>
      </div>
    </article>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" aria-labelledby="h-work" style={{ padding: "calc(1.5*var(--lead)) 0 calc(2*var(--lead))" }}>
      <p
        style={{
          font: "600 13px/14px var(--font-body)",
          letterSpacing: ".08em",
          textTransform: "uppercase",
          color: "var(--k)",
          margin: "0 0 18px",
        }}
      >
        Selected work
      </p>
      <h2
        id="h-work"
        style={{
          font: "800 clamp(32px,4.4vw,56px)/1.04 var(--font-heading)",
          letterSpacing: "-0.028em",
          margin: "0 0 calc(1.5*var(--lead)) -0.05em",
          maxWidth: "24ch",
        }}
      >
        Seven more systems, shipped and in progress
      </h2>
      {SELECTED_PROJECTS.map((item, idx) => (
        <ProjectRow key={item.num} item={item} index={idx} total={SELECTED_PROJECTS.length} />
      ))}
    </section>
  )
}
