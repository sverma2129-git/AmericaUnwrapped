'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export interface SampleQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
  unitTitle: string;
  quizHref: string;
  /** A picture the question is about, drawn on the server. */
  figure?: React.ReactNode;
}

const LETTERS = ['A', 'B', 'C', 'D'];

/** One real practice question, set like an exam item and answered in place. */
export default function TryQuestion({ samples }: { samples: SampleQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const q = samples[index];
  const right = checked && selected === q.correctIndex;

  const another = () => {
    setIndex((index + 1) % samples.length);
    setSelected(null);
    setChecked(false);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (selected !== null) setChecked(true);
      }}
      className="rounded-md bg-surface text-ink"
    >
      <fieldset className="px-6 pb-2 pt-7 sm:px-8">
        <legend className="sr-only">Sample question from {q.unitTitle}</legend>
        {q.figure && <div className="mb-4 [&_img]:mx-auto [&_img]:max-h-52 [&_img]:w-auto [&_img]:max-w-full">{q.figure}</div>}
        <p className="mt-0 font-serif text-2xl font-semibold leading-snug text-ink">{q.question}</p>
        <p className="mt-2 text-sm text-ink-muted">From {q.unitTitle}</p>
        <div className="mt-5 grid gap-1">
          {q.options.map((option, i) => {
            const isAnswer = i === q.correctIndex;
            const isSelected = selected === i;
            let bubble = 'border-ink text-ink';
            if (checked && isAnswer) bubble = 'border-success bg-success text-white';
            else if (checked && isSelected) bubble = 'border-brand bg-brand text-white';
            else if (isSelected) bubble = 'border-ink bg-ink text-white';
            return (
              <label
                key={`${q.id}-${i}`}
                className={`flex items-start gap-3 py-2 text-base leading-snug has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${
                  checked ? 'cursor-default' : 'cursor-pointer hover:bg-parchment-light'
                } ${checked && !isAnswer && !isSelected ? 'text-ink-muted' : ''}`}
              >
                <input type="radio" name={`home-${q.id}`} checked={isSelected} disabled={checked} onChange={() => setSelected(i)} className="sr-only" />
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] text-sm font-bold ${bubble}`}
                >
                  {LETTERS[i]}
                </span>
                <span className="pt-0.5">{option}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div aria-live="polite">
        {checked && (
          <div className="px-6 pb-2 sm:px-8">
            <p className={`font-semibold ${right ? 'text-success' : 'text-brand'}`}>
              {right ? 'Right.' : `Not quite. The answer is ${LETTERS[q.correctIndex]}.`}
            </p>
            <p className="mt-1 text-base leading-relaxed text-ink">{q.rationale}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-6 pb-7 pt-4 sm:px-8">
        {checked ? (
          <>
            <Link href={q.quizHref} className="bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand">
              Take the {q.unitTitle} quiz
            </Link>
            <button type="button" onClick={another} className="cursor-pointer text-sm font-semibold text-brand underline underline-offset-4">
              Another question
            </button>
          </>
        ) : (
          <button
            type="submit"
            disabled={selected === null}
            className="cursor-pointer bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand disabled:cursor-not-allowed disabled:bg-rule disabled:text-ink-soft"
          >
            Check answer
          </button>
        )}
      </div>
    </form>
  );
}
