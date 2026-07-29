export type GameId = "busca-visual" | "sequencia-visual" | "alvo-certo";
export type Difficulty = "leve" | "medio" | "desafio";

export const difficultyLabels: Record<Difficulty, string> = {
  leve: "Começar leve",
  medio: "Nível médio",
  desafio: "Mais desafio",
};

export const games = [
  {
    id: "busca-visual" as const,
    legacyIds: ["caca", "caca-aos-detalhes"],
    title: "Busca visual",
    emoji: "🔎",
    description: "Encontre todos os símbolos iguais ao alvo sem tocar nos distratores.",
    skill: "Varredura visual e manutenção do foco",
    color: "mint",
  },
  {
    id: "sequencia-visual" as const,
    legacyIds: ["memoria", "memoria-sequencial"],
    title: "Sequência visual",
    emoji: "🧩",
    description: "Observe, guarde a ordem e reconstrua a sequência.",
    skill: "Atenção visual e memória de trabalho",
    color: "rose",
  },
  {
    id: "alvo-certo" as const,
    legacyIds: ["relogio", "desafio-relogio"],
    title: "Alvo certo",
    emoji: "🎯",
    description: "Decida se o símbolo mostrado é ou não o alvo combinado.",
    skill: "Atenção sustentada e controle da resposta",
    color: "amber",
  },
];

export function normalizeGameId(id: string): GameId | null {
  const game = games.find((item) => item.id === id || item.legacyIds.includes(id));
  return game?.id ?? null;
}
