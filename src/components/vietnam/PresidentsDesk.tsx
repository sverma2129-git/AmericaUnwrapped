'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DESK_DECISIONS, FIGURE_SOURCES, type DeskDecision, type DeskOption } from '@/data/vietnam/presidentsDesk';
import { historyFor, runForces, totalKilled, type YearResult } from '@/lib/desk';
import PhotoHero from '@/components/common/PhotoHero';

type Phase = 'intro' | 'decide' | 'outcome' | 'end';

const number = (value: number) => value.toLocaleString('en-US');
/** An estimate, rounded to the nearest hundred so it does not look exact. */
const about = (value: number) => `about ${number(Math.round(value / 100) * 100)}`;
const primary =
  'rounded-sm bg-brand px-5 py-3 text-base font-semibold text-white hover:bg-brand-hover cursor-pointer';
const textLink = 'font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';

/** Counts from zero up to the value; shows it at once if motion is reduced. */
function useCountUp(value: number) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = still ? 1 : Math.min(1, Math.max(0, (now - start) / 1100));
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    // Frames stop in a background tab, so make sure the true figure always lands.
    const settle = window.setTimeout(() => setShown(value), 1400);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [value]);
  return shown;
}

function Progress({ turn }: { turn: number }) {
  return (
    <ol aria-label={`Decision ${turn + 1} of ${DESK_DECISIONS.length}`} className="grid grid-cols-4 gap-2">
      {DESK_DECISIONS.map((d, i) => (
        <li key={d.id} aria-current={i === turn ? 'step' : undefined}>
          <span aria-hidden="true" className={`block h-1.5 rounded-sm ${i <= turn ? 'bg-brand' : 'bg-rule'}`} />
          <span className={`mt-1 block text-xs ${i === turn ? 'font-bold text-ink' : 'text-ink-soft'}`}>{d.date}</span>
        </li>
      ))}
    </ol>
  );
}

/** Gallup's figure drawn as a ring. */
function Poll({ mistake, when }: { mistake: number; when: string }) {
  const shown = useCountUp(mistake);
  return (
    <div className="flex items-center gap-4">
      <div
        aria-hidden="true"
        className="grid size-24 shrink-0 place-items-center rounded-full"
        style={{ background: `conic-gradient(var(--color-brand) ${shown}%, var(--color-rule) 0)` }}
      >
        <span className="grid size-[4.5rem] place-items-center rounded-full bg-surface font-display text-xl font-extrabold tabular-nums text-navy">
          {shown}%
        </span>
      </div>
      <p className="text-base text-ink">
        <span className="sr-only">{mistake}% </span>of Americans told Gallup that sending troops was a mistake ({when}).
      </p>
    </div>
  );
}

function Bar({ who, value, max, color, estimate = false }: { who: string; value: number; max: number; color: string; estimate?: boolean }) {
  const shown = useCountUp(value);
  return (
    <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_7rem] items-center gap-2">
      <span className="text-xs text-ink-muted">{who}</span>
      <span aria-hidden="true" className="h-4 rounded-sm bg-parchment">
        <span className={`block h-full rounded-sm ${color}`} style={{ width: `${(shown / max) * 100}%` }} />
      </span>
      <span aria-hidden="true" className="text-right text-sm font-semibold tabular-nums text-ink">
        {estimate ? about(shown) : number(shown)}
      </span>
      <span className="sr-only">{estimate ? about(value) : number(value)}</span>
    </div>
  );
}

/** Two bars on one scale: your road above, Johnson's below. */
function Compare({ label, yours, real, max, estimate = false }: { label: string; yours: number; real: number; max: number; estimate?: boolean }) {
  return (
    <div className="grid gap-1.5">
      <p className="text-sm font-semibold text-ink">{label}</p>
      <Bar who="You" value={yours} max={max} color="bg-brand" estimate={estimate} />
      <Bar who="Johnson" value={real} max={max} color="bg-navy" />
    </div>
  );
}

