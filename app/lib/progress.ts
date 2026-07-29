"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Difficulty, GameId } from "../data/appData";

export type PracticeSession = {
  id: string;
  gameId: GameId;
  difficulty: Difficulty;
  playedAt: string;
  durationSeconds: number;
  correct: number;
  errors: number;
  accuracy: number;
};

export type ProgressData = {
  version: 2;
  sessions: PracticeSession[];
};

const STORAGE_KEY = "atencao-em-jogo-progress-v2";
const EVENT_NAME = "atencao-em-jogo:progress";
const EMPTY_RAW = JSON.stringify({ version: 2, sessions: [] } satisfies ProgressData);

function safeParse(raw: string): ProgressData {
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    if (parsed.version === 2 && Array.isArray(parsed.sessions)) {
      return { version: 2, sessions: parsed.sessions.slice(0, 200) as PracticeSession[] };
    }
  } catch {
    // Dados inválidos são ignorados para o app continuar utilizável.
  }
  return JSON.parse(EMPTY_RAW) as ProgressData;
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_RAW;
}

function getServerSnapshot() {
  return EMPTY_RAW;
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

function writeProgress(data: ProgressData) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function useProgress() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => safeParse(raw), [raw]);
}

export function recordSession(session: Omit<PracticeSession, "id" | "playedAt" | "accuracy">) {
  const current = safeParse(getSnapshot());
  const attempts = session.correct + session.errors;
  const accuracy = attempts === 0 ? 0 : Math.round((session.correct / attempts) * 100);
  const next: PracticeSession = {
    ...session,
    id: `${Date.now()}-${current.sessions.length}`,
    playedAt: new Date().toISOString(),
    accuracy,
  };

  writeProgress({
    version: 2,
    sessions: [next, ...current.sessions].slice(0, 200),
  });

  return next;
}

export function resetProgress() {
  writeProgress({ version: 2, sessions: [] });
}

export function gameLabel(gameId: GameId) {
  if (gameId === "busca-visual") return "Busca visual";
  if (gameId === "sequencia-visual") return "Sequência visual";
  return "Alvo certo";
}
