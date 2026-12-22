export default function ContactFooter() {
  return (
    <>
      <section
        id="contact"
        aria-labelledby="h-contact"
        style={{ borderTop: "2px solid var(--rule)", background: "var(--color-surface)" }}
      >
        <div style={{ maxWidth: 1520, margin: "0 auto", padding: "calc(3*var(--lead)) var(--edge)" }}>
          <p
            style={{
              font: "600 13px/14px var(--font-body)",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "var(--k)",
              margin: "0 0 20px",
            }}
          >
            Contact
          </p>
          <h2
            id="h-contact"
            style={{
              font: "800 clamp(30px,4.6vw,62px)/1.04 var(--font-heading)",
              letterSpacing: "-0.03em",
              margin: "0 0 0 -0.05em",
              maxWidth: "26ch",
            }}
          >
            Open to backend &amp; full-stack engineering opportunities.
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: "calc(1.5*var(--lead))" }}>
            <a
              className="btn btn-primary"
              href="https://github.com/vivek-ambariya"
              target="_blank"
              rel="noopener"
              style={{ textDecoration: "none", padding: "13px 20px", fontSize: 15 }}
            >
              github.com/vivek-ambariya
            </a>
            <a
              className="btn btn-secondary"
              href="mailto:vivekambaria@gmail.com"
              style={{ textDecoration: "none", padding: "13px 20px", fontSize: 15, color: "var(--color-text)" }}
            >
              vivekambaria@gmail.com
            </a>
            <a
              className="btn btn-secondary"
              href="https://linkedin.com/in/vivek-ambariya"
              target="_blank"
              rel="noopener"
              style={{ textDecoration: "none", padding: "13px 20px", fontSize: 15, color: "var(--color-text)" }}
            >
              linkedin.com/in/vivek-ambariya
            </a>
            <a
              className="btn btn-secondary"
              href="tel:+919377631331"
              style={{ textDecoration: "none", padding: "13px 20px", fontSize: 15, color: "var(--color-text)" }}
            >
              +91 93776 31331
            </a>
            <a
              className="btn btn-secondary"
              href="/uploads/CE_Ambariya_vivek_LJIET.pdf"
              download="Vivek Ambariya — Resume.pdf"
              style={{ textDecoration: "none", padding: "13px 20px", fontSize: 15, color: "var(--color-text)" }}
            >
              Download résumé (PDF) ↓
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,215px),1fr))",
              gap: "0 clamp(24px,4vw,56px)",
              marginTop: "calc(2*var(--lead))",
              borderTop: "2px solid var(--rule)",
            }}
          >
            {[
              { label: "Current role", value: "Backend Engineer & Node.js Developer at Dvij InfoTech" },
              { label: "Education", value: "B.E. Computer Engineering · LJIET (2028)" },
              { label: "Based in", value: "Ahmedabad, India" },
              { label: "Focus", value: "Backend · Node.js · Full-stack · ML" },
            ].map((item) => (
              <div key={item.label} style={{ padding: "18px 0", borderBottom: "1px solid var(--rule)" }}>
                <p
                  style={{
                    font: "600 12.5px/16px var(--font-body)",
                    letterSpacing: ".08em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    margin: "0 0 10px",
                  }}
                >
                  {item.label}
                </p>
                <p style={{ font: "500 15.5px/24px var(--font-body)", margin: 0 }}>{item.value}</p>
              </div>
            ))}
          </div>

          <p
            style={{
              font: "400 15px/24px var(--font-body)",
              color: "var(--muted)",
              margin: "calc(1.5*var(--lead)) 0 0",
              maxWidth: "52ch",
            }}
          >
            Fastest reply by email. Open to remote and on-site.
          </p>
        </div>
      </section>

      <footer style={{ borderTop: "2px solid var(--rule)" }}>
        <div
          style={{
            maxWidth: 1520,
            margin: "0 auto",
            padding: "24px var(--edge) 18px",
            borderBottom: "1px solid var(--rule)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "14px 20px",
          }}
        >
          <span
            style={{
              font: "600 11.5px/1 var(--font-mono)",
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            Stack &amp; Languages
          </span>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="list" aria-label="Languages and technologies">
            {TECH_SYMBOLS.map((tech) => (
              <span key={tech.name} role="listitem" className="tech-chip" title={tech.name}>
                <img
                  src={tech.src}
                  alt=""
                  width={18}
                  height={18}
                  loading="lazy"
                  style={{
                    width: 18,
                    height: 18,
                    objectFit: "contain",
                    display: "block",
                    filter: tech.invert ? "invert(1) brightness(1.1)" : undefined,
                  }}
                />
                <span>{tech.name}</span>
              </span>
            ))}
          </div>
        </div>
        <div
          style={{
            maxWidth: 1520,
            margin: "0 auto",
            padding: "22px var(--edge)",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 24px",
            alignItems: "baseline",
            font: "400 13px/22px var(--font-body)",
            color: "var(--muted)",
          }}
        >
          <span style={{ marginRight: "auto", display: "inline-flex", alignItems: "center", gap: 10 }}>
            <img
              src="/uploads/logo-mark.png"
              alt=""
              style={{ width: 26, height: 26, borderRadius: "50%", objectFit: "cover", border: "1px solid var(--rule)" }}
            />
            Vivek Ambariya · B.E. Computer Engineering, LJIET · 2028
          </span>
          <a href="mailto:vivekambaria@gmail.com" style={{ color: "var(--muted)", textDecoration: "none" }}>
            vivekambaria@gmail.com
          </a>
        </div>
      </footer>
    </>
  )
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"

const TECH_SYMBOLS: Array<{ name: string; src: string; invert?: boolean }> = [
  { name: "Node.js", src: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: "Python", src: `${DEVICON}/python/python-original.svg` },
  { name: "TypeScript", src: `${DEVICON}/typescript/typescript-original.svg` },
  { name: "JavaScript", src: `${DEVICON}/javascript/javascript-original.svg` },
  { name: "Java", src: `${DEVICON}/java/java-original.svg` },
  { name: "React", src: `${DEVICON}/react/react-original.svg` },
  { name: "Next.js", src: `${DEVICON}/nextjs/nextjs-original.svg`, invert: true },
  { name: "Django", src: `${DEVICON}/django/django-plain.svg`, invert: true },
  { name: "FastAPI", src: `${DEVICON}/fastapi/fastapi-original.svg` },
  { name: "PostgreSQL", src: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: "MongoDB", src: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: "Docker", src: `${DEVICON}/docker/docker-original.svg` },
]
