'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const KEY = 'america-unwrapped:text-size';

type Size = 'normal' | 'large' | 'larger';

const OPTIONS: { id: Size; label: string; sample: string }[] = [
  { id: 'normal', label: 'Normal', sample: 'text-sm' },
  { id: 'large', label: 'Large', sample: 'text-lg' },
  { id: 'larger', label: 'Larger', sample: 'text-2xl' },
];

/** Sets the page's base size. The layout applies the saved choice before the page paints. */
function apply(size: Size) {
  if (size === 'normal') delete document.documentElement.dataset.text;
  else document.documentElement.dataset.text = size;
}

const listeners = new Set<() => void>();

function readSize(): Size {
  const saved = document.documentElement.dataset.text;
  return saved === 'large' || saved === 'larger' ? saved : 'normal';
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * "Aa" in the masthead. Three text sizes, remembered in this browser only.
 * Everything on the site is sized in rem, so changing the base size scales it all.
 */
export default function TextSizeButton() {
  const [open, setOpen] = useState(false);
  const size = useSyncExternalStore(subscribe, readSize, () => 'normal' as Size);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  function choose(next: Size) {
    apply(next);
    listeners.forEach((l) => l());
    try {
      if (next === 'normal') window.localStorage.removeItem(KEY);
      else window.localStorage.setItem(KEY, next);
    } catch {
      // Storage can be blocked. The choice still holds until the page is closed.
    }
  }

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Text size"
        aria-expanded={open}
        aria-controls="text-size-panel"
        onClick={() => setOpen((v) => !v)}
        className="header-fit inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-sm px-2 text-ink-muted hover:text-ink"
      >
        <span aria-hidden="true" className="font-display font-bold leading-none">
          <span className="text-xs">A</span>
          <span className="text-lg">A</span>
        </span>
        <span aria-hidden="true" className="ml-1.5 hidden text-sm font-medium sm:inline">
          Text size
        </span>
      </button>

      <div
        id="text-size-panel"
        hidden={!open}
        className="absolute right-0 top-full z-50 mt-2 w-56 rounded-sm border border-rule bg-surface p-3"
      >
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Text size</legend>
          <div className="mt-2 space-y-1">
            {OPTIONS.map((o) => (
              <label
                key={o.id}
                className="flex cursor-pointer items-center gap-3 rounded-sm px-2 py-1.5 hover:bg-brand-tint has-[:checked]:bg-brand-tint"
              >
                <input
                  type="radio"
                  name="text-size"
                  checked={size === o.id}
                  onChange={() => choose(o.id)}
                  // A tap or click closes the menu. Arrow keys also click a radio, with no detail, and leave it open.
                  onClick={(e) => {
                    if (e.detail > 0) setOpen(false);
                  }}
                  className="h-4 w-4"
                />
                <span className={`font-display font-bold leading-none ${o.sample}`} aria-hidden="true">
                  Aa
                </span>
                <span className="text-sm text-ink">{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
