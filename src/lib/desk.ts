/**
 * The rules behind "The President's desk" simulation. They are deliberately
 * simple so they can be explained to a student on the page:
 *
 * 1. Each choice sets how large the U.S. force is at the end of a year.
 * 2. Americans killed in that year scale with the force: a force half the real
 *    size is estimated to lose half as many.
 *
 * Choosing what Johnson chose reproduces the real figures exactly.
 */

/** Real figures: troops in South Vietnam on December 31, and Americans killed that year. */
export const HISTORY = {
  1965: { troops: 184300, killed: 1928 },
  1966: { troops: 385300, killed: 6350 },
  1967: { troops: 485600, killed: 11363 },
  1968: { troops: 536100, killed: 16899 },
} as const;

export type SimYear = keyof typeof HISTORY;
export const SIM_YEARS: SimYear[] = [1965, 1966, 1967, 1968];

/** How one choice moves the force in each year it covers. */
export type ForceRule =
  /** A fixed force size, whatever came before. */
  | { year: SimYear; troops: number }
  /** The year before, multiplied. */
  | { year: SimYear; growth: number };

export interface YearResult {
  year: SimYear;
  troops: number;
  killed: number;
  /** True when the figures are the recorded ones rather than our estimate. */
  real: boolean;
}

const roundTo = (value: number, step: number) => Math.round(value / step) * step;

/** Johnson's year-over-year growth, so that following him lands on the real figure. */
export function historicalGrowth(year: SimYear): number {
  const previous = HISTORY[(year - 1) as SimYear];
  return previous ? HISTORY[year].troops / previous.troops : 1;
}

export function estimateKilled(year: SimYear, troops: number): number {
  const { troops: realTroops, killed } = HISTORY[year];
  if (troops === realTroops) return killed;
  return roundTo((killed * troops) / realTroops, 100);
}

/** Applies the force rules of every choice made so far, in order. */
export function runForces(rules: ForceRule[]): YearResult[] {
  const results: YearResult[] = [];
  for (const rule of rules) {
    const previous = results[results.length - 1];
    let troops: number;
    if ('troops' in rule) {
      troops = rule.troops;
    } else {
      const base = previous?.troops ?? HISTORY[rule.year].troops;
      // An unrounded match with history stays exactly historical.
      const exact = base * rule.growth;
      troops = Math.abs(exact - HISTORY[rule.year].troops) < 1 ? HISTORY[rule.year].troops : roundTo(exact, 1000);
    }
    const killed = estimateKilled(rule.year, troops);
    results.push({ year: rule.year, troops, killed, real: troops === HISTORY[rule.year].troops });
  }
  return results;
}

export function totalKilled(results: YearResult[]): number {
  return results.reduce((sum, r) => sum + r.killed, 0);
}

/** Johnson's real figures for the same years, for side-by-side comparison. */
export function historyFor(results: YearResult[]): YearResult[] {
  return results.map(({ year }) => ({ year, ...HISTORY[year], real: true }));
}
