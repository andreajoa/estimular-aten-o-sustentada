import { Suspense } from "react";
import Games from "../components/Games";

export default function JogosPage() {
  return (
    <Suspense fallback={<main className="page page-centered"><div className="loading-card">Preparando os jogos…</div></main>}>
      <Games />
    </Suspense>
  );
}
