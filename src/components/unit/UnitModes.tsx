import React from 'react';
import Link from 'next/link';

export type UnitMode = 'read' | 'guide' | 'quiz';

/**
 * The three ways to use a unit, under the same names on every page: read the
 * chapters, use the study guide, take the practice quiz. The current one is marked.
 */
export default function UnitModes({
  readHref,
  guideHref,
  quizHref,
  current,
  className = '',
}: {
  readHref: string;
  guideHref: string;
  quizHref: string;
  current?: UnitMode;
  className?: string;
}) {
  const items: { mode: UnitMode; label: string; href: string }[] = [
    { mode: 'read', label: 'Read the chapters', href: readHref },
    { mode: 'guide', label: 'Study guide', href: guideHref },
    { mode: 'quiz', label: 'Practice quiz', href: quizHref },
  ];
  return (
    <nav aria-label="Ways to study this unit" className={className}>
      <ul className="flex flex-wrap gap-x-7 gap-y-1 text-base font-semibold">
        {items.map((item) => (
          <li key={item.mode}>
            <Link
              href={item.href}
              aria-current={item.mode === current ? 'page' : undefined}
              className={
                item.mode === current
                  ? 'inline-block border-b-2 border-brand py-1.5 text-ink'
                  : 'inline-block border-b-2 border-transparent py-1.5 text-ink-muted hover:border-rule-strong hover:text-ink'
              }
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
