"use client";

import Reveal from "@/components/Reveal";

const projects = [
  {
    num: "001",
    name: "Markwell — RaaS",
    desc: "Motor de scoring de riesgo en Python (Machine Learning) para el sector asegurador costarricense, con módulo de verificación documental vía RPA (Playwright) para procesamiento de recibos INS Riesgos del Trabajo.",
    tags: ["Python", "Machine Learning", "RPA", "Playwright"],
    href: "https://markwell.ai",
  },
  {
    num: "002",
    name: "Loans",
    desc: "Sistema de gestión de préstamos con arquitectura Electron + NestJS + SQLite (Prisma); API REST y tablas de amortización con versionado de cronogramas. Recálculo de pagos extraordinarios con estrategias reduce_term y reduce_installment.",
    tags: ["Electron", "NestJS", "Prisma", "SQLite"],
    href: "https://gitlab.com/3shu/loans",
  },
  {
    num: "003",
    name: "SDC Platform",
    desc: "Plataforma de membresías con sistema de email transaccional multiidioma, notificaciones push vía Redis y panel CMS interno.",
    tags: ["PHP", "Redis", "AWS", "MySQL"],
    href: "https://github.com/3shu",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 4vw, 4rem)",
        maxWidth: "1100px",
        margin: "0 auto",
        borderTop: "1px solid var(--border)",
      }}
    >
      <Reveal>
        <div className="section-label">02 — Proyectos</div>
      </Reveal>

      <Reveal delay={100}>
        <h2
          style={{
            fontFamily: "DM Serif Display, serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            lineHeight: "1.1",
            marginBottom: "3rem",
          }}
        >
          Algunos proyectos recientes.{" "}
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
            Más en mi GitHub.
          </em>
        </h2>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "1px",
          border: "1px solid var(--border)",
        }}
      >
        {projects.map((p, i) => (
          <Reveal key={p.num} delay={i * 100}>
            <ProjectCard {...p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  num,
  name,
  desc,
  tags,
  href,
}: {
  num: string;
  name: string;
  desc: string;
  tags: string[];
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        background: "var(--surface)",
        padding: "clamp(1.5rem, 3vw, 2.5rem)",
        position: "relative",
        overflow: "hidden",
        display: "block",
        textDecoration: "none",
        color: "inherit",
        height: "100%",
        transition: "background 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#1a1a18";
        const arrow = e.currentTarget.querySelector(
          ".arrow"
        ) as HTMLElement | null;
        if (arrow) {
          arrow.style.opacity = "1";
          arrow.style.transform = "translate(0,0)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--surface)";
        const arrow = e.currentTarget.querySelector(
          ".arrow"
        ) as HTMLElement | null;
        if (arrow) {
          arrow.style.opacity = "0";
          arrow.style.transform = "translate(-4px,4px)";
        }
      }}
    >
      <div
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "0.7rem",
          color: "var(--muted)",
          letterSpacing: "0.1em",
          marginBottom: "1.5rem",
        }}
      >
        {num}
      </div>

      <h3
        style={{
          fontFamily: "DM Serif Display, serif",
          fontSize: "clamp(1.3rem, 2vw, 1.5rem)",
          marginBottom: "0.75rem",
          lineHeight: "1.2",
          color: "var(--text)",
        }}
      >
        {name}
      </h3>

      <p
        style={{
          fontSize: "0.9rem",
          color: "var(--text-dim)",
          lineHeight: "1.7",
          marginBottom: "2rem",
        }}
      >
        {desc}
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          marginBottom: "1rem",
        }}
      >
        {tags.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: "DM Mono, monospace",
              fontSize: "0.68rem",
              padding: "0.25rem 0.75rem",
              border: "1px solid var(--border)",
              color: "var(--text-dim)",
              letterSpacing: "0.05em",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      <span
        className="arrow"
        style={{
          position: "absolute",
          bottom: "2rem",
          right: "2rem",
          fontSize: "1.2rem",
          color: "var(--accent)",
          opacity: 0,
          transform: "translate(-4px,4px)",
          transition: "opacity 0.2s, transform 0.2s",
        }}
      >
        ↗
      </span>
    </a>
  );
}
