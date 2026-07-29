"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  difficultyLabels,
  games,
  normalizeGameId,
  type Difficulty,
  type GameId,
} from "../data/appData";
import { recordSession, type PracticeSession } from "../lib/progress";

const symbols = ["🐶", "🐱", "🦊", "🐼", "🍎", "🚗", "🎈", "🦋", "🌸", "🧩", "⭐", "🐸"];
const similarSymbols = ["●", "○", "◉", "◎", "◆", "◇", "■", "□"];
const memoryChoices: Record<Difficulty, string[]> = {
  leve: symbols.slice(0, 6),
  medio: symbols.slice(0, 8),
  desafio: symbols.slice(0, 8),
};
const targetPools: Record<Difficulty, string[]> = {
  leve: symbols.slice(0, 5),
  medio: symbols.slice(0, 8),
  desafio: similarSymbols,
};

const difficultyHelp: Record<Difficulty, string> = {
  leve: "Menos itens e diferenças maiores.",
  medio: "Mais itens e uma sequência maior.",
  desafio: "Mais estímulos e diferenças mais sutis.",
};

function seeded(seed: number) {
  const value = Math.sin(seed * 999) * 10000;
  return value - Math.floor(value);
}

function shuffleWithSeed<T>(items: T[], seed: number) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(seeded(seed + index * 17) * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function durationFrom(startedAt: number | null) {
  if (!startedAt) return 1;
  return Math.max(1, Math.round((Date.now() - startedAt) / 1000));
}

function startClock() {
  return Date.now();
}

function ResultCard({
  session,
  onNext,
}: {
  session: PracticeSession;
  onNext: () => void;
}) {
  const message =
    session.accuracy >= 90
      ? "Você observou com muito cuidado."
      : session.accuracy >= 70
        ? "Boa prática. Seu foco ficou no desafio."
        : "Você terminou. Agora vale tentar uma versão mais leve.";

  return (
    <section className="result-card" aria-live="polite">
      <div className="result-celebration" aria-hidden="true">✦</div>
      <p className="eyebrow">RODADA CONCLUÍDA</p>
      <h3>{message}</h3>
      <div className="result-metrics">
        <div><strong>{session.accuracy}%</strong><span>de precisão</span></div>
        <div><strong>{session.correct}</strong><span>respostas certas</span></div>
        <div><strong>{session.durationSeconds}s</strong><span>nesta rodada</span></div>
      </div>
      <button type="button" className="button button-primary button-full" onClick={onNext}>
        Jogar outra rodada
      </button>
      <p className="fine-print">Este resultado descreve apenas a rodada. Ele não mede diagnóstico nem desenvolvimento clínico.</p>
    </section>
  );
}

function SearchGame({ difficulty }: { difficulty: Difficulty }) {
  const [round, setRound] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);
  const [errors, setErrors] = useState(0);
  const [result, setResult] = useState<PracticeSession | null>(null);
  const startedAt = useRef<number | null>(null);

  const config = difficulty === "leve"
    ? { cells: 12, targets: 3 }
    : difficulty === "medio"
      ? { cells: 20, targets: 4 }
      : { cells: 30, targets: 5 };

  const board = useMemo(() => {
    const targetIndex = (round * 3 + config.cells) % symbols.length;
    const target = symbols[targetIndex];
    const distractors = symbols.filter((item) => item !== target);
    const cells = [
      ...Array.from({ length: config.targets }, () => target),
      ...Array.from(
        { length: config.cells - config.targets },
        (_, index) => distractors[(index + round * 2) % distractors.length],
      ),
    ];
    return { target, cells: shuffleWithSeed(cells, round * 41 + config.cells) };
  }, [config.cells, config.targets, round]);

  const correctSelected = selected.filter((index) => board.cells[index] === board.target).length;

  function choose(index: number) {
    if (selected.includes(index) || result) return;
    if (!startedAt.current) startedAt.current = startClock();

    const nextSelected = [...selected, index];
    setSelected(nextSelected);

    if (board.cells[index] !== board.target) {
      setErrors((current) => current + 1);
      return;
    }

    if (correctSelected + 1 === config.targets) {
      const session = recordSession({
        gameId: "busca-visual",
        difficulty,
        durationSeconds: durationFrom(startedAt.current),
        correct: config.targets,
        errors,
      });
      setResult(session);
    }
  }

  function nextRound() {
    setRound((current) => current + 1);
    setSelected([]);
    setErrors(0);
    setResult(null);
    startedAt.current = null;
  }

  if (result) return <ResultCard session={result} onNext={nextRound} />;

  return (
    <section className="game-stage" aria-labelledby="search-instruction">
      <div className="game-instruction">
        <div>
          <p className="eyebrow">SEU ALVO</p>
          <h2 id="search-instruction">Encontre todos os <span className="target-symbol">{board.target}</span></h2>
        </div>
        <div className="round-count" aria-label={`${correctSelected} de ${config.targets} encontrados`}>
          <strong>{correctSelected}/{config.targets}</strong>
          <span>encontrados</span>
        </div>
      </div>

      <div className={`search-grid search-grid-${difficulty}`}>
        {board.cells.map((symbol, index) => {
          const wasSelected = selected.includes(index);
          const isCorrect = symbol === board.target;
          return (
            <button
              type="button"
              key={`${round}-${index}`}
              onClick={() => choose(index)}
              disabled={wasSelected}
              aria-label={wasSelected && isCorrect ? `${symbol}, encontrado` : `Símbolo ${symbol}`}
              className={`symbol-button ${wasSelected ? (isCorrect ? "is-correct" : "is-error") : ""}`}
            >
              {symbol}
              {wasSelected && <span className="answer-mark" aria-hidden="true">{isCorrect ? "✓" : "×"}</span>}
            </button>
          );
        })}
      </div>
      <p className="game-note">Sem cronômetro. Observe com calma e toque uma vez em cada item.</p>
    </section>
  );
}

