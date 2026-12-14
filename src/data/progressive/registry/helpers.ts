import { SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote as baseQuote } from '@/data/watergate/registry/helpers';

// The Progressive Era unit uses the same registry builders as the Watergate unit.
// Every page was read on December 9, 2026.

type QuoteOptions = Parameters<typeof baseQuote>[2];

export const quote = (id: string, chapter: number, o: QuoteOptions): SourceRegistryEntry =>
  baseQuote(id, chapter, {
    note: 'Checked against the page named in the source link on December 9, 2026. Apostrophes are set as curly quotes; nothing else changed.',
    ...o,
  });

export { c, q };
