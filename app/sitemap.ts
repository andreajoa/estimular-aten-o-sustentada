import type { MetadataRoute } from "next";

const BASE = "https://atencao-em-jogo.neuromargareth.com.br";
const paginas = ["/", "/jogos", "/jogos/busca-visual", "/jogos/sequencia-visual", "/jogos/alvo-certo", "/dicas"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map((p) => ({ url: BASE + p, lastModified: new Date("2026-12-17"), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
