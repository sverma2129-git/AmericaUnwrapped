import Link from 'next/link';
import { CHAPTER_COUNT, VIETNAM_CHAPTERS } from '@/data/vietnam/chapters';
import ReportMistakeLink from '@/components/common/ReportMistakeLink';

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

          <nav aria-labelledby="footer-vietnam">
            <h2 id="footer-vietnam" className="text-sm font-bold text-ink">
              The Vietnam War
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/vietnam" className={linkClass}>All {CHAPTER_COUNT} chapters</Link></li>
              <li><Link href={`/vietnam/${VIETNAM_CHAPTERS[0].id}`} className={linkClass}>Start at Chapter 1</Link></li>
              <li><Link href="/vietnam/study-guide" className={linkClass}>Study guide</Link></li>
              <li><Link href="/vietnam/presidents-desk" className={linkClass}>The President’s desk</Link></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-site">
            <h2 id="footer-site" className="text-sm font-bold text-ink">
              Site
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/" className={linkClass}>All units</Link></li>
              <li><Link href="/teachers" className={linkClass}>For teachers</Link></li>
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/about#image-credits" className={linkClass}>Image credits</Link></li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} America Unwrapped. No ads, no tracking, no accounts.</p>
          <ReportMistakeLink className="underline underline-offset-2 hover:text-brand">
            Found a mistake? Tell us.
          </ReportMistakeLink>
        </div>
      </div>
    </footer>
  );
}
