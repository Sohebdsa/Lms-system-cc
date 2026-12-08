import { Andika, Archivo_Black, Noto_Sans_Devanagari, Noto_Sans_Kannada } from "next/font/google";

/** Poster display face shared by the home hero and the navbar. */
export const archivo = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo",
  display: "swap",
});

/** Body and heading face. Andika is built for early readers. It has no
 *  Kannada or Devanagari letters, so those fall back to the Noto faces below. */
export const andika = Andika({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-andika",
  display: "swap",
});

export const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  variable: "--font-noto-kn",
  display: "swap",
});

export const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-dv",
  display: "swap",
});
