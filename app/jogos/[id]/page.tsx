import { redirect } from "next/navigation";
import { normalizeGameId } from "../../data/appData";

export default async function JogoDetalhe({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const gameId = normalizeGameId(id);
  redirect(gameId ? `/jogos?jogo=${gameId}` : "/jogos");
}
