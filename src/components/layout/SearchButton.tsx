'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { searchEntries, type SearchEntry } from '@/lib/search';

const SUGGESTIONS = ['mercantilism', 'Great Awakening', 'Marbury v. Madison', 'nullification', 'Manifest Destiny', 'habeas corpus', 'laissez-faire', 'Open Door policy', 'Dust Bowl', 'containment', 'Great Society'];

type Status = 'idle' | 'loading' | 'ready' | 'error';

/**
 * A search icon in the masthead that opens a search box over the page. The
 * index is a plain file, fetched the first time the box opens. Pressing the
 * slash key opens it from anywhere.
 */
export default function SearchButton() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  function open() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    if (!entries && status !== 'loading') {
      setStatus('loading');
      fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/search-index.json`)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.json() as Promise<SearchEntry[]>;
        })
        .then((data) => {
          setEntries(data);
          setStatus('ready');
        })
        .catch(() => setStatus('error'));
    }
  }

  function close() {
    dialogRef.current?.close();
  }

  // "/" opens the search box, unless the student is typing somewhere.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      e.preventDefault();
      open();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const hits = useMemo(() => (entries ? searchEntries(entries, query) : []), [entries, query]);
  const trimmed = query.trim();

  function moveFocus(from: 'input' | number, delta: 1 | -1) {
    const links = listRef.current?.querySelectorAll<HTMLAnchorElement>('a');
    if (!links || links.length === 0) return;
    if (from === 'input') {
      if (delta === 1) links[0].focus();
      return;
    }
    const next = from + delta;
    if (next < 0) inputRef.current?.focus();
    else if (next < links.length) links[next].focus();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Search the site"
        aria-keyshortcuts="/"
        className="header-fit inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-sm px-2 text-sm font-medium text-ink-muted hover:text-ink"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M13 13l4 4" />
        </svg>
        <span className="hidden sm:inline">Search</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Search the site"
        onClose={() => {
          document.body.style.overflow = '';
          setQuery('');
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 mx-auto mt-[8vh] max-h-[84vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-sm border border-rule bg-surface p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-xs"
      >
        <div className="flex max-h-[84vh] flex-col">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              moveFocus('input', 1);
            }}
            className="flex items-center gap-3 border-b border-rule px-4 py-3"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  moveFocus('input', 1);
                }
              }}
              aria-label="Search chapters, terms and events"
              placeholder="Search chapters, terms and events"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 rounded-sm bg-transparent py-1 text-base text-ink placeholder:text-ink-soft"
            />
            <button type="button" onClick={close} className="cursor-pointer rounded-sm px-2 py-1 text-sm font-medium text-ink-muted hover:text-ink">
              Close
            </button>
          </form>

          <div className="overflow-y-auto px-2 py-2" aria-live="polite">
            {status === 'loading' && !entries && <p className="px-3 py-4 text-sm text-ink-muted">Loading the search index…</p>}
            {status === 'error' && (
              <p className="px-3 py-4 text-sm text-ink-muted">
                Search didn’t load. Check your connection and close this box to try again.
              </p>
            )}

            {entries && trimmed === '' && (
              <div className="px-3 py-3">
                <ul className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery(s);
                          inputRef.current?.focus();
                        }}
                        className="cursor-pointer rounded-sm border border-rule bg-paper px-3 py-1.5 text-sm text-ink hover:border-brand-rule hover:bg-brand-tint"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-ink-soft">Tip: press / on any page to search.</p>
              </div>
            )}

            {entries && trimmed !== '' && hits.length === 0 && (
              <p className="px-3 py-4 text-sm text-ink-muted">
                Nothing found for “{trimmed}”. Try a shorter word or check the spelling.
              </p>
            )}

            {hits.length > 0 && (
              <>
                <p className="sr-only">{hits.length} results</p>
                <ul ref={listRef} className="space-y-1">
                  {hits.map(({ entry, snippet }, i) => (
                    <li key={`${entry.u}-${entry.t}-${i}`}>
                      <Link
                        href={entry.u}
                        onClick={close}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            moveFocus(i, 1);
                          } else if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            moveFocus(i, -1);
                          }
                        }}
                        className="block rounded-sm px-3 py-2.5 hover:bg-brand-tint focus-visible:bg-brand-tint"
                      >
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-display text-base font-bold text-navy">{entry.t}</span>
                          <span className="text-xs text-ink-soft">{entry.k}</span>
                        </span>
                        <span className="mt-0.5 block text-sm leading-snug text-ink-muted">
                          {snippet.map((part, j) =>
                            part.hit ? (
                              <mark key={j} className="rounded-sm bg-brand-tint px-0.5 text-ink">
                                {part.text}
                              </mark>
                            ) : (
                              <React.Fragment key={j}>{part.text}</React.Fragment>
                            ),
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
