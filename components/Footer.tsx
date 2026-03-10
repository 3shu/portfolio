"use client";
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "clamp(1.5rem, 3vw, 2rem) clamp(1.5rem, 4vw, 4rem)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "1rem",
        maxWidth: "100%",
      }}
    >
      <span
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "0.72rem",
          color: "var(--muted)",
          letterSpacing: "0.08em",
        }}
      >
        © {year} — 3shu.dev · Built with Next.js &amp; Vercel
      </span>

      <div style={{ display: "flex", gap: "1.5rem" }}>
        {[
          { label: "GitHub", href: "https://github.com/3shu" },
          { label: "LinkedIn", href: "https://linkedin.com/in/3shu" },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "0.72rem",
              color: "var(--muted)",
              textDecoration: "none",
              letterSpacing: "0.08em",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--accent)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
