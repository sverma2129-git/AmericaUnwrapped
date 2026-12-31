'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import PhotoHero from '@/components/common/PhotoHero';
import type { HeroPhoto } from '@/data/site/heroes';

export interface SimOption {
  id: string;
  label: string;
  detail: string;
  /** True for the road the leader actually took. */
  real?: boolean;
  /** Our guess about what this choice might lead to. The page labels it as ours. */
  estimate: string;
  /** This choice ends the simulation, because nothing after it can be followed honestly. */
  ends?: boolean;
}

export interface SimDecision {
  id: string;
  date: string;
  title: string;
  photo: HeroPhoto;
  briefing: string[];
  advice: { from: string; says: string }[];
  question: string;
  options: SimOption[];
  /** What the leader did. */
  real: string;
  /** What followed in real history. */
  then: string;
  sources: { label: string; url: string }[];
}

export interface SimConfig {
  title: string;
  /** One line that puts the student in the chair. */
  role: string;
  /** What the student should expect, such as the number of decisions. */
  length: string;
  /** The leader's name as used in the text, such as Kennedy. */
  leader: string;
  introPhoto: HeroPhoto;
  endPhoto: HeroPhoto;
  decisions: SimDecision[];
  /** What happened in the end, in a line each, shown on the last screen. */
  outcome: { same: string; left: string; split: string };
  /** What the leader did not know at the time. */
  hindsight: { title: string; points: string[] };
  sources: { label: string; url: string }[];
  readMore: { label: string; href: string };
}

type Phase = 'intro' | 'decide' | 'outcome' | 'end';

const primary = 'rounded-sm bg-brand px-5 py-3 text-base font-semibold text-white hover:bg-brand-hover cursor-pointer';
const textLink = 'font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';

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

/** A short run of real decisions: the student chooses, then sees what the leader did and what followed. */
export default function DecisionSim({ config }: { config: SimConfig }) {
  const { decisions } = config;
  const [phase, setPhase] = useState<Phase>('intro');
  const [turn, setTurn] = useState(0);
  const [picks, setPicks] = useState<SimOption[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const topRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const decision = decisions[turn];
  const chosen = phase === 'outcome' || phase === 'end' ? picks[picks.length - 1] : undefined;
  const splitBefore = picks.slice(0, turn).some((p) => !p.real);
  const isLast = turn === decisions.length - 1 || Boolean(chosen?.ends);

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
  const choose = () => {
    const option = decision.options.find((o) => o.id === selected);
    if (!option) return;
    setPicks((p) => [...p, option]);
    setPhase('outcome');
  };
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
        <PhotoHero width="max-w-3xl" photo={config.introPhoto}>
          <h1 className={heading}>{config.title}</h1>
          <p className="mt-3 max-w-[40ch] font-serif text-xl leading-snug text-white">{config.role}</p>
          <button type="button" onClick={begin} className={`${primary} mt-5`}>
            Start
          </button>
        </PhotoHero>
        <div className={`${column} mt-8`}>
          <p className="max-w-[60ch] text-lg text-ink">{config.length}</p>
          <p className="mt-4 max-w-[60ch] text-sm text-ink-soft">
            What the briefings say is history, with sources. What might have followed a choice {config.leader} did not make is our estimate, and the page says so each time.
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'end') {
    const followed = picks.every((p) => p.real);
    const left = Boolean(chosen?.ends);
    const summary = followed ? config.outcome.same : left ? config.outcome.left : config.outcome.split.replace('{n}', String(picks.filter((p) => !p.real).length));
    return (
      <div className="card-in">
        <PhotoHero width="max-w-3xl" photo={config.endPhoto}>
          <h1 ref={topRef} tabIndex={-1} className={heading}>
            {left ? 'Your road ends here' : 'How it ended'}
          </h1>
        </PhotoHero>
        <div className={column}>
          <p className="mt-6 max-w-[60ch] text-lg text-ink">{summary}</p>

          <h2 className="mt-10 font-display text-xl font-bold text-navy">Your choices and {config.leader}&rsquo;s</h2>
          <ol className="mt-3 grid gap-3">
            {picks.map((p, i) => {
              const real = decisions[i].options.find((o) => o.real);
              return (
                <li key={decisions[i].id} className="border-t border-rule pt-3">
                  <p className="text-sm text-ink-muted">{decisions[i].date}, {decisions[i].title}</p>
                  <p className="text-base text-ink">
                    <span className="font-semibold">You:</span> {p.label}
                  </p>
                  <p className="text-base text-ink">
                    <span className="font-semibold">{config.leader}:</span> {real?.label}
                  </p>
                </li>
              );
            })}
          </ol>

          <h2 className="mt-10 font-display text-xl font-bold text-navy">{config.hindsight.title}</h2>
          <ul className="mt-3 grid max-w-[62ch] list-disc gap-2 pl-5 text-ink">
            {config.hindsight.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" onClick={begin} className={primary}>
              Try a different road
            </button>
            <Link href={config.readMore.href} className={textLink}>
              {config.readMore.label}
            </Link>
          </div>

          <h2 className="mt-10 text-sm font-bold text-ink">Where this comes from</h2>
          <Sources items={config.sources} />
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
        <ol aria-label={`Decision ${turn + 1} of ${decisions.length}`} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${decisions.length}, minmax(0, 1fr))` }}>
          {decisions.map((d, i) => (
            <li key={d.id} aria-current={i === turn ? 'step' : undefined}>
              <span aria-hidden="true" className={`block h-1.5 rounded-sm ${i <= turn ? 'bg-brand' : 'bg-rule'}`} />
              <span className={`mt-1 block text-xs ${i === turn ? 'font-bold text-ink' : 'text-ink-soft'}`}>{d.date}</span>
            </li>
          ))}
        </ol>

        {phase === 'decide' ? (
          <>
            {splitBefore && (
              <p className="mt-4 text-base text-ink">
                Your road has left {config.leader}&rsquo;s. The briefing and advice below are what {config.leader} faced in real history.
              </p>
            )}
            {decision.briefing.map((line) => (
              <p key={line} className="reading mt-4 text-ink">
                {line}
              </p>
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
                onClick={choose}
                disabled={!selected}
                className={`${primary} disabled:cursor-not-allowed disabled:bg-rule-strong disabled:text-ink`}
              >
                Give the order
              </button>
              {!selected && <p className="text-sm text-ink-muted">Pick an order above to give it.</p>}
            </div>
          </>
        ) : (
          chosen && (
            <div aria-live="polite">
              <div className="paper mt-6 rounded-sm border border-rule-strong p-5 shadow-md">
                <p className="text-sm text-ink-muted">Your order</p>
                <p className="font-display text-xl font-bold text-ink">{chosen.label}</p>
              </div>

              <h2 className="mt-5 text-sm font-bold text-ink">
                {chosen.real && !splitBefore ? 'What this meant' : 'What might have followed (our estimate)'}
              </h2>
              <p className="reading mt-1 text-ink">{chosen.estimate}</p>

              <div className="mt-6 rounded-sm bg-parchment p-5">
                <h2 className="text-sm font-bold text-navy">{chosen.real ? `You chose as ${config.leader} did` : `What ${config.leader} did`}</h2>
                <p className="mt-1 text-base text-ink">{decision.real}</p>
                <h2 className="mt-4 text-sm font-bold text-navy">What happened next in real history</h2>
                <p className="mt-1 text-base text-ink">{decision.then}</p>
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
