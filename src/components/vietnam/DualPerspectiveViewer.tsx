import React from 'react';
import { SidePerspective } from '@/types/vietnam';
import CitedParagraph from '@/components/common/CitedParagraph';

interface DualPerspectiveViewerProps {
  washington: SidePerspective;
  hanoi: SidePerspective;
  /** Names of the two sides, in order. */
  labels?: [string, string];
}

function Side({ place, people, side }: { place: string; people: string; side: SidePerspective }) {
  return (
    <section aria-label={place} className="min-w-0">
      <h3 className="font-display text-xl font-bold text-navy">{place}</h3>
      <p className="mt-1 text-sm text-ink-soft">
        {people}: {side.keyActors.join(', ')}
      </p>

      <h4 className="mt-6 text-sm font-bold text-ink">What they wanted</h4>
      <p className="mt-1 font-serif text-lg leading-snug text-ink">{side.strategicObjective}</p>

      <h4 className="mt-6 text-sm font-bold text-ink">What they assumed</h4>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base text-ink-muted marker:text-brand">
        {side.underlyingAssumptions.map((item) => (
          <li key={item}>
            <CitedParagraph text={item} />
          </li>
        ))}
      </ul>

      <h4 className="mt-6 text-sm font-bold text-ink">What they argued about</h4>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-base text-ink-muted marker:text-brand">
        {side.internalDebates.map((item) => (
          <li key={item}>
            <CitedParagraph text={item} />
          </li>
        ))}
      </ul>

      {side.homeFrontConstraints.length > 0 && (
        <>
          <h4 className="mt-6 text-sm font-bold text-ink">Pressures at home</h4>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-base text-ink-muted marker:text-brand">
            {side.homeFrontConstraints.map((item) => (
              <li key={item}>
                <CitedParagraph text={item} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

/** The chapter's two sides next to each other, judged by the same questions. */
export default function DualPerspectiveViewer({ washington, hanoi, labels = ['Washington', 'Hanoi'] }: DualPerspectiveViewerProps) {
  return (
    <div className="grid gap-x-12 gap-y-12 pt-8 md:grid-cols-2">
      <Side place={labels[0]} people="Who decided" side={washington} />
      <Side place={labels[1]} people="Who decided" side={hanoi} />
    </div>
  );
}
