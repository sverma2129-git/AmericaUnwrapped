import { describe, expect, it } from 'vitest';
import { pickReview, restoreRound, type SavedRound } from '../quizRounds';
import type { QuizItem } from '../study';

const pool = Array.from({ length: 30 }, (_, i) => ({
  question: { id: `q${i}` },
  chapter: { id: `c${i % 5}`, number: (i % 5) + 1 },
})) as unknown as QuizItem[];
const ids = (items: QuizItem[]) => items.map((i) => i.question.id);

describe('pickReview', () => {
  it('covers every chapter evenly', () => {
    const set = pickReview(pool, {}, 10);
    expect(new Set(ids(set)).size).toBe(10);
    for (let c = 0; c < 5; c++) expect(set.filter((i) => i.chapter.id === `c${c}`)).toHaveLength(2);
  });

  it('asks unseen questions first, then missed ones, then right ones', () => {
    const results = Object.fromEntries(pool.slice(0, 24).map((i, n) => [i.question.id, { c: i.chapter.id, ok: n >= 2 }]));
    const set = ids(pickReview(pool, results, 10));
    for (const id of ['q24', 'q25', 'q26', 'q27', 'q28', 'q29', 'q0', 'q1']) expect(set).toContain(id);
  });

  it('gives a second set with no repeats while unseen questions remain', () => {
    const first = pickReview(pool, {}, 10);
    const results = Object.fromEntries(first.map((i) => [i.question.id, { c: i.chapter.id, ok: true }]));
    const second = ids(pickReview(pool, results, 10));
    expect(second.filter((id) => ids(first).includes(id))).toEqual([]);
  });
});

describe('restoreRound', () => {
  const saved: SavedRound = { ids: ['q3', 'q1'], index: 1, answers: { q3: 0 }, retrying: false, finished: false, at: 0 };

  it('brings back an unfinished round, however old', () => {
    expect(ids(restoreRound(saved, pool, 1e12)!.round)).toEqual(['q3', 'q1']);
  });

  it('drops old results, missing questions and damaged data', () => {
    expect(restoreRound({ ...saved, finished: true }, pool, 1e12)).toBeNull();
    expect(restoreRound({ ...saved, ids: ['q3', 'gone'] }, pool, 0)).toBeNull();
    expect(restoreRound({ ...saved, index: 9 }, pool, 0)).toBeNull();
    expect(restoreRound('x', pool, 0)).toBeNull();
  });
});
