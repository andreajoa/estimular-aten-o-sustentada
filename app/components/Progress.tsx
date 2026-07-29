"use client";

import Link from "next/link";
import { difficultyLabels } from "../data/appData";
import { gameLabel, resetProgress, useProgress } from "../lib/progress";

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return remainder ? `${minutes}min ${remainder}s` : `${minutes}min`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function Progress() {
  const data = useProgress();
  const totalSeconds = data.sessions.reduce((sum, session) => sum + session.durationSeconds, 0);
  const averageAccuracy = data.sessions.length
    ? Math.round(data.sessions.reduce((sum, session) => sum + session.accuracy, 0) / data.sessions.length)
    : 0;
  const gameCount = new Set(data.sessions.map((session) => session.gameId)).size;
  const chartSessions = [...data.sessions].slice(0, 7).reverse();

  function clearHistory() {
    if (window.confirm("Apagar todo o histórico salvo neste aparelho? Esta ação não pode ser desfeita.")) {
      resetProgress();
    }
  }

  if (data.sessions.length === 0) {
    return (
      <main className="page">
        <header className="page-hero compact-hero">
          <div className="shell">
            <p className="eyebrow">HISTÓRICO DE PRÁTICA</p>
            <h1>Dados reais, sem porcentagem inventada de evolução</h1>
            <p>O aplicativo registra somente as rodadas realizadas neste aparelho.</p>
          </div>
        </header>
        <section className="shell section">
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">▥</div>
            <p className="eyebrow">AINDA ESTÁ VAZIO</p>
            <h2>Faça a primeira rodada para criar o histórico</h2>
            <p>Depois você verá o jogo, o nível, o tempo usado e a precisão daquela rodada.</p>
            <Link href="/jogos" className="button button-primary">Começar agora</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="page-hero compact-hero">
        <div className="shell">
          <p className="eyebrow">HISTÓRICO DE PRÁTICA</p>
          <h1>Veja o que foi jogado, sem transformar desempenho em diagnóstico</h1>
          <p>Todos os dados ficam somente neste aparelho e podem ser apagados quando você quiser.</p>
        </div>
      </header>

      <section className="shell section progress-section">
        <div className="metric-grid">
          <article><span>RODADAS</span><strong>{data.sessions.length}</strong><p>concluídas</p></article>
          <article><span>TEMPO TOTAL</span><strong>{formatDuration(totalSeconds)}</strong><p>em jogo</p></article>
          <article><span>PRECISÃO MÉDIA</span><strong>{averageAccuracy}%</strong><p>nas rodadas</p></article>
          <article><span>JOGOS</span><strong>{gameCount}/3</strong><p>experimentados</p></article>
        </div>

        <div className="progress-grid">
          <article className="panel chart-panel">
            <div className="panel-heading">
              <div><p className="eyebrow">ÚLTIMAS RODADAS</p><h2>Precisão registrada</h2></div>
              <span>Não é medida clínica</span>
            </div>
            <div className="bar-chart" aria-label="Precisão das últimas sete rodadas">
              {chartSessions.map((session) => (
                <div key={session.id}>
                  <span className="bar-value">{session.accuracy}%</span>
                  <div className="bar-track"><span style={{ height: `${Math.max(6, session.accuracy)}%` }} /></div>
                  <small>{gameLabel(session.gameId).split(" ")[0]}</small>
                </div>
              ))}
            </div>
          </article>

          <article className="panel privacy-panel">
            <div className="privacy-mark" aria-hidden="true">✓</div>
            <p className="eyebrow">PRIVACIDADE</p>
            <h2>Sem conta, anúncios ou rastreamento da criança</h2>
            <p>O histórico usa o armazenamento do navegador. Se os dados do navegador forem apagados, o histórico também será.</p>
            <button type="button" className="text-button danger-text" onClick={clearHistory}>Apagar meu histórico</button>
          </article>
        </div>

        <article className="panel history-panel">
          <div className="panel-heading">
            <div><p className="eyebrow">DETALHES</p><h2>Rodadas recentes</h2></div>
            <Link href="/jogos" className="button button-primary">Jogar novamente</Link>
          </div>
          <div className="history-table" role="table" aria-label="Histórico das rodadas">
            <div className="history-row history-head" role="row">
              <span role="columnheader">Jogo</span>
              <span role="columnheader">Nível</span>
              <span role="columnheader">Precisão</span>
              <span role="columnheader">Tempo</span>
              <span role="columnheader">Data</span>
            </div>
            {data.sessions.slice(0, 12).map((session) => (
              <div className="history-row" role="row" key={session.id}>
                <strong role="cell">{gameLabel(session.gameId)}</strong>
                <span role="cell">{difficultyLabels[session.difficulty]}</span>
                <span role="cell"><b>{session.accuracy}%</b> · {session.correct} certas</span>
                <span role="cell">{formatDuration(session.durationSeconds)}</span>
                <span role="cell">{formatDate(session.playedAt)}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