function Scoreboard({ results }: { results: YearResult[] }) {
  if (results.length === 0) return null;
  const real = historyFor(results);
  const last = results[results.length - 1];
  const lastReal = real[real.length - 1];
  const estimated = results.some((r) => !r.real);
  const killed = totalKilled(results);
  const killedReal = totalKilled(real);
  return (
    <section aria-label="The count so far" className="card-surface grid gap-5 rounded-sm p-5">
      <Compare
        label={`U.S. troops in Vietnam, end of ${last.year}`}
        yours={last.troops}
        real={lastReal.troops}
        max={700000}
      />
      <Compare
        label={`Americans killed, 1965 to ${last.year}`}
        yours={killed}
        real={killedReal}
        max={Math.max(killed, killedReal, 1) * 1.1}
        estimate={estimated}
      />
      <p className="text-xs text-ink-soft">
        {estimated
          ? 'Your bars are our estimate. Johnson’s are the recorded figures.'
          : 'Your force so far matches Johnson’s, so both rows show the recorded figures.'}
      </p>
    </section>
  );
}

function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <ul className="mt-2 grid gap-1 text-sm">
      {items.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className={textLink}>
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A four-turn simulation of Johnson's choices, with the real record beside the student's. */
export default function PresidentsDesk() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [turn, setTurn] = useState(0);
  const [picks, setPicks] = useState<DeskOption[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const topRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const decision: DeskDecision = DESK_DECISIONS[turn];
  const chosen = phase === 'outcome' || phase === 'end' ? picks[picks.length - 1] : undefined;
  const results = runForces(picks.flatMap((p) => p.forces));
  const splitBefore = picks.slice(0, turn).some((p) => !p.johnson);

  // Each new screen starts at its heading, for keyboard and screen reader users too.
  useEffect(() => {
    if (!started.current) return;
    topRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [phase, turn]);

  const begin = () => {
    started.current = true;
    setPicks([]);
    setTurn(0);
    setSelected(null);
    setPhase('decide');
  };

  const sign = () => {
    const option = decision.options.find((o) => o.id === selected);
    if (!option) return;
    setPicks((p) => [...p, option]);
    setPhase('outcome');
  };

  const isLast = turn === DESK_DECISIONS.length - 1 || Boolean(chosen?.ends);
  const next = () => {
    if (isLast) {
      setPhase('end');
      return;
    }
    setTurn((t) => t + 1);
    setSelected(null);
    setPhase('decide');
  };

  const heading = 'font-display text-3xl font-extrabold text-white outline-none';
  const column = 'mx-auto max-w-3xl px-4 sm:px-6';

  if (phase === 'intro') {
    return (
      <div>
        <PhotoHero width="max-w-3xl" photo={{ imageId: 'lbj-march-31-1968', focus: 'center 30%' }}>
          <h1 className={heading}>The President’s desk</h1>
          <p className="mt-3 max-w-[40ch] font-serif text-xl leading-snug text-white">
            It is 1965. You are President Lyndon Johnson, and Vietnam will not wait.
          </p>
          <button type="button" onClick={begin} className={`${primary} mt-5`}>
            Sit down at the desk
          </button>
        </PhotoHero>
        <div className={`${column} mt-8`}>
          <p className="max-w-[60ch] text-lg text-ink">
            Make up to four real decisions, from 1965 to 1968. Hear the advice, sign your order and see how your road
            compares with Johnson’s. It takes about five minutes.
          </p>
          <p className="mt-4 max-w-[60ch] text-sm text-ink-soft">
            The history is from the record. What would have happened on any other road is unknown, so results for your
            own choices are estimates made with a simple rule, explained at the end.
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'end') {
    const real = historyFor(results);
    const left = Boolean(chosen?.ends);
    const followed = picks.every((p) => p.johnson);
    return (
      <div className="card-in">
        <PhotoHero width="max-w-3xl" photo={{ imageId: 'vietnam-memorial-wall', focus: 'center' }}>
          <h1 ref={topRef} tabIndex={-1} className={heading}>
            {left ? 'You chose to leave' : 'You leave the desk'}
          </h1>
        </PhotoHero>
        <div className={column}>
        <p className="mt-6 max-w-[60ch] text-lg text-ink">
          {followed
            ? 'You made the same four choices Johnson did. The war you handed on lasted until 1975.'
            : left
              ? 'Your war ends in 1966. Johnson’s kept growing, and American troops fought in Vietnam until 1973.'
              : `You split from Johnson on ${picks.filter((p) => !p.johnson).length} of ${picks.length} choices. In real history the war lasted until 1975.`}
        </p>

        <div className="mt-6">
          <Scoreboard results={results} />
        </div>

        <h2 className="mt-10 font-display text-xl font-bold text-navy">Year by year</h2>
        <table className="mt-3 w-full border-collapse text-xs tabular-nums sm:text-sm">
          <thead>
            <tr>
              <td />
              <th scope="colgroup" colSpan={2} className="pb-1 text-right">Troops</th>
              <th scope="colgroup" colSpan={2} className="pb-1 text-right">Americans killed</th>
            </tr>
            <tr className="border-b border-rule-strong text-ink-muted">
              <th scope="col" className="py-2 text-left">Year</th>
              <th scope="col" className="py-2 pl-2 text-right">You</th>
              <th scope="col" className="py-2 pl-2 text-right">Johnson</th>
              <th scope="col" className="py-2 pl-2 text-right">You</th>
              <th scope="col" className="py-2 pl-2 text-right">Johnson</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={r.year} className="border-b border-rule">
                <th scope="row" className="py-2 text-left font-semibold">{r.year}</th>
                <td className="py-2 pl-2 text-right">{number(r.troops)}</td>
                <td className="py-2 pl-2 text-right">{number(real[i].troops)}</td>
                <td className="py-2 pl-2 text-right">{number(r.killed)}</td>
                <td className="py-2 pl-2 text-right">{number(real[i].killed)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="mt-10 font-display text-xl font-bold text-navy">What the numbers leave out</h2>
        <ul className="mt-3 grid max-w-[62ch] list-disc gap-2 pl-5 text-ink">
          <li>Vietnamese soldiers and civilians died in far greater numbers than Americans. We don’t estimate those deaths.</li>
          <li>Our rule assumes deaths rise and fall with the size of the U.S. force. Real wars are not that tidy.</li>
          <li>North Vietnam, South Vietnam, China and the Soviet Union would all have reacted to your choices.</li>
        </ul>
        <p className="mt-5 max-w-[62ch] text-lg font-semibold text-ink">
          Talk about it: which choice was hardest, and what would you need to know to be sure?
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" onClick={begin} className={primary}>
            Try a different road
          </button>
          <Link href="/vietnam/americanization-attrition" className={textLink}>
            Read what happened in Chapter 5
          </Link>
        </div>

        <h2 className="mt-10 text-sm font-bold text-ink">Where the figures come from</h2>
        <Sources items={FIGURE_SOURCES} />
        </div>
      </div>
    );
  }

  return (
    <div key={`${turn}-${phase}`} className="card-in">
      <PhotoHero width="max-w-3xl" photo={decision.photo} kicker={decision.date}>
        <h1 ref={topRef} tabIndex={-1} className={heading}>
          {decision.title}
        </h1>
      </PhotoHero>
      <div className={`${column} mt-5`}>
        <Progress turn={turn} />

      {phase === 'decide' ? (
        <>
          {splitBefore && (
            <p className="mt-4 rounded-sm border border-brand-rule bg-brand-tint p-3 text-sm text-ink">
              Your road has left Johnson’s. The briefing and advice below are what he faced in real history.
            </p>
          )}
          {decision.briefing.map((line) => (
            <p key={line} className="reading mt-4 text-ink">{line}</p>
          ))}

          <div className="-mx-4 mt-8 bg-navy px-4 py-6 sm:mx-0 sm:rounded-sm sm:px-6">
            <h2 className="text-sm font-bold text-white">Advice on your desk. Tap a memo to read it, then choose below.</h2>
            <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
              {decision.advice.map((memo, i) => (
                <details
                  key={memo.from}
                  className={`desk-deal paper rounded-sm p-4 shadow-lg open:rotate-0 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}
                  style={{ animationDelay: `${300 + i * 180}ms` }}
                >
                  <summary className="font-display text-base font-bold text-navy">
                    <span className="font-sans text-xs font-semibold text-brand">Memo for the President</span>
                    <span className="mt-1 block">{memo.from}</span>
                  </summary>
                  <p className="card-in mt-3 border-t border-rule pt-3 text-base text-ink">{memo.says}</p>
                </details>
              ))}
            </div>
          </div>

          <fieldset className="mt-8">
            <legend className="font-display text-xl font-bold text-navy">{decision.question}</legend>
            <div className="mt-4 grid gap-3">
              {decision.options.map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-sm border p-4 ${
                    selected === option.id ? 'border-brand bg-brand-tint' : 'border-rule-strong bg-surface hover:border-ink'
                  }`}
                >
                  <input
                    type="radio"
                    name={decision.id}
                    value={option.id}
                    checked={selected === option.id}
                    onChange={() => setSelected(option.id)}
                    className="mt-1.5"
                  />
                  <span>
                    <span className="block font-semibold text-ink">{option.label}</span>
                    <span className="block text-sm text-ink-muted">{option.detail}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={sign}
              disabled={!selected}
              className={`${primary} disabled:cursor-not-allowed disabled:bg-rule-strong disabled:text-ink`}
            >
              Sign the order
            </button>
            {!selected && <p className="text-sm text-ink-muted">Pick an order above to sign it.</p>}
          </div>
        </>
      ) : (
        chosen && (
          <div aria-live="polite">
            <div className="paper mt-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-rule-strong p-5 shadow-md">
              <div>
                <p className="text-sm text-ink-muted">Your order</p>
                <p className="font-display text-xl font-bold text-ink">{chosen.label}</p>
              </div>
              <p
                aria-hidden="true"
                className="desk-stamp rounded-sm border-4 border-brand px-3 py-1 font-display text-lg font-extrabold text-brand"
              >
                Signed
              </p>
            </div>

            <h2 className="mt-5 text-sm font-bold text-ink">
              {chosen.johnson && !splitBefore ? 'What this meant' : 'What might have followed (our estimate)'}
            </h2>
            <p className="reading mt-1 text-ink">{chosen.estimate}</p>

            <div className="mt-6 rounded-sm bg-parchment p-5">
              <h2 className="text-sm font-bold text-navy">
                {chosen.johnson ? 'You chose as Johnson did' : 'What Johnson did'}
              </h2>
              <p className="mt-1 text-base text-ink">{decision.johnson}</p>
              <h2 className="mt-4 text-sm font-bold text-navy">What happened next in real history</h2>
              <p className="mt-1 text-base text-ink">{decision.then}</p>
            </div>

            {decision.poll && (
              <div className="card-surface mt-6 rounded-sm p-5">
                <Poll {...decision.poll} />
              </div>
            )}

            <div className="mt-6">
              <Scoreboard results={results} />
            </div>

            <button type="button" onClick={next} className={`${primary} mt-6`}>
              {isLast ? 'See how it ends' : 'Next decision'}
            </button>

            <details className="mt-6">
              <summary className="text-sm font-semibold text-ink-muted">Sources for this decision</summary>
              <Sources items={decision.sources} />
            </details>
          </div>
        )
      )}
      </div>
    </div>
  );
}
