/**
 * Practice results, kept on the student's own device. Nothing is sent anywhere
 * and there is no account. Each question keeps only its latest result, so a
 * retry that goes right replaces an earlier miss.
 */

import { ROUNDS_KEY } from './quizRounds';

const KEY = 'au-practice-v1';
const CHANGED = 'au-practice-changed';

export interface Result {
  /** The chapter the question belongs to. */
  c: string;
  ok: boolean;
}

export type Results = Record<string, Result>;

export interface WeakChapter {
  chapterId: string;
  right: number;
  total: number;
}

/** Chapters with at least `minAnswered` answers and under `ceiling` right, weakest first. */
export function weakChapters(results: Results, options: { minAnswered?: number; ceiling?: number; limit?: number } = {}): WeakChapter[] {
  const { minAnswered = 3, ceiling = 0.7, limit = 4 } = options;
  const byChapter = new Map<string, WeakChapter>();
  for (const r of Object.values(results)) {
    const row = byChapter.get(r.c) ?? { chapterId: r.c, right: 0, total: 0 };
    row.total += 1;
    if (r.ok) row.right += 1;
    byChapter.set(r.c, row);
  }
  return [...byChapter.values()]
    .filter((c) => c.total >= minAnswered && c.right / c.total < ceiling)
    .sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total)
    .slice(0, limit);
}

/** Parse what was stored, ignoring anything that is not the expected shape. */
export function parseResults(raw: string | null): Results {
  if (!raw) return {};
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
    const out: Results = {};
    for (const [id, r] of Object.entries(value as Record<string, unknown>)) {
      if (r && typeof r === 'object' && typeof (r as Result).c === 'string' && typeof (r as Result).ok === 'boolean') {
        out[id] = { c: (r as Result).c, ok: (r as Result).ok };
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function recordAnswer(questionId: string, chapterId: string, ok: boolean): void {
  try {
    const all = parseResults(window.localStorage.getItem(KEY));
    all[questionId] = { c: chapterId, ok };
    window.localStorage.setItem(KEY, JSON.stringify(all));
    window.dispatchEvent(new Event(CHANGED));
  } catch {
    // Private browsing or a full disk: practice still works, it just is not remembered.
  }
}

export function clearResults(): void {
  try {
    window.localStorage.removeItem(KEY);
    window.localStorage.removeItem(ROUNDS_KEY);
    window.dispatchEvent(new Event(CHANGED));
  } catch {
    // Nothing to clear.
  }
}

/** For useSyncExternalStore: the stored text, which stays the same until something changes. */
export function subscribeResults(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(CHANGED, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CHANGED, callback);
  };
}

export function readStoredResults(): string | null {
  try {
    return window.localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
