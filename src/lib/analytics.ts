/**
 * Visit counter settings.
 *
 * The site counts page views with Abacus (abacus.jasoncameron.dev), a free
 * counting service that needs no account. Each page view adds one to a total and
 * one to that page's own counter. It sets no cookies and we send it nothing about
 * the visitor, though the service can see the visitor's IP address, as any server
 * can. Anyone who knows a counter's name can read its number.
 *
 * Read the numbers with `npm run visits`. Counters that go unread and unused for
 * months are deleted by the service, so run it now and then.
 *
 * Set the namespace to '' to turn counting off.
 */
export const COUNTER_NAMESPACE = 'america-unwrapped';

/** Only the published site is counted, never localhost or a copy. */
export const COUNTER_HOST = 'sverma2129-git.github.io';

export const COUNTER_API = 'https://abacus.jasoncameron.dev';

export const TOTAL_KEY = 'total';

/** The counter name for a page: "/" is "page.home", "/civil-war/study-guide" is "page.civil-war.study-guide". */
export function pageKey(pathname: string): string {
  const path = pathname.replace(/^\/+|\/+$/g, '').replace(/\//g, '.') || 'home';
  return `page.${path.replace(/[^A-Za-z0-9_.-]/g, '-')}`.slice(0, 64);
}
