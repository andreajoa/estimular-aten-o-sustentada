import type { Metadata, Viewport } from "next";
import AppShell from "./components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Atenção em Jogo | Margareth Almeida",
    template: "%s | Atenção em Jogo",
  },
  description: "Jogos curtos e acolhedores para praticar atenção visual, memória de trabalho e controle da resposta.",
  applicationName: "Atenção em Jogo",
  category: "education",
  creator: "Margareth Almeida",
  authors: [{ name: "Margareth Almeida", url: "https://www.instagram.com/neuromargarethapoio/" }],
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Atenção em Jogo",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09274B",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
