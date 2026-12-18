import type { Metadata } from "next";
import "./globals.css";
import "./interior.css";

export const metadata: Metadata = {
  title: {
    default: "BITTY - La rete della conoscenza",
    template: "BITTY - %s",
  },
  description:
    "Il portale della scuola primaria. Esplora le materie della tua classe e condividi i tuoi lavori.",
  icons: { icon: "/immagini/bitty.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Alcune estensioni aggiungono attributi alla radice prima dell'idratazione.
    <html lang="it" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
