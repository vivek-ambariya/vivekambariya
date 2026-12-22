import { useState } from "react"
import { Menu, X } from "lucide-react"

type Props = {
  progressPct: number
  solid: boolean
}

const NAV_ITEMS = [
  { href: "#workizo", label: "Project" },
  { href: "#work", label: "Selected work" },
  { href: "#skills", label: "Skills" },
  { href: "#background", label: "Background" },
  { href: "/uploads/CE_Ambariya_vivek_LJIET.pdf", label: "Resume", external: true },
]

export default function Navbar({ progressPct, solid }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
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
            className="nav-desktop-pill"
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
            {NAV_ITEMS.map((item) => (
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
          <div style={{ flex: "none", display: "flex", alignItems: "center", gap: 8 }}>
            <a
              data-navlink=""
              data-navpill=""
              href="#contact"
              onClick={() => setMenuOpen(false)}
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
            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: `1px solid ${pillBorder}`,
                background: menuOpen ? "#ff4b3e" : "rgba(8,8,8,0.55)",
                color: "#f4f4f1",
                cursor: "pointer",
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div
            className="nav-mobile-drawer"
            style={{
              background: "rgba(8, 8, 8, 0.96)",
              backdropFilter: "blur(12px)",
              borderTop: "1px solid var(--rule)",
              borderBottom: "1px solid var(--rule)",
              padding: "12px var(--edge) 18px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                data-navlink=""
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                onClick={() => setMenuOpen(false)}
                style={{
                  font: "500 16px/1.2 var(--font-body)",
                  color: "#f4f4f1",
                  textDecoration: "none",
                  padding: "12px 4px",
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>
    </>
  )
}
