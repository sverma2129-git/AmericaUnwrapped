import Link from 'next/link';
import { UNITS, chapterCount, chapterHref, studyGuideHref, unitHref } from '@/data/units';
import ReportMistakeLink from '@/components/common/ReportMistakeLink';
import { COUNTER_NAMESPACE } from '@/lib/analytics';

const linkClass = 'text-ink-muted hover:text-brand';

export default function Footer() {
  return (
    <footer role="contentinfo" className="mt-24 bg-parchment text-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Link href="/" className="font-display text-lg font-bold tracking-tight text-navy">
              America Unwrapped
            </Link>
          </div>

          {UNITS.map((unit) => (
            <nav key={unit.id} aria-labelledby={`footer-${unit.id}`}>
              <h2 id={`footer-${unit.id}`} className="text-sm font-bold text-ink">
                {unit.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link href={unitHref(unit.id)} className={linkClass}>{unit.chapters.length === 1 ? 'The chapter' : `All ${chapterCount(unit.chapters.length)}`}</Link></li>
                <li><Link href={chapterHref(unit.chapters[0])} className={linkClass}>Start at Chapter 1</Link></li>
                <li><Link href={studyGuideHref(unit.id)} className={linkClass}>Study guide</Link></li>
                {unit.simulation && (
                  <li><Link href={unit.simulation.href} className={linkClass}>{unit.simulation.label}</Link></li>
                )}
              </ul>
            </nav>
          ))}

          <nav aria-labelledby="footer-site">
            <h2 id="footer-site" className="text-sm font-bold text-ink">
              Site
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/" className={linkClass}>All units</Link></li>
              <li><Link href="/ap" className={linkClass}>AP U.S. History units</Link></li>
              <li><Link href="/teachers" className={linkClass}>For teachers</Link></li>
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/about#image-credits" className={linkClass}>Image credits</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} America Unwrapped.{' '}
            {COUNTER_NAMESPACE
              ? 'No ads, no accounts, no cookies. Page views are counted by an outside counting service.'
              : 'No ads, no tracking, no accounts.'}
          </p>
          <ReportMistakeLink className="underline underline-offset-2 hover:text-brand">
            Found a mistake? Tell us.
          </ReportMistakeLink>
        </div>
      </div>
    </footer>
  );
}
