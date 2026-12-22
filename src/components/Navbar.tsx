type Props = {
  progressPct: number
  solid: boolean
}

export default function Navbar({ progressPct, solid }: Props) {
  const pillBorder = solid ? "var(--rule)" : "rgba(244,244,241,.4)"
  const linkColor = solid ? "var(--ink2)" : "rgba(244,244,241,.86)"

  return (
    <>
      <div
        id="prog"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: 3,
          width: `${progressPct.toFixed(2)}%`,
          background: "#ff4b3e",
          zIndex: 60,
        }}
      />
      <header
        id="head"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: solid ? "var(--color-bg)" : "transparent",
          borderBottom: `2px solid ${solid ? "var(--rule)" : "transparent"}`,
          transition: "background .25s ease,border-color .25s ease",
        }}
      >
        <nav
          aria-label="Sections"
          style={{
            margin: "0 auto",
            padding: "16px var(--edge)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          <a
            data-navbrand=""
            data-navpill=""
            href="#intro"
            aria-label="Vivek Ambariya — top of page"
            style={{
              flex: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              border: `1px solid ${pillBorder}`,
              borderRadius: "50%",
              overflow: "hidden",
              color: solid ? "var(--color-text)" : "#f4f4f1",
              textDecoration: "none",
            }}
          >
            <img
              src="/uploads/logo-mark.png"
              alt="Vivek Ambariya"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </a>
          <div
            data-navpill=""
            style={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap",
              border: `1px solid ${pillBorder}`,
              borderRadius: 999,
              padding: "5px 8px",
            }}
          >
            {[
              { href: "#workizo", label: "Project" },
              { href: "#work", label: "Selected work" },
              { href: "#skills", label: "Skills" },
              { href: "#background", label: "Background" },
              { href: "/uploads/CE_Ambariya_vivek_LJIET.pdf", label: "Resume", external: true },
            ].map((item) => (
              <a
                key={item.label}
                data-navlink=""
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                style={{
                  font: "500 13.5px/1 var(--font-body)",
                  color: linkColor,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  padding: "11px 15px",
                  borderRadius: 999,
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <a
              data-navlink=""
              data-navpill=""
              href="#contact"
              style={{
                font: "500 13.5px/1 var(--font-body)",
                color: solid ? "var(--ink2)" : "rgba(244,244,241,.9)",
                textDecoration: "none",
                whiteSpace: "nowrap",
                border: `1px solid ${pillBorder}`,
                borderRadius: 999,
                padding: "13px 20px",
              }}
            >
              contact
            </a>
          </div>
        </nav>
      </header>
    </>
  )
}
