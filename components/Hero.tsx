export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "8rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 4rem)",
          width: "100%",
        }}
      >
        {/* Tag */}
        <div
          className="animate-fadeUp"
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            color: "var(--accent)",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
          }}
        >
          <span
            style={{
              display: "block",
              width: "2rem",
              height: "1px",
              background: "var(--accent)",
            }}
          />
          Fullstack &amp; Backend Developer
        </div>

        {/* Name */}
        <h1
          className="animate-fadeUp anim-delay-1"
          style={{
            fontFamily: "DM Serif Display, serif",
            fontSize: "clamp(3.5rem, 8vw, 7rem)",
            lineHeight: "1.0",
            letterSpacing: "-0.02em",
            color: "var(--text)",
          }}
        >
          Hola, soy
          <br />
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>
            Mario Pérez.
          </em>
        </h1>

        {/* Role */}
        <p
          className="animate-fadeUp anim-delay-2"
          style={{
            fontFamily: "DM Mono, monospace",
            fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
            color: "var(--text-dim)",
            letterSpacing: "0.08em",
            marginTop: "1.5rem",
          }}
        >
          PHP · AWS · Redis · Node · React · TypeScript · Python · Golang
        </p>

        {/* Description */}
        <p
          className="animate-fadeUp anim-delay-3"
          style={{
            maxWidth: "480px",
            fontSize: "1rem",
            color: "var(--text-dim)",
            lineHeight: "1.8",
            marginTop: "2rem",
          }}
        >
          Construyo software escalable que conecta datos, usuarios y negocio.
          Especialista en APIs, arquitecturas cloud y aplicaciones modernas.
          Código limpio, alto rendimiento y soluciones pensadas para crecer.
        </p>

        {/* CTA */}
        <div
          className="animate-fadeUp anim-delay-4"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginTop: "3rem",
          }}
        >
          <a href="#projects" className="btn">
            Ver proyectos
          </a>
          <a href="#contact" className="btn btn-ghost">
            Hablemos
          </a>
        </div>
      </div>

      {/* Avatar */}
      <div
        className="hero-avatar"
        style={{
          position: "absolute",
          right: "6rem",
          top: "50%",
          transform: "translateY(-50%)",
          width: "clamp(220px, 22vw, 340px)",
          height: "clamp(220px, 22vw, 340px)",
          borderRadius: "50%",
          overflow: "hidden",
          animation: "fadeIn 1.2s 0.8s ease both",
          opacity: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/avatar.jpeg"
          alt="Mario Pérez"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "grayscale(100%)",
          }}
        />
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: "3rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          fontFamily: "DM Mono, monospace",
          fontSize: "0.7rem",
          color: "var(--muted)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          animation: "fadeIn 1s 1.2s ease both",
          opacity: 0,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "3rem",
            background:
              "linear-gradient(to bottom, var(--accent), transparent)",
            animation: "scrollPulse 2s infinite",
          }}
        />
        Scroll
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-avatar { display: none !important; }
        }
      `}</style>
    </section>
  );
}
