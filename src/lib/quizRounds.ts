/**
 * Picks the questions for a short review, and keeps a student's place in a
 * quiz on their own device so a refresh or a closed tab doesn't lose it.
 */
import type { QuizItem } from './study';
import type { Results } from './progress';

export const ROUNDS_KEY = 'au-quiz-rounds-v1';
const DAY = 24 * 60 * 60 * 1000;

function shuffled<T>(list: T[], random: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * A short review of n questions: ones the student hasn't seen come first, then
 * ones they missed, then ones they got right. Chapters take turns, so the set
 * covers the whole unit. The result is in chapter order.
 */
export function pickReview(pool: QuizItem[], results: Results, n: number, random: () => number = Math.random): QuizItem[] {
  if (pool.length <= n) return pool;
  const rank = (i: QuizItem) => {
    const r = results[i.question.id];
    return !r ? 0 : r.ok ? 2 : 1;
  };
  const picked = new Set<QuizItem>();
  for (const level of [0, 1, 2]) {
    const byChapter = new Map<string, QuizItem[]>();
    for (const item of shuffled(pool.filter((i) => rank(i) === level), random)) {
      byChapter.set(item.chapter.id, [...(byChapter.get(item.chapter.id) ?? []), item]);
    }
    const queues = shuffled([...byChapter.values()], random);
    while (picked.size < n && queues.some((q) => q.length > 0)) {
      for (const queue of queues) {
        const item = queue.shift();
        if (item && picked.size < n) picked.add(item);
      }
    }
  }
  return pool.filter((i) => picked.has(i));
}

export interface SavedRound {
  /** Question ids, in the order asked. */
  ids: string[];
  index: number;
  /** The option chosen for each question that has been checked. */
  answers: Record<string, number>;
  retrying: boolean;
  finished: boolean;
  /** When it was last saved, in milliseconds. */
  at: number;
}

type Store = { rounds: Record<string, SavedRound>; modes: Record<string, string> };

function isRound(value: unknown): value is SavedRound {
  if (!value || typeof value !== 'object') return false;
  const r = value as SavedRound;
  return (
    Array.isArray(r.ids) &&
    r.ids.length > 0 &&
    r.ids.every((id) => typeof id === 'string') &&
    Number.isInteger(r.index) &&
    r.index >= 0 &&
    r.index < r.ids.length &&
    !!r.answers &&
    typeof r.answers === 'object' &&
    typeof r.at === 'number'
  );
}

function read(): Store {
  try {
    const value = JSON.parse(window.localStorage.getItem(ROUNDS_KEY) ?? '{}') as Partial<Store> | null;
    return { rounds: value?.rounds ?? {}, modes: value?.modes ?? {} };
  } catch {
    return { rounds: {}, modes: {} };
  }
}

function write(store: Store) {
  try {
    window.localStorage.setItem(ROUNDS_KEY, JSON.stringify(store));
  } catch {
    // Storage blocked: the quiz still works, it just isn't remembered.
  }
}

/** The round left in this place, or null when there is none worth going back to. */
export function restoreRound(saved: unknown, pool: QuizItem[], now: number): { round: QuizItem[]; saved: SavedRound } | null {
  if (!isRound(saved)) return null;
  // Finished results survive a refresh, not a new day.
  if (saved.finished && now - saved.at > DAY) return null;
  const byId = new Map(pool.map((i) => [i.question.id, i]));
  const round = saved.ids.map((id) => byId.get(id));
  // A question was removed or renamed since: start fresh.
  if (round.some((i) => !i)) return null;
  return { round: round as QuizItem[], saved };
}

export function loadRound(place: string, pool: QuizItem[]) {
  return restoreRound(read().rounds[place], pool, Date.now());
}

export function saveRound(place: string, round: Omit<SavedRound, 'at'>) {
  const store = read();
  store.rounds[place] = { ...round, at: Date.now() };
  write(store);
}

export function loadMode(page: string): string | null {
  return read().modes[page] ?? null;
}

export function saveMode(page: string, mode: string) {
  const store = read();
  store.modes[page] = mode;
  write(store);
}
