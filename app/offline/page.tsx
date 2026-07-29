import Link from "next/link";

export const metadata = {
  title: "Sem internet",
};

export default function OfflinePage() {
  return (
    <main className="page page-centered">
      <section className="empty-state">
        <div className="empty-icon" aria-hidden="true">☁</div>
        <p className="eyebrow">SEM INTERNET</p>
        <h1>Esta tela ainda não foi salva no aparelho</h1>
        <p>Quando a conexão voltar, abra o jogo uma vez. Depois ele poderá funcionar offline.</p>
        <Link href="/" className="button button-primary">Tentar novamente</Link>
      </section>
    </main>
  );
}
