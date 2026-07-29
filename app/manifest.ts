import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Atenção em Jogo — Margareth Almeida",
    short_name: "Atenção em Jogo",
    description: "Jogos curtos e acolhedores para praticar atenção visual, memória de trabalho e controle da resposta.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
    orientation: "any",
    background_color: "#FFF8F3",
    theme_color: "#09274B",
    categories: ["education", "kids", "games"],
    lang: "pt-BR",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Começar um jogo",
        short_name: "Jogar",
        description: "Abrir a seleção de jogos",
        url: "/jogos?source=shortcut",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192" }],
      },
      {
        name: "Ver histórico",
        short_name: "Histórico",
        description: "Abrir o histórico de prática",
        url: "/progresso?source=shortcut",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192" }],
      },
    ],
  };
}
