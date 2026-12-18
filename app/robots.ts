import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/progresso", "/offline"] }], sitemap: "https://atencao-em-jogo.neuromargareth.com.br/sitemap.xml" };
}
