export default function HeroSection() {
  return (
    <div id="heroPin" style={{ position: "relative", height: "300vh", background: "#080808" }}>
      <section
        id="hero"
        aria-labelledby="h-name"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          minHeight: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          color: "#f4f4f1",
          backgroundColor: "#080808",
        }}
      >
      <div id="heroBg" aria-hidden="true" />
      <div id="heroShade" aria-hidden="true" />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1520,
          margin: "0 auto",
          padding: "calc(4.5*var(--lead)) var(--edge) calc(4*var(--lead))",
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: 640,
            paddingRight: "clamp(18px,3.5vw,52px)",
            borderRight: "2px solid rgba(244,244,241,.22)",
          }}
        >
          <p
            style={{
              font: "600 13px/14px var(--font-body)",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "rgba(244,244,241,.68)",
              margin: "0 0 calc(1.5*var(--lead))",
            }}
          >
            Backend Engineer &amp; Node.js Developer at Dvij InfoTech · LJIET, Ahmedabad (2028)
          </p>
          <h2
            id="h-name"
            style={{
              font: "800 clamp(46px,7.4vw,100px)/0.94 var(--font-heading)",
              letterSpacing: "-0.035em",
              color: "#f4f4f1",
              margin: "0 0 0 -0.055em",
            }}
          >
            Vivek
            <br />
            Ambariya
          </h2>
          <p
            style={{
              font: "500 clamp(17px,1.8vw,22px)/1.5 var(--font-body)",
              color: "rgba(244,244,241,.9)",
              maxWidth: "36ch",
              margin: "calc(1.2*var(--lead)) 0 0",
              letterSpacing: "-0.01em",
            }}
          >
            I build production-shaped web platforms — real-time booking over WebSockets, OCR-based identity
            verification, payment gateways, and AI-powered code search.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: "calc(1.5*var(--lead))" }}>
            <a
              className="btn btn-primary"
              href="https://github.com/vivek-ambariya"
              target="_blank"
              rel="noopener"
              style={{ textDecoration: "none", padding: "12px 18px", fontSize: 14 }}
            >
              Open my GitHub →
            </a>
            <a
              className="btn btn-secondary"
              href="mailto:vivekambaria@gmail.com"
              style={{
                textDecoration: "none",
                padding: "12px 18px",
                fontSize: 14,
                color: "#f4f4f1",
                borderColor: "rgba(244,244,241,.55)",
              }}
            >
              vivekambaria@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "var(--edge)",
          bottom: 26,
          display: "flex",
          alignItems: "center",
          gap: 11,
          font: "600 11.5px/1 var(--font-body)",
          letterSpacing: ".14em",
          textTransform: "uppercase",
          color: "rgba(244,244,241,.55)",
        }}
      >
        <span style={{ display: "block", width: 36, height: 2, background: "rgba(244,244,241,.42)" }} />
        Scroll
      </div>
      </section>
    </div>
  )
}
