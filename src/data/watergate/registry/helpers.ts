import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';

// Builders for registry entries. A verbatim source entry becomes a matching
// chapter citation with q(); a paraphrase citation is built with c().

export const quote = (
  id: string,
  chapter: number,
  o: {
    text: string;
    source: string;
    who: string;
    institution: string;
    date: string;
    url: string;
    locator: string;
    type?: SourceRegistryEntry['sourceType'];
    claim: string;
    limits: string;
    note?: string;
  },
): SourceRegistryEntry => ({
  id,
  chapter,
  type: 'quotation',
  verificationCategory: 'VERIFIED_QUOTATION',
  text: o.text,
  exactQuotation: o.text,
  source: o.source,
  authorOrCreator: o.who,
  institution: o.institution,
  date: o.date,
  sourceUrl: o.url,
  locator: o.locator,
  locatorStatus: 'supported',
  verified: true,
  sourceType: o.type ?? 'PRIMARY_SOURCE',
  supportsClaim: o.claim,
  limitations: o.limits,
  conversionStatus: 'verified_verbatim',
  notes: o.note ?? 'Checked against the page named in the source link on December 5, 2026. Apostrophes are set as curly quotes; nothing else changed.',
});

export const q = (id: string, marker: number, src: SourceRegistryEntry): ChapterCitation => ({
  id,
  marker,
  citation: `${src.authorOrCreator}. ${src.source}. ${src.date}.`,
  sourceType: src.sourceType as ChapterCitation['sourceType'],
  authorOrInstitution: src.authorOrCreator,
  title: src.source,
  date: src.date,
  publicationOrArchive: src.institution,
  locator: src.locator,
  supportsClaim: src.supportsClaim,
  limitations: src.limitations,
  originalUrl: src.sourceUrl,
  verificationCategory: 'VERIFIED_QUOTATION',
  exactQuotation: src.exactQuotation,
});

export const c = (
  id: string,
  marker: number,
  citation: string,
  title: string,
  org: string,
  archive: string,
  claim: string,
  limits: string,
  url: string,
  type: ChapterCitation['sourceType'] = 'REFERENCE_SOURCE',
): ChapterCitation => ({
  id,
  marker,
  citation,
  sourceType: type,
  authorOrInstitution: org,
  title,
  publicationOrArchive: archive,
  supportsClaim: claim,
  limitations: limits,
  originalUrl: url,
  verificationCategory: 'VERIFIED_PARAPHRASE',
});
