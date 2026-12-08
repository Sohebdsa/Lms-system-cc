import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { andika, archivo, notoDevanagari, notoKannada } from "@/lib/fonts";
import WanderingGauri from "@/components/characters/WanderingGauri";

export const metadata: Metadata = {
  title: "Collective Consciousness — Free Education for Every Child",
  description:
    "Collective Consciousness. Free multilingual educational videos and games in Kannada, Hindi, and English. Learn without limits.",
  keywords: ["free education India", "Kannada learning", "educational games", "Collective Consciousness"],
  authors: [{ name: "Collective Consciousness", url: "https://collectiveconsciousness.in" }],
  openGraph: {
    title: "Collective Consciousness — Free Education for Every Child",
    description: "Multilingual videos and games. No registration. Always free.",
    type: "website",
  },
};

import DotPatternBackground from "@/components/ui/DotPatternBackground";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${andika.variable} ${notoKannada.variable} ${notoDevanagari.variable}`}>
      <body className={`${archivo.variable} antialiased font-body min-h-screen relative`}
        style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>
        <DotPatternBackground />
        <LanguageProvider>
          <SmoothScroll>
            {children}
            <WanderingGauri />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
