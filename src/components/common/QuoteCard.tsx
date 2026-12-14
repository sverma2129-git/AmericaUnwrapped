import React from 'react';
import { CITATION_REGISTRY } from '@/data/site/sources';
import { isVerbatimQuotation } from '@/lib/citations';
import CitationMarker from './CitationMarker';

/**
 * A verified quotation shown as a source to read before a question. It shows nothing for an id
 * that is not a verified quotation, so a paraphrase can never appear in quotation marks.
 */
export default function QuoteCard({ citationId, className = '' }: { citationId: string; className?: string }) {
  const c = CITATION_REGISTRY[citationId];
  if (!c || !isVerbatimQuotation(c)) return null;
  return (
    <figure className={`bg-parchment rounded-sm p-5 ${className}`}>
      <blockquote className="font-display text-base sm:text-lg text-ink leading-snug">&ldquo;{c.exactQuotation}&rdquo;</blockquote>
      <figcaption className="mt-2 text-xs text-ink-muted">
        {c.authorOrInstitution}, {c.title}, {c.date}
        <CitationMarker id={c.id} />
      </figcaption>
    </figure>
  );
}
