import React from 'react';
import CitationMarker from './CitationMarker';

/**
 * Turns *words* into italics (titles of books, words in another language)
 * and **words** into bold (the key terms of a chapter).
 */
function withItalics(text: string, keyPrefix: string): React.ReactNode[] {
  return text.split(/(\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g).map((piece, i) => {
    if (/^\*\*[^*\n]+\*\*$/.test(piece)) {
      return (
        <strong key={`${keyPrefix}-${i}`} className="font-semibold text-navy">
          {piece.slice(2, -2)}
        </strong>
      );
    }
    return /^\*[^*\n]+\*$/.test(piece) ? <em key={`${keyPrefix}-${i}`}>{piece.slice(1, -1)}</em> : piece;
  });
}

/** Renders a paragraph, turning inline citation markers into citation buttons. */
export default function CitedParagraph({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/(\[\^[a-zA-Z0-9_-]+\])/g);
  return (
    <p className={className}>
      {parts.map((part, idx) => {
        const match = part.match(/^\[\^([a-zA-Z0-9_-]+)\]$/);
        if (match) {
          return <CitationMarker key={idx} id={match[1]} />;
        }
        return <React.Fragment key={idx}>{withItalics(part, String(idx))}</React.Fragment>;
      })}
    </p>
  );
}
