"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#projects", label: "Proyectos" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contacto" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "clamp(1rem, 2vw, 1.5rem) clamp(1.5rem, 4vw, 4rem)",
          background: "rgba(12,12,11,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: scrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
          transition: "border-color 0.3s",
        }}
      >
        <a
          href="#hero"
          onClick={closeMenu}
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "0.85rem",
            letterSpacing: "0.12em",
            color: "var(--accent)",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          3shu.dev
        </a>

        {/* Desktop */}
        <ul
          className="nav-desktop"
          style={{ display: "flex", gap: "2.5rem", listStyle: "none" }}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  fontFamily: "DM Mono, monospace",
                  fontSize: "0.78rem",
                  letterSpacing: "0.08em",
                  color: "var(--text-dim)",
                  textDecoration: "none",
                  textTransform: "uppercase",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--text)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-dim)")
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          className="nav-hamburger"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "none",
            flexDirection: "column",
            gap: "5px",
            padding: "4px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "22px",
                height: "1.5px",
                background: menuOpen
                  ? i === 1
                    ? "transparent"
                    : "var(--accent)"
                  : "var(--text)",
                transition: "transform 0.3s, opacity 0.3s, background 0.3s",
                transformOrigin: "center",
                transform: menuOpen
                  ? i === 0
                    ? "translateY(6.5px) rotate(45deg)"
                    : i === 2
                    ? "translateY(-6.5px) rotate(-45deg)"
                    : "none"
                  : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99,
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "3rem",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transition: "opacity 0.3s",
        }}
      >
        {links.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={closeMenu}
            style={{
              fontFamily: "DM Serif Display, serif",
              fontSize: "clamp(2rem, 8vw, 3rem)",
              color: "var(--text)",
              textDecoration: "none",
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
              transition: `transform 0.4s ${i * 0.08}s ease, opacity 0.4s ${
                i * 0.08
              }s ease`,
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--accent)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
          >
            {l.label}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop   { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}
