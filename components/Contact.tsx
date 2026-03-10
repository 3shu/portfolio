"use client";

import Reveal from "@/components/Reveal";
import { useState } from "react";

// ── PERSONALIZA ESTOS VALORES ─────────────────────────
const EMAIL = "marioaperezz@gmail.com";
const GITHUB = "https://github.com/3shu";
const LINKEDIN = "https://www.linkedin.com/in/marioperezz/";
// ──────────────────────────────────────────────────────

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for browsers without clipboard API
      const el = document.createElement("textarea");
      el.value = EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 4vw, 4rem)",
        maxWidth: "1100px",
        margin: "0 auto",
        borderTop: "1px solid var(--border)",
      }}
    >
      <Reveal>
        <div className="section-label">04 — Contacto</div>
      </Reveal>

      {/* Heading */}
      <Reveal delay={100}>
        <h2
          style={{
            fontFamily: "DM Serif Display, serif",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            lineHeight: "1.0",
            marginBottom: "1.5rem",
          }}
        >
          Ponte en
          <br />
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
            contacto.
          </em>
        </h2>
      </Reveal>

      <Reveal delay={180}>
        <p
          style={{
            maxWidth: "480px",
            fontSize: "1rem",
            color: "var(--text-dim)",
            lineHeight: "1.8",
            marginBottom: "4rem",
          }}
        >
          ¿Tienes un proyecto, una idea o simplemente quieres conectar? Estoy
          disponible para colaboraciones y oportunidades interesantes.
        </p>
      </Reveal>

      {/* Contact cards */}
      <Reveal delay={240}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
            gap: "1px",
            border: "1px solid var(--border)",
            marginBottom: "4rem",
          }}
        >
          {/* Email — copy to clipboard */}
          <ContactCard
            label="Email"
            value={EMAIL}
            action={copyEmail}
            actionLabel={copied ? "✓ Copiado" : "Copiar"}
            icon="✉"
            isButton
            accentOnHover
          />

          {/* GitHub */}
          <ContactCard
            label="GitHub"
            value="github.com/3shu"
            href={GITHUB}
            actionLabel="Ver perfil"
            icon="◈"
          />

          {/* LinkedIn */}
          <ContactCard
            label="LinkedIn"
            value="linkedin.com/in/3shu"
            href={LINKEDIN}
            actionLabel="Conectar"
            icon="◉"
          />
        </div>
      </Reveal>

      {/* Availability badge */}
      <Reveal delay={320}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            fontFamily: "DM Mono, monospace",
            fontSize: "0.78rem",
            color: "var(--text-dim)",
            letterSpacing: "0.08em",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#4ade80",
              boxShadow: "0 0 8px #4ade8088",
              animation: "scrollPulse 2s infinite",
            }}
          />
          Disponible para proyectos freelance
        </div>
      </Reveal>
    </section>
  );
}

/* ── Sub-component ──────────────────────────────────── */
function ContactCard({
  label,
  value,
  href,
  action,
  actionLabel,
  icon,
  isButton,
  accentOnHover,
}: {
  label: string;
  value: string;
  href?: string;
  action?: () => void;
  actionLabel: string;
  icon: string;
  isButton?: boolean;
  accentOnHover?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const baseStyle: React.CSSProperties = {
    background: "var(--surface)",
    padding: "2rem 2.5rem",
    display: "block",
    textDecoration: "none",
    color: "inherit",
    cursor: "pointer",
    border: "none",
    width: "100%",
    textAlign: "left",
    transition: "background 0.2s",
    ...(hovered ? { background: "#1a1a18" } : {}),
  };

  const content = (
    <>
      <div
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "0.68rem",
          letterSpacing: "0.15em",
          color: hovered && accentOnHover ? "var(--accent)" : "var(--muted)",
          textTransform: "uppercase",
          marginBottom: "1rem",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          transition: "color 0.2s",
        }}
      >
        <span>{icon}</span>
        {label}
      </div>

      <div
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "0.9rem",
          color: "var(--text)",
          marginBottom: "1.5rem",
          wordBreak: "break-all",
        }}
      >
        {value}
      </div>

      <div
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: hovered ? "var(--accent)" : "var(--muted)",
          transition: "color 0.2s",
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
        }}
      >
        {actionLabel}
        <span
          style={{
            transition: "transform 0.2s",
            transform: hovered ? "translateX(3px)" : "none",
          }}
        >
          →
        </span>
      </div>
    </>
  );

  if (isButton) {
    return (
      <button
        style={baseStyle}
        onClick={action}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={baseStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {content}
    </a>
  );
}