function MemoryGame({ difficulty }: { difficulty: Difficulty }) {
  const [round, setRound] = useState(1);
  const [phase, setPhase] = useState<"ready" | "show" | "answer" | "result">("ready");
  const [answer, setAnswer] = useState<string[]>([]);
  const [result, setResult] = useState<PracticeSession | null>(null);
  const startedAt = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const length = difficulty === "leve" ? 3 : difficulty === "medio" ? 4 : 5;
  const showTime = difficulty === "leve" ? 4200 : difficulty === "medio" ? 3600 : 3200;
  const choices = memoryChoices[difficulty];

  const sequence = useMemo(
    () => Array.from({ length }, (_, index) => choices[(round * 2 + index * 3) % choices.length]),
    [choices, length, round],
  );

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  function start() {
    if (timerRef.current) clearTimeout(timerRef.current);
    startedAt.current = startClock();
    setAnswer([]);
    setPhase("show");
    timerRef.current = window.setTimeout(() => setPhase("answer"), showTime);
  }

  function choose(symbol: string) {
    if (phase !== "answer") return;
    const next = [...answer, symbol];
    setAnswer(next);

    if (next.length === sequence.length) {
      const correct = next.filter((item, index) => item === sequence[index]).length;
      const session = recordSession({
        gameId: "sequencia-visual",
        difficulty,
        durationSeconds: durationFrom(startedAt.current),
        correct,
        errors: sequence.length - correct,
      });
      setResult(session);
      setPhase("result");
    }
  }

  function nextRound() {
    setRound((current) => current + 1);
    setAnswer([]);
    setResult(null);
    setPhase("ready");
    startedAt.current = null;
  }

  if (phase === "result" && result) return <ResultCard session={result} onNext={nextRound} />;

  if (phase === "ready") {
    return (
      <section className="game-stage game-ready">
        <div className="ready-visual" aria-hidden="true">1 · 2 · 3</div>
        <p className="eyebrow">SEQUÊNCIA VISUAL</p>
        <h2>Observe {length} símbolos e repita na mesma ordem</h2>
        <p>Os símbolos ficam visíveis por alguns segundos. Você poderá responder no seu ritmo.</p>
        <button type="button" className="button button-primary" onClick={start}>Mostrar sequência</button>
      </section>
    );
  }

  if (phase === "show") {
    return (
      <section className="game-stage memory-show" aria-live="polite">
        <p className="eyebrow">OBSERVE COM CALMA</p>
        <h2>Guarde esta ordem</h2>
        <div className="memory-sequence">
          {sequence.map((symbol, index) => (
            <div key={`${symbol}-${index}`}><span>{index + 1}</span>{symbol}</div>
          ))}
        </div>
        <div className="memory-timer" style={{ "--show-time": `${showTime}ms` } as React.CSSProperties}><span /></div>
      </section>
    );
  }

  return (
    <section className="game-stage" aria-labelledby="memory-instruction">
      <div className="game-instruction">
        <div>
          <p className="eyebrow">AGORA É SUA VEZ</p>
          <h2 id="memory-instruction">Monte a sequência</h2>
        </div>
        <div className="round-count"><strong>{answer.length}/{sequence.length}</strong><span>escolhidos</span></div>
      </div>
      <div className="answer-slots" aria-label="Sua resposta">
        {sequence.map((_, index) => <div key={index}>{answer[index] ?? <span>{index + 1}</span>}</div>)}
      </div>
      <div className="choice-grid">
        {choices.map((symbol) => (
          <button type="button" key={symbol} onClick={() => choose(symbol)} className="symbol-button" aria-label={`Escolher ${symbol}`}>
            {symbol}
          </button>
        ))}
      </div>
    </section>
  );
}

