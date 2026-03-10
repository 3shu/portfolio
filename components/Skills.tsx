"use client";

import Reveal from "@/components/Reveal";
import { useInView } from "@/hooks/useInView";

const skillGroups = [
  {
    title: "Backend",
    skills: [
      { name: "PHP", level: 92 },
      { name: "Node.js", level: 80 },
      { name: "MySQL / Redis", level: 88 },
      { name: "Python", level: 75 },
      { name: "Golang", level: 70 },
      { name: "GraphQL", level: 65 },
      { name: "REST APIs", level: 95 },
    ],
  },
  {
    title: "Cloud & Infraestructura",
    skills: [
      { name: "AWS (EC2, S3, SQS)", level: 82 },
      { name: "AWS Translate", level: 75 },
      { name: "Azure", level: 60 },
      { name: "Docker", level: 70 },
      { name: "CI/CD", level: 65 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 78 },
      { name: "Vue.js / Nuxt.js", level: 70 },
      { name: "TypeScript", level: 72 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    title: "Herramientas",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Linux / Bash", level: 78 },
      { name: "Postman / APIs", level: 88 },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "clamp(4rem, 8vw, 7rem) clamp(1.5rem, 4vw, 4rem)",
        maxWidth: "1100px",
        margin: "0 auto",
        borderTop: "1px solid var(--border)",
      }}
    >
      <Reveal>
        <div className="section-label">03 — Skills</div>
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
          Tecnologías
        </h2>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          gap: "clamp(2rem, 4vw, 3rem) clamp(2rem, 4vw, 4rem)",
        }}
      >
        {skillGroups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 80}>
            <SkillGroup group={group} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SkillGroup({ group }: { group: (typeof skillGroups)[0] }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div ref={ref}>
      <div
        style={{
          fontFamily: "DM Mono, monospace",
          fontSize: "0.78rem",
          color: "var(--accent)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "1.5rem",
          paddingBottom: "0.75rem",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {group.title}
      </div>
      <ul
        style={{
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
        }}
      >
        {group.skills.map((s, i) => (
          <li
            key={s.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "DM Mono, monospace",
              fontSize: "0.82rem",
              color: "var(--text-dim)",
              padding: "0.6rem 0",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {s.name}
            <div
              style={{
                width: "80px",
                height: "2px",
                background: "var(--border)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  height: "100%",
                  background: "var(--accent)",
                  width: inView ? `${s.level}%` : "0%",
                  transition: `width 0.9s ${
                    i * 0.12
                  }s cubic-bezier(0.4,0,0.2,1)`,
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
