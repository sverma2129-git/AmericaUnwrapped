import { describe, expect, it } from 'vitest';
import { pageKey } from '@/lib/analytics';

describe('pageKey', () => {
  it('names the home page', () => {
    expect(pageKey('/')).toBe('page.home');
  });

  it('joins path parts with dots', () => {
    expect(pageKey('/civil-war/study-guide/')).toBe('page.civil-war.study-guide');
  });

  it('stays within the names the counter accepts', () => {
    expect(pageKey(`/${'a b/'.repeat(40)}`)).toMatch(/^[A-Za-z0-9_.-]{3,64}$/);
  });
});