function TargetGame({ difficulty }: { difficulty: Difficulty }) {
  const [round, setRound] = useState(1);
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [errors, setErrors] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "error" | null>(null);
  const [result, setResult] = useState<PracticeSession | null>(null);
  const startedAt = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const length = difficulty === "leve" ? 12 : difficulty === "medio" ? 18 : 24;
  const pool = targetPools[difficulty];
  const target = pool[(round * 3) % pool.length];
  const sequence = useMemo(
    () => {
      const distractors = pool.filter((symbol) => symbol !== target);
      return Array.from({ length }, (_, position) => (
        position % 3 === 0 ? target : distractors[(position * 2 + round + 1) % distractors.length]
      ));
    },
    [length, pool, round, target],
  );

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  function start() {
    startedAt.current = startClock();
    setStarted(true);
  }

  function respond(saysTarget: boolean) {
    if (feedback || result) return;
    const isTarget = sequence[index] === target;
    const wasCorrect = saysTarget === isTarget;
    const nextCorrect = correct + (wasCorrect ? 1 : 0);
    const nextErrors = errors + (wasCorrect ? 0 : 1);

    setCorrect(nextCorrect);
    setErrors(nextErrors);
    setFeedback(wasCorrect ? "correct" : "error");

    timerRef.current = window.setTimeout(() => {
      if (index === sequence.length - 1) {
        const session = recordSession({
          gameId: "alvo-certo",
          difficulty,
          durationSeconds: durationFrom(startedAt.current),
          correct: nextCorrect,
          errors: nextErrors,
        });
        setResult(session);
        return;
      }
      setIndex((current) => current + 1);
      setFeedback(null);
    }, 340);
  }

  function nextRound() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setRound((current) => current + 1);
    setStarted(false);
    setIndex(0);
    setCorrect(0);
    setErrors(0);
    setFeedback(null);
    setResult(null);
    startedAt.current = null;
  }

  if (result) return <ResultCard session={result} onNext={nextRound} />;

  if (!started) {
    return (
      <section className="game-stage game-ready">
        <div className="target-demo" aria-hidden="true">{target}</div>
        <p className="eyebrow">ALVO CERTO</p>
        <h2>Responda “é o alvo” somente quando aparecer {target}</h2>
        <p>Não há limite de tempo. Observe primeiro e escolha depois.</p>
        <button type="button" className="button button-primary" onClick={start}>Começar rodada</button>
      </section>
    );
  }

  return (
    <section className="game-stage target-stage" aria-labelledby="target-instruction">
      <div className="target-topline">
        <div><span>ALVO</span><strong>{target}</strong></div>
        <p>{index + 1} de {sequence.length}</p>
      </div>
      <div
        className={`current-stimulus ${feedback ? `feedback-${feedback}` : ""}`}
        aria-live="polite"
      >
        {sequence[index]}
        {feedback && <span aria-hidden="true">{feedback === "correct" ? "✓" : "×"}</span>}
      </div>
      <h2 id="target-instruction" className="sr-only">O símbolo mostrado é o alvo?</h2>
      <div className="target-actions">
        <button type="button" className="button answer-no" onClick={() => respond(false)} disabled={Boolean(feedback)}>
          Não é
        </button>
        <button type="button" className="button answer-yes" onClick={() => respond(true)} disabled={Boolean(feedback)}>
          É o alvo
        </button>
      </div>
      <div className="trial-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / sequence.length) * 100}%` }} /></div>
    </section>
  );
}

