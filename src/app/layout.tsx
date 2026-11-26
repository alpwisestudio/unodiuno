import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";

const text = Inter_Tight({ variable: "--font-text", subsets: ["latin"] });
const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Unodiuno Studio — Architettura bespoke d'interni, Gallarate",
  description:
    "Atelier di interior architecture e progettazione bespoke a Gallarate. Residenziale, hospitality e business: ogni spazio progettato da zero, realizzato da artigiani italiani.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${text.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        {/* Le animazioni nascondono i contenuti solo se il JavaScript gira */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
