import { SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote as baseQuote } from '@/data/watergate/registry/helpers';

// The colonies unit uses the same registry builders as the Watergate unit.
// Every page was read on December 17, 2026.

type QuoteOptions = Parameters<typeof baseQuote>[2];

export const quote = (id: string, chapter: number, o: QuoteOptions): SourceRegistryEntry =>
  baseQuote(id, chapter, {
    note: 'Checked against the page named in the source link on December 17, 2026. Old spellings are kept as printed; apostrophes are set as curly quotes; nothing else changed.',
    ...o,
  });

export { c, q };