export default function Games() {
  const searchParams = useSearchParams();
  const requested = normalizeGameId(searchParams.get("jogo") ?? "");
  const [active, setActive] = useState<GameId>(requested ?? "busca-visual");
  const [difficulty, setDifficulty] = useState<Difficulty>("leve");
  const current = games.find((game) => game.id === active) ?? games[0];

  return (
    <main className="page games-page">
      <header className="page-hero compact-hero">
        <div className="shell">
          <p className="eyebrow">SESSÕES CURTAS · SEM ANÚNCIOS</p>
          <h1>Escolha um desafio e comece no nível mais confortável</h1>
          <p>Cada rodada registra apenas o que aconteceu no jogo. A criança pode parar quando quiser.</p>
        </div>
      </header>

      <section className="shell game-layout">
        <aside className="game-controls" aria-label="Configuração do jogo">
          <div className="control-block">
            <p className="control-label">1. Escolha o jogo</p>
            <div className="game-tabs">
              {games.map((game) => (
                <button
                  type="button"
                  key={game.id}
                  onClick={() => setActive(game.id)}
                  aria-pressed={active === game.id}
                  className={active === game.id ? "is-active" : ""}
                >
                  <span aria-hidden="true">{game.emoji}</span>
                  <div><strong>{game.title}</strong><small>{game.skill}</small></div>
                </button>
              ))}
            </div>
          </div>

          <div className="control-block">
            <p className="control-label">2. Ajuste o nível</p>
            <div className="difficulty-picker">
              {(Object.keys(difficultyLabels) as Difficulty[]).map((level) => (
                <button
                  type="button"
                  key={level}
                  onClick={() => setDifficulty(level)}
                  aria-pressed={difficulty === level}
                  className={difficulty === level ? "is-active" : ""}
                >
                  {difficultyLabels[level]}
                </button>
              ))}
            </div>
            <p className="control-help">{difficultyHelp[difficulty]}</p>
          </div>
        </aside>

        <div className="game-area">
          <div className={`game-heading game-color-${current.color}`}>
            <div className="game-heading-icon" aria-hidden="true">{current.emoji}</div>
            <div>
              <p className="eyebrow">JOGO ATUAL</p>
              <h2>{current.title}</h2>
              <p>{current.description}</p>
            </div>
          </div>

          <div key={`${active}-${difficulty}`}>
            {active === "busca-visual" && <SearchGame difficulty={difficulty} />}
            {active === "sequencia-visual" && <MemoryGame difficulty={difficulty} />}
            {active === "alvo-certo" && <TargetGame difficulty={difficulty} />}
          </div>
        </div>
      </section>
    </main>
  );
}
