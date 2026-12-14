import type { Metadata } from 'next';
import Link from 'next/link';
import { UNITS, studyGuideHref, unitHref } from '@/data/units';
import { canonical, socialMeta } from '@/lib/social';

const DESCRIPTION =
  'Where each America Unwrapped unit fits in the nine units of AP U.S. History, and how the free-response questions work from the May 2027 exam.';

export const metadata: Metadata = {
  title: 'AP U.S. History units',
  description: DESCRIPTION,
  ...socialMeta('AP U.S. History units', DESCRIPTION),
  ...canonical('/ap'),
};

/** The nine units of the College Board course, with their years. */
const AP_UNITS = [
  { unit: 1, years: '1491–1607' },
  { unit: 2, years: '1607–1754' },
  { unit: 3, years: '1754–1800' },
  { unit: 4, years: '1800–1848' },
  { unit: 5, years: '1844–1877' },
  { unit: 6, years: '1865–1898' },
  { unit: 7, years: '1890–1945' },
  { unit: 8, years: '1945–1980' },
  { unit: 9, years: '1980–present' },
];

const textLink = 'font-medium text-brand underline decoration-brand-rule underline-offset-4 hover:decoration-brand';
const heading = 'font-display text-2xl font-bold tracking-tight text-navy';

export default function ApPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <header>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">AP U.S. History units</h1>
        <p className="mt-4 max-w-[52ch] font-serif text-xl leading-snug text-ink">
          The AP course splits American history into nine units. Here is where each of our units fits.
        </p>
      </header>

      <section aria-labelledby="map-title" className="mt-12">
        <h2 id="map-title" className={heading}>
          Our units in the AP course
        </h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-base">
            <caption className="sr-only">AP U.S. History units and the America Unwrapped units that cover them</caption>
            <thead>
              <tr className="border-b-2 border-rule text-sm text-ink-muted">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  AP unit
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Years
                </th>
                <th scope="col" className="py-2 font-semibold">
                  Our units
                </th>
              </tr>
            </thead>
            <tbody>
              {AP_UNITS.map(({ unit, years }) => {
                const ours = UNITS.filter((u) => u.ap.unit === unit);
                return (
                  <tr key={unit} className="border-b border-rule align-top">
                    <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                      Unit {unit}
                    </th>
                    <td className="py-3 pr-4 tabular-nums text-ink">{years}</td>
                    <td className="py-3 text-ink">
                      {ours.length === 0 ? (
                        <span className="text-ink-muted">Not covered yet</span>
                      ) : (
                        <ul className="space-y-1">
                          {ours.map((u) => (
                            <li key={u.id}>
                              <Link href={unitHref(u.id)} className={textLink}>
                                {u.title}
                              </Link>{' '}
                              <span className="text-ink-muted">
                                ({u.from}–{u.to})
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-[62ch] text-base text-ink-muted">
          The years of AP units overlap, and so do ours. A unit can fit more than one AP unit; we list it under the one
          that covers most of it.
        </p>
      </section>

      <section aria-labelledby="exam-title" className="mt-16">
        <h2 id="exam-title" className={heading}>
          The free-response questions from May 2027
        </h2>
        <div className="reading mt-5 space-y-5 text-ink">
          <p>The written part of the exam changed for May 2027. Each of the three short-answer questions starts with a source:</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>A historian’s argument.</li>
            <li>A primary source, such as a speech, letter or law.</li>
            <li>A picture, map or chart.</li>
          </ol>
          <p>
            The long essay asks one broad question that covers about half the course, and it opens with a short statement
            to set it up. The document-based question still gives you a set of sources to use in an argument.
          </p>
          <p>
            Every study guide has a practice set in this format, and the documents for each DBQ prompt are in its writing
            section. For the official rules and scoring, see the{' '}
            <a
              href="https://apcentral.collegeboard.org/courses/ap-united-states-history"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              College Board’s course page
            </a>
            .
          </p>
        </div>
        <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {UNITS.map((u) => (
            <li key={u.id}>
              <Link href={`${studyGuideHref(u.id)}#ap-exam`} className={textLink}>
                {u.shortTitle} practice set
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
