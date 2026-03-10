"use client";

import { useInView } from "@/hooks/useInView";
import { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number; // ms
  direction?: "up" | "left" | "none";
  style?: CSSProperties;
  className?: string;
}

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  style,
  className,
}: RevealProps) {
  const { ref, inView } = useInView({ threshold: 0.1 });

  const translateMap = {
    up: "translateY(28px)",
    left: "translateX(-20px)",
    none: "none",
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : translateMap[direction],
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
