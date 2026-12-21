'use client';

import React, { useId, useState } from 'react';
import type { CourseId, CourseTask } from '@/types/vietnam';
import QuoteCard from '@/components/common/QuoteCard';
import Figure from '@/components/common/Figure';
import Icon from '@/components/common/Icon';
import InlineCheck from './InlineCheck';
import { COURSE_LABEL, useCourse } from './CourseContext';

const MIN_WORDS = 15;
const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function TaskCard({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: string;
  /** Text shown before the title, such as the statement that opens a long essay prompt. */
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-3xl">
      {lead && <p className="mb-2 max-w-[66ch] font-serif text-base italic leading-relaxed text-ink">{lead}</p>}
      <h4 className="font-display text-lg font-semibold text-ink leading-snug">{title}</h4>
      <p className="meta mt-1 text-ink-soft">{kicker}</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export const SourceCard = QuoteCard;

function WritingBox({ label, value, onChange, rows = 4 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your answer here. It stays on this page and is not sent anywhere."
        className="w-full rounded-sm border border-rule bg-surface p-3 text-sm text-ink leading-relaxed focus:border-rule-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      />
    </div>
  );
}

function RevealButton({ ready, onClick, children }: { ready: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={!ready}
      onClick={onClick}
      className="mt-3 inline-flex items-center px-4 py-2 rounded-sm text-sm font-semibold border transition-colors disabled:cursor-not-allowed disabled:opacity-50 enabled:cursor-pointer border-ink bg-ink text-paper enabled:hover:bg-ink/90"
    >
      {children}
    </button>
  );
}

function OrderTask({ task }: { task: Extract<CourseTask, { kind: 'order' }> }) {
  // Deterministic starting order (reversed, then rotated) so server and client render the same.
  const start = [...task.items.keys()].reverse();
  start.push(start.shift()!);
  const [order, setOrder] = useState(start);
  const [checked, setChecked] = useState(false);
  const move = (pos: number, delta: number) => {
    const next = [...order];
    const target = pos + delta;
    if (target < 0 || target >= next.length) return;
    [next[pos], next[target]] = [next[target], next[pos]];
    setOrder(next);
    setChecked(false);
  };
  const correct = order.filter((item, pos) => item === pos).length;
  return (
    <TaskCard kicker="Put it in order" title={task.prompt}>
      <ol className="space-y-2">
        {order.map((item, pos) => {
          const right = checked && item === pos;
          const wrong = checked && item !== pos;
          return (
            <li
              key={item}
              className={`flex items-center gap-3 rounded-sm border px-3 py-2.5 text-sm ${ right ? 'border-success-rule bg-success-tint' : wrong ? 'border-brand-rule bg-brand-tint' : 'border-rule bg-surface' }`}
            >
              <span className="w-6 text-center font-semibold text-ink-soft tabular-nums">{pos + 1}</span>
              <span className="flex-1 text-ink">
                {task.items[item].label}
                {checked && <span className="ml-2 text-xs text-ink-soft">({task.items[item].date})</span>}
              </span>
              <span className="flex gap-1">
                <button type="button" onClick={() => move(pos, -1)} disabled={pos === 0} aria-label={`Move "${task.items[item].label}" earlier`} className="w-8 h-8 rounded-sm border border-rule text-ink-muted enabled:hover:text-ink enabled:cursor-pointer disabled:opacity-30">
                  <Icon name="chevronUp" className="w-4 h-4 inline" />
                </button>
                <button type="button" onClick={() => move(pos, 1)} disabled={pos === order.length - 1} aria-label={`Move "${task.items[item].label}" later`} className="w-8 h-8 rounded-sm border border-rule text-ink-muted enabled:hover:text-ink enabled:cursor-pointer disabled:opacity-30">
                  <Icon name="chevronDown" className="w-4 h-4 inline" />
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      <RevealButton ready onClick={() => setChecked(true)}>
        Check my order
      </RevealButton>
      <p aria-live="polite" className="mt-2 text-sm text-ink-muted">
        {checked && (correct === order.length ? 'All in the right order.' : `${correct} of ${order.length} in the right place. Move the red ones and check again.`)}
      </p>
    </TaskCard>
  );
}

function ExplainTask({ task }: { task: Extract<CourseTask, { kind: 'explain' }> }) {
  const [text, setText] = useState('');
  const [shown, setShown] = useState(false);
  const words = wordCount(text);
  return (
    <TaskCard kicker="Explain in your own words" title={task.prompt}>
      <p className="text-sm text-ink-muted mb-2">Stuck? Start with one of these:</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {task.starters.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setText((t) => (t ? `${t} ${s}` : s))}
            className="px-3 py-1.5 rounded-sm border border-rule bg-parchment-light text-xs text-ink-muted hover:text-ink hover:border-rule-strong cursor-pointer"
          >
            {s}&hellip;
          </button>
        ))}
      </div>
      <WritingBox label={task.prompt} value={text} onChange={setText} />
      <RevealButton ready={words >= MIN_WORDS} onClick={() => setShown(true)}>
        {words >= MIN_WORDS ? 'Compare with a model answer' : `Write at least ${MIN_WORDS} words to compare (${words} so far)`}
      </RevealButton>
      {shown && (
        <div className="mt-4 rounded-sm bg-surface p-4 text-sm">
          <p className="font-semibold text-ink mb-1.5">A strong answer:</p>
          <ul className="list-disc pl-5 space-y-1 text-ink-muted">
            {task.checklist.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="font-semibold text-ink mt-3 mb-1">Model answer</p>
          <p className="text-ink leading-relaxed">{task.model}</p>
        </div>
      )}
    </TaskCard>
  );
}

function StimulusTask({ task }: { task: Extract<CourseTask, { kind: 'stimulus' }> }) {
  return (
    <TaskCard kicker="Source-based questions" title={task.intro}>
      <SourceCard citationId={task.citationId} />
      <div className="mt-4 space-y-3">
        {task.questions.map((q) => (
          <InlineCheck key={q.id} question={q} />
        ))}
      </div>
    </TaskCard>
  );
}

function SaqPart({
  part,
  earned,
  onScore,
}: {
  part: Extract<CourseTask, { kind: 'saq' }>['parts'][number];
  earned: boolean;
  onScore: (earned: boolean, revealed: boolean) => void;
}) {
  const [text, setText] = useState('');
  const [shown, setShown] = useState(false);
  const boxId = useId();
  return (
    <li>
      <p className="text-sm text-ink mb-2">
        <strong className="font-semibold">({part.label})</strong> {part.prompt}
      </p>
      <WritingBox label={`Part ${part.label}`} value={text} onChange={setText} rows={3} />
      <RevealButton
        ready={wordCount(text) >= 8}
        onClick={() => {
          setShown(true);
          onScore(earned, true);
        }}
      >
        Show a model answer
      </RevealButton>
      {shown && (
        <>
          <p className="mt-3 rounded-sm bg-surface p-3 text-sm text-ink leading-relaxed">{part.model}</p>
          <div className="mt-2 flex items-center gap-2">
            <input
              id={boxId}
              type="checkbox"
              checked={earned}
              onChange={(e) => onScore(e.target.checked, true)}
              className="h-4 w-4 cursor-pointer accent-brand"
            />
            <label htmlFor={boxId} className="cursor-pointer text-sm text-ink-muted">
              My answer made the same point
            </label>
          </div>
        </>
      )}
    </li>
  );
}

const SAQ_KICKER = {
  secondary: 'Short answer with a historian’s argument, like question 1 on the exam',
  primary: 'Short answer with a primary source, like question 2 on the exam',
  visual: 'Short answer with a picture or map, like question 3 on the exam',
} as const;

/** The ids of the quotations a short-answer question shows, in order. */
export const saqCitationIds = (task: Extract<CourseTask, { kind: 'saq' }>) =>
  task.citationIds ?? (task.citationId ? [task.citationId] : []);

export function SaqTask({ task }: { task: Extract<CourseTask, { kind: 'saq' }> }) {
  const [marks, setMarks] = useState<Record<string, { earned: boolean; revealed: boolean }>>({});
  const revealed = task.parts.filter((p) => marks[p.label]?.revealed).length;
  const earned = task.parts.filter((p) => marks[p.label]?.earned).length;
  return (
    <TaskCard kicker={SAQ_KICKER[task.source ?? 'primary']} title={task.intro}>
      <div className="space-y-3">
        {saqCitationIds(task).map((id) => (
          <SourceCard key={id} citationId={id} />
        ))}
        {task.imageId && <Figure imageId={task.imageId} />}
      </div>
      <ol className="mt-4 space-y-5">
        {task.parts.map((p) => (
          <SaqPart
            key={p.label}
            part={p}
            earned={marks[p.label]?.earned ?? false}
            onScore={(e, r) => setMarks((m) => ({ ...m, [p.label]: { earned: e, revealed: r } }))}
          />
        ))}
      </ol>
      {revealed > 0 && (
        <p aria-live="polite" className="mt-4 text-sm font-semibold text-ink">
          Your score: {earned} of {task.parts.length}
          <span className="ml-2 font-normal text-ink-muted">
            {revealed < task.parts.length ? `(${revealed} of ${task.parts.length} parts checked)` : 'Each part is worth one point on the exam.'}
          </span>
        </p>
      )}
    </TaskCard>
  );
}

const LEQ_RUBRIC: { group: string; points: { id: string; text: string }[] }[] = [
  {
    group: 'Thesis (1 point)',
    points: [{ id: 'thesis', text: 'My claim answers the question and takes a position that needs proof. It does not just repeat the prompt.' }],
  },
  {
    group: 'Context (1 point)',
    points: [{ id: 'context', text: 'I describe events or trends from before or around the topic that help explain it, in more than a phrase.' }],
  },
  {
    group: 'Evidence (2 points)',
    points: [
      { id: 'evidence-1', text: 'I name specific facts, people, laws or events that fit the topic.' },
      { id: 'evidence-2', text: 'I use that evidence to support my claim and say how it does.' },
    ],
  },
  {
    group: 'Analysis and reasoning (2 points)',
    points: [
      { id: 'reasoning-1', text: 'I use the reasoning skill the prompt asks for (cause, change over time or comparison) through the whole essay.' },
      { id: 'reasoning-2', text: 'I show more than one side, such as another cause, a limit on my claim or evidence that cuts against it.' },
    ],
  },
];

function LeqScore() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const total = LEQ_RUBRIC.reduce((n, g) => n + g.points.length, 0);
  const score = Object.values(checked).filter(Boolean).length;
  return (
    <div className="mt-8 rounded-sm border border-rule bg-surface p-4">
      <h5 className="font-display text-base font-semibold text-ink">Score your plan</h5>
      <p className="mt-1 text-xs text-ink-muted">
        The long essay has been scored out of {total}, in these four parts. Check each one only if your plan above earns it. Check the current course guide for any change.
      </p>
      <div className="mt-4 space-y-4">
        {LEQ_RUBRIC.map((g) => (
          <fieldset key={g.group}>
            <legend className="text-sm font-semibold text-ink">{g.group}</legend>
            <div className="mt-1.5 space-y-1.5">
              {g.points.map((pt) => (
                <label key={pt.id} className="flex cursor-pointer items-start gap-2 text-sm text-ink-muted">
                  <input
                    type="checkbox"
                    checked={checked[pt.id] ?? false}
                    onChange={(e) => setChecked((c) => ({ ...c, [pt.id]: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-brand"
                  />
                  <span>{pt.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 text-sm font-semibold text-ink">
        Your score: {score} of {total}
        {score < total && score > 0 && <span className="ml-2 font-normal text-ink-muted">Revise the parts you left unchecked, then check again.</span>}
      </p>
    </div>
  );
}

export function LeqTask({ task, wide = false }: { task: Extract<CourseTask, { kind: 'leq' }>; wide?: boolean }) {
  const [notes, setNotes] = useState<Record<string, string>>({});
  return (
    <TaskCard kicker={`Long essay plan: ${task.reasoning}`} title={task.prompt} lead={task.intro}>
      <p className="text-sm text-ink-muted mb-4">
        {wide
          ? 'Plan the essay before you write it. Each box is one part of a strong response.'
          : 'On the exam, the long essay covers about half the course. This one practices the same skill on one chapter. Each box is one part of a strong response.'}
      </p>
      <ol className="space-y-4">
        {task.scaffold.map((s) => (
          <li key={s.label}>
            <p className="text-sm font-semibold text-ink">{s.label}</p>
            <p className="text-xs text-ink-muted mb-1.5">{s.hint}</p>
            <WritingBox label={s.label} value={notes[s.label] ?? ''} onChange={(v) => setNotes((n) => ({ ...n, [s.label]: v }))} rows={2} />
          </li>
        ))}
      </ol>
      <LeqScore />
    </TaskCard>
  );
}

function Task({ task }: { task: CourseTask }) {
  switch (task.kind) {
    case 'order':
      return <OrderTask task={task} />;
    case 'explain':
      return <ExplainTask task={task} />;
    case 'stimulus':
      return <StimulusTask task={task} />;
    case 'saq':
      return <SaqTask task={task} />;
    case 'leq':
      return <LeqTask task={task} />;
  }
}

/** Activities for the student's course; asks them to choose a course first. */
export default function CourseTasks({ tasks }: { tasks: Record<CourseId, CourseTask[]> }) {
  const { course } = useCourse();
  // The course picker sits above this; nothing to show until a course is chosen.
  if (!course) return null;
  return (
    <div className="space-y-12">
      <p className="text-sm text-ink-muted">
        Showing activities for <strong className="text-ink">{COURSE_LABEL[course]}</strong>. Switch at the top of the page.
      </p>
      {tasks[course].map((t, i) => (
        <Task key={i} task={t} />
      ))}
    </div>
  );
}

/** The chapter's learning objectives for the chosen course (both when none is chosen). */
export function CourseObjectives({ objectives }: { objectives: Record<CourseId, string[]> }) {
  const { course } = useCourse();
  const ids = course ? [course] : (Object.keys(objectives) as CourseId[]);
  return (
    <div className={`grid gap-6 ${ids.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {ids.map((id) => (
        <div key={id}>
          <h3 className="mb-2 text-sm font-bold text-ink">What you should be able to do in {COURSE_LABEL[id]}</h3>
          <ul className="space-y-1.5 text-sm text-ink-muted leading-relaxed list-disc pl-5">
            {objectives[id].map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
