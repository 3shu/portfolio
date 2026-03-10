import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3shu — Fullstack & Backend Developer",
  description:
    "Portfolio de 3shu. Fullstack Developer especializado en PHP, AWS, Redis y arquitecturas escalables.",
  keywords: [
    "fullstack",
    "backend",
    "developer",
    "PHP",
    "AWS",
    "Redis",
    "Next.js",
  ],
  authors: [{ name: "3shu" }],
  openGraph: {
    title: "3shu — Fullstack & Backend Developer",
    description: "Construyo sistemas robustos, escalables y mantenibles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
