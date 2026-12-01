import { describe, expect, it } from 'vitest';
import { DESK_DECISIONS, type DeskOption } from '@/data/vietnam/presidentsDesk';
import { HISTORY, SIM_YEARS, historyFor, runForces, totalKilled } from '@/lib/desk';

/** Every road through the simulation, stopping early where a choice ends it. */
function roads(turn = 0): DeskOption[][] {
  if (turn === DESK_DECISIONS.length) return [[]];
  return DESK_DECISIONS[turn].options.flatMap((option) =>
    option.ends ? [[option]] : roads(turn + 1).map((rest) => [option, ...rest]),
  );
}

const results = (road: DeskOption[]) => runForces(road.flatMap((o) => o.forces));

describe("The President's desk", () => {
  it('gives each decision exactly one choice that Johnson made', () => {
    for (const decision of DESK_DECISIONS) {
      expect(decision.options.filter((o) => o.johnson), decision.id).toHaveLength(1);
      expect(decision.sources.length, decision.id).toBeGreaterThan(0);
    }
  });

  it('reproduces the recorded figures when every choice matches Johnson', () => {
    const road = DESK_DECISIONS.map((d) => d.options.find((o) => o.johnson)!);
    expect(results(road)).toEqual(SIM_YEARS.map((year) => ({ year, ...HISTORY[year], real: true })));
    expect(totalKilled(results(road))).toBe(1928 + 6350 + 11363 + 16899);
  });

  it('keeps every road within sensible bounds, with years in order', () => {
    for (const road of roads()) {
      const run = results(road);
      expect(run.map((r) => r.year)).toEqual(SIM_YEARS.slice(0, run.length));
      for (const r of run) {
        expect(r.troops).toBeGreaterThanOrEqual(0);
        expect(r.troops).toBeLessThanOrEqual(700000);
        expect(r.killed).toBeGreaterThanOrEqual(0);
      }
      expect(historyFor(run)).toHaveLength(run.length);
    }
  });

  it('estimates fewer deaths for a smaller force', () => {
    const [first] = DESK_DECISIONS;
    const [, troops] = DESK_DECISIONS;
    const johnson = results([first.options[0], troops.options.find((o) => o.id === 'build')!]);
    const hold = results([first.options[0], troops.options.find((o) => o.id === 'hold')!]);
    expect(totalKilled(hold)).toBeLessThan(totalKilled(johnson));
  });

  it('uses no quotation marks, since none of its wording is a quotation', () => {
    expect(JSON.stringify(DESK_DECISIONS)).not.toMatch(/[“”]|\\"/);
  });
});
