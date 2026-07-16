import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://erickgomes.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Erick Gomes — Desenvolvedor Front-end & Design Gráfico",
    template: "%s — Erick Gomes",
  },
  description:
    "Portfólio de Erick Gomes, estudante de Desenvolvimento de Sistemas em especialização em Front-end. Interfaces modernas e projetos de design gráfico por paixão.",
  keywords: [
    "Erick Gomes",
    "desenvolvedor front-end",
    "React",
    "Next.js",
    "TypeScript",
    "design gráfico",
    "portfólio",
  ],
  authors: [{ name: "Erick Caprioli Costa Gomes" }],
  openGraph: {
    title: "Erick Gomes — Desenvolvedor Front-end & Design Gráfico",
    description:
      "Construindo interfaces. Criando identidades visuais. Portfólio de desenvolvimento front-end e design gráfico.",
    url: siteUrl,
    siteName: "Erick Gomes",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erick Gomes — Desenvolvedor Front-end & Design Gráfico",
    description:
      "Construindo interfaces. Criando identidades visuais. Portfólio de desenvolvimento front-end e design gráfico.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <div
          aria-hidden
          className="grain-overlay pointer-events-none fixed inset-0 z-10 opacity-40"
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
