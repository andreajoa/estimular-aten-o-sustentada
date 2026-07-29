"use client";

import Link from "next/link";
import { games } from "../data/appData";
import { gameLabel, useProgress } from "../lib/progress";

export default function HomeClient() {
  const progress = useProgress();
  const lastSession = progress.sessions[0];

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="trust-pill"><span aria-hidden="true">✓</span> Jogos curtos, sem anúncios e sem pressão</div>
            <p className="eyebrow">ATENÇÃO EM JOGO</p>
            <h1>Praticar o foco pode ser simples, leve e divertido.</h1>
            <p className="hero-lead">
              Três jogos responsivos para a criança praticar atenção visual, sequência e controle da resposta — no celular, tablet ou computador.
            </p>
            <div className="hero-actions">
              <Link href="/jogos" className="button button-light button-large">Começar uma rodada <span>→</span></Link>
              <Link href="/dicas" className="button button-ghost button-large">Como usar com a criança</Link>
            </div>
            <div className="hero-facts" aria-label="Características do aplicativo">
              <span>Sem cadastro</span>
              <span>Funciona offline</span>
              <span>Dados no aparelho</span>
            </div>
          </div>

          <div className="hero-demo" aria-label="Prévia do aplicativo">
            <div className="demo-top">
              <div>
                <small>UMA RODADA POR VEZ</small>
                <strong>{lastSession ? "Última prática salva" : "Pronto para começar"}</strong>
              </div>
              <span className="demo-status">{lastSession ? `${lastSession.accuracy}%` : "Leve"}</span>
            </div>

            <div className="demo-target">
              <span>ENCONTRE O ALVO</span>
              <strong>⭐</strong>
            </div>

            <div className="demo-grid" aria-hidden="true">
              {["🐶", "⭐", "🍎", "🦊", "🚗", "⭐", "🦋", "🐼", "⭐", "🎈", "🌸", "🧩"].map((symbol, index) => (
                <div key={`${symbol}-${index}`} className={symbol === "⭐" ? "demo-hit" : ""}>{symbol}</div>
              ))}
            </div>

            <div className="demo-footer">
              <span>{lastSession ? gameLabel(lastSession.gameId) : "Busca visual"}</span>
              <strong>{lastSession ? "Histórico atualizado" : "3 alvos para encontrar"}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ESCOLHA O DESAFIO</p>
            <h2>Três formas de praticar sem transformar o momento em cobrança</h2>
          </div>
          <Link href="/jogos" className="text-link">Ver todos os jogos <span>→</span></Link>
        </div>

        <div className="game-card-grid">
          {games.map((game, index) => (
            <Link
              href={`/jogos?jogo=${game.id}`}
              key={game.id}
              className={`feature-card feature-${game.color}`}
            >
              <div className="feature-number">0{index + 1}</div>
              <div className="feature-icon" aria-hidden="true">{game.emoji}</div>
              <h3>{game.title}</h3>
              <p>{game.description}</p>
              <div className="feature-skill"><span>Pratica</span>{game.skill}</div>
              <strong className="feature-cta">Abrir jogo <span>→</span></strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell how-grid">
          <div className="how-copy">
            <p className="eyebrow">PARA PAIS E EDUCADORES</p>
            <h2>O adulto prepara. A criança joga. O aplicativo registra.</h2>
            <p>O histórico ajuda a lembrar o que foi praticado. Ele não transforma a rodada em laudo, nota escolar ou medida clínica.</p>
            <Link href="/dicas" className="button button-primary">Ler orientações de uso</Link>
          </div>
          <ol className="step-list">
            <li><span>1</span><div><strong>Comece no leve</strong><p>Escolha um jogo e faça apenas uma rodada para conhecer.</p></div></li>
            <li><span>2</span><div><strong>Observe a experiência</strong><p>Veja se a criança compreendeu, aceitou e conseguiu se manter disponível.</p></div></li>
            <li><span>3</span><div><strong>Ajuste sem pressão</strong><p>Mantenha, reduza ou aumente o nível conforme a resposta daquela criança.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="section shell">
        <div className="history-callout">
          <div className="history-icon" aria-hidden="true">▥</div>
          <div>
            <p className="eyebrow">HISTÓRICO HONESTO</p>
            <h2>{progress.sessions.length === 0 ? "Sua primeira rodada ainda não foi registrada" : `${progress.sessions.length} rodada${progress.sessions.length === 1 ? "" : "s"} salva${progress.sessions.length === 1 ? "" : "s"} neste aparelho`}</h2>
            <p>Veja tempo, precisão e jogos praticados. Nenhum dado é enviado para uma conta externa.</p>
          </div>
          <Link href={progress.sessions.length ? "/progresso" : "/jogos"} className="button button-primary">
            {progress.sessions.length ? "Abrir histórico" : "Fazer primeira rodada"}
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div>
            <strong>Atenção em Jogo</strong>
            <p>Uma ferramenta educativa de Margareth Almeida.</p>
          </div>
          <p>Material educativo. Não realiza diagnóstico e não substitui avaliação individual.</p>
        </div>
      </footer>
    </main>
  );
}
