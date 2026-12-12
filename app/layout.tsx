import type { Metadata } from "next";
import { Bebas_Neue, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sergios-dev.vercel.app"),
  title: {
    default: "Sérgio Roberto Loyola | Desenvolvedor de Software Júnior",
    template: "%s | Sérgio Loyola",
  },
  description:
    "Portfólio e currículo de Sérgio Roberto Loyola, desenvolvedor de software júnior com projetos em Next.js, React, TypeScript, Flutter, APIs e bancos de dados.",
  keywords: [
    "Sérgio Roberto Loyola",
    "Desenvolvedor de Software Júnior",
    "Desenvolvedor Full Stack Júnior",
    "React",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Dart",
    "APIs",
    "PostgreSQL",
    "Portfólio",
    "Currículo",
    "Piauí",
  ],
  authors: [{ name: "Sérgio Roberto Loyola" }],
  creator: "Sérgio Roberto Loyola",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://sergios-dev.vercel.app",
    title: "Sérgio Roberto Loyola | Desenvolvedor de Software Júnior",
    description:
      "Desenvolvimento web, mobile e full stack com Next.js, React, TypeScript e Flutter. Conheça projetos e código no GitHub.",
    siteName: "Portfólio de Sérgio Roberto Loyola",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sérgio Roberto Loyola | Desenvolvedor de Software Júnior",
    description:
      "Portfólio e currículo de desenvolvedor júnior com projetos web, mobile, APIs, bancos de dados e testes automatizados.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${bebas.variable} ${plexMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
