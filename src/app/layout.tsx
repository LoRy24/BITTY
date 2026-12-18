import { Header } from "@/components/Site";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "@fontsource-variable/fredoka";
import "@fontsource-variable/nunito";
import "./globals.css";
import "./home.css";
import "./interior.css";
import "./profile.css";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Il portale della scuola primaria. Esplora le materie della tua classe e condividi i tuoi lavori.",
  icons: { icon: "/immagini/bitty.png?v=8" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Il tema e le estensioni del browser possono impostare attributi prima dell'idratazione.
    <html lang="it" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          storageKey="bitty-theme"
          defaultTheme="system"
          enableSystem
        >
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
