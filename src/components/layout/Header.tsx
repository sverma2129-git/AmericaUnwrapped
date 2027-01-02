'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { UnitNav } from '@/data/units';
import { apPracticeHref, chapterHref } from '@/lib/unitPaths';
import SearchButton from './SearchButton';
import TextSizeButton from './TextSizeButton';

// Every page carries the same links: the units, AP exam practice, the teachers'
// page and About. A unit's pages add its chapters and study guide, and point
// "AP exam" at that unit.
interface NavItem {
  label: string;
  href: string;
  /** The narrowest screen that has room for the link in the top bar. */
  show: string;
}

/** The unit a page belongs to, from its address. */
function unitAt(pathname: string, units: UnitNav[]): UnitNav | undefined {
  return units.find((u) => pathname === u.href || pathname.startsWith(`${u.href}/`) || pathname === apPracticeHref(u.id));
}

/**
 * The masthead. Inside a unit, one menu, "Chapters", opens the unit's table of
 * contents in its parts; everything else is a plain link.
 */
export default function Header({ units }: { units: UnitNav[] }) {
  const pathname = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu when the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const unit = unitAt(pathname, units);
  const apHref = unit ? apPracticeHref(unit.id) : '/ap';
  const nav: NavItem[] = [
    ...(unit ? [{ label: 'Study guide', href: unit.studyHref, show: 'hidden md:inline-flex' }] : []),
    { label: 'AP exam', href: apHref, show: 'hidden sm:inline-flex' },
    { label: 'For teachers', href: '/teachers', show: unit ? 'hidden lg:inline-flex' : 'hidden md:inline-flex' },
    { label: 'About', href: '/about', show: 'hidden md:inline-flex' },
  ];
  const inChapters = Boolean(unit) && !pathname.startsWith(unit!.studyHref) && pathname !== apHref;
  // With one unit the header names it; with more, it points to the list of units.
  const onlyUnit = units.length === 1 ? units[0] : undefined;
  const linkClass = (active: boolean) =>
    `relative items-center whitespace-nowrap py-1 text-sm font-medium ${active ? 'text-ink' : 'text-ink-muted hover:text-ink'}`;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-x-2 px-4 sm:gap-x-6 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-baseline">
          <Link href="/" className="header-fit shrink-0 whitespace-nowrap font-display text-base font-bold text-navy hover:text-brand max-[399px]:text-sm sm:text-lg">
            America Unwrapped
          </Link>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 xl:gap-6">
        <nav aria-label="Main" className="flex items-center gap-3 sm:gap-5 xl:gap-6">
          {unit && (
            <Link href="/#units-title" className={`${linkClass(false)} hidden lg:inline-flex`}>
              Units
            </Link>
          )}
          {unit ? (
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-contents"
            onClick={() => setOpen((v) => !v)}
            className={`${linkClass(inChapters || open)} header-fit inline-flex cursor-pointer gap-1 sm:gap-1.5`}
          >
            Chapters
            <svg aria-hidden="true" viewBox="0 0 12 12" className={`hidden h-3 w-3 sm:block ${open ? 'rotate-180' : ''}`}>
              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          ) : (
            <Link href={onlyUnit ? onlyUnit.href : '/#units-title'} className={`${linkClass(false)} header-fit inline-flex`}>
              {onlyUnit ? <ShortName name={onlyUnit.shortTitle} /> : 'Units'}
            </Link>
          )}
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`${linkClass(active)} ${item.show}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center">
          <SearchButton />
          <TextSizeButton />
        </div>
        </div>
      </div>

      {unit && (
      <div id="site-contents" hidden={!open} className="border-t border-rule bg-paper">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
          {/* The links the top bar has no room for on this screen. */}
          <ul className="mb-5 flex flex-wrap gap-x-6 gap-y-1 lg:hidden">
            {[
              { label: 'Units', href: '/#units-title' },
              { label: 'Study guide', href: unit.studyHref },
              { label: 'AP exam practice', href: apHref },
              { label: 'For teachers', href: '/teachers' },
              { label: 'About', href: '/about' },
            ].map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="inline-block py-1 text-sm font-semibold text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <p className="font-display text-base font-bold text-navy">
              {unit.title}, {unit.years}
            </p>
            <Link href={unit.href} className="text-sm font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand">
              About this unit
            </Link>
          </div>
          <div className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {unit.parts.map((part) => (
              <section key={part.number} aria-labelledby={`menu-part-${part.number}`}>
                <h2 id={`menu-part-${part.number}`} className="text-sm font-bold text-ink">
                  {part.title} <span className="font-normal text-ink-soft">{part.years}</span>
                </h2>
                <ol className="mt-2 space-y-1.5">
                  {part.chapters.map((ch) => {
                    const here = pathname === chapterHref(ch);
                    return (
                      <li key={ch.id}>
                        <Link
                          href={chapterHref(ch)}
                          aria-current={here ? 'page' : undefined}
                          className="grid grid-cols-[1.5rem_minmax(0,1fr)] text-sm leading-snug text-ink hover:text-brand aria-[current=page]:text-brand"
                        >
                          <span className="tabular-nums text-ink-soft">{ch.number}</span>
                          <span>{ch.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        </div>
      </div>
      )}
    </header>
  );
}

/** "Vietnam War" on wide screens, "Vietnam" on phones, so the header fits. */
function ShortName({ name }: { name: string }) {
  const [first, ...rest] = name.split(' ');
  if (!rest.length) return <>{name}</>;
  return (
    <>
      {first}
      <span className="hidden sm:inline">&nbsp;{rest.join(' ')}</span>
    </>
  );
}
