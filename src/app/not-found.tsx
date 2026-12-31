import Link from 'next/link';
import Figure from '@/components/common/Figure';
import { UNITS } from '@/data/units';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <h1 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">We can’t find that page</h1>
      <p className="mt-4 max-w-[46ch] font-serif text-xl leading-snug text-ink">
        The address may be mistyped, or the page may have moved. Pick a unit from the home page, or use Search at the top.
      </p>
      <div className="mt-8">
        <Link href="/" className="inline-block rounded-sm bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-hover">
          Go to the home page
        </Link>
      </div>
      <Figure imageId={UNITS[0].photo.imageId} className="mt-10" />
    </div>
  );
}
