import type { Metadata, Viewport } from "next";
import AppShell from "./components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Atenção em Jogo | Margareth Almeida",
    template: "%s | Atenção em Jogo",
  },
  metadataBase: new URL("https://atencao-em-jogo.neuromargareth.com.br"),
  description: "Jogos curtos e acolhedores para praticar atenção visual, memória de trabalho e controle da resposta.",
  keywords: ["jogos para treinar atenção em crianças", "atividade para criança com TDAH online grátis", "jogo de atenção sustentada", "exercício de memória de trabalho infantil", "jogos educativos neuropsicopedagogia", "como melhorar a atenção da criança em casa"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: "Atenção em Jogo", title: "Atenção em Jogo — jogos gratuitos para praticar atenção", description: "Jogos curtos e acolhedores para praticar atenção visual, memória de trabalho e controle da resposta. Sem anúncios e sem cadastro." },
  applicationName: "Atenção em Jogo",
  category: "education",
  creator: "Margareth Almeida",
  authors: [{ name: "Margareth Almeida", url: "https://neuromargareth.com.br/" }],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Person\", \"@id\": \"https://neuromargareth.com.br/#margareth\", \"name\": \"Margareth Almeida\", \"jobTitle\": \"Neuropsicopedagoga\", \"url\": \"https://neuromargareth.com.br/\", \"email\": \"contato@neuromargareth.com.br\", \"telephone\": \"+55 13 97814-1244\", \"address\": {\"@type\": \"PostalAddress\", \"streetAddress\": \"Avenida Ana Costa, 79A, Conjunto 12, Sala 1\", \"addressLocality\": \"Santos\", \"addressRegion\": \"SP\", \"postalCode\": \"11060-001\", \"addressCountry\": \"BR\"}, \"sameAs\": [\"https://www.instagram.com/neuromargarethapoio/\", \"https://www.tiktok.com/@neuromargarethapoio\"]}, {\"@type\": \"WebApplication\", \"name\": \"Atenção em Jogo\", \"url\": \"https://atencao-em-jogo.neuromargareth.com.br/\", \"applicationCategory\": \"EducationalApplication\", \"operatingSystem\": \"Web\", \"inLanguage\": \"pt-BR\", \"isAccessibleForFree\": true, \"offers\": {\"@type\": \"Offer\", \"price\": \"0\", \"priceCurrency\": \"BRL\"}, \"description\": \"Jogos curtos e gratuitos para praticar atenção visual, memória de trabalho e controle da resposta, com dicas para adultos. Não é diagnóstico nem substitui acompanhamento profissional.\", \"author\": {\"@id\": \"https://neuromargareth.com.br/#margareth\"}, \"publisher\": {\"@id\": \"https://neuromargareth.com.br/#margareth\"}}]}" }} />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
