import PhotoViewer from '@/components/common/PhotoViewer';
import { IMAGE_REGISTRY } from '@/data/site/images';

const SHOWN = 12;

/** A wall of the unit's photos and documents, spread across its chapters. Each opens full screen. */
export default function UnitGallery({ unitId, skip }: { unitId: string; skip: string[] }) {
  const all = Object.values(IMAGE_REGISTRY).filter((image) => image.dir === unitId && !skip.includes(image.id));
  const count = Math.min(SHOWN, all.length);
  const images = Array.from({ length: count }, (_, i) => all[Math.floor((i * all.length) / count)]);
  if (images.length === 0) return null;

  return (
    <section aria-labelledby="gallery-title" className="mt-20 border-t-2 border-ink pt-5 sm:mt-28">
      <h2 id="gallery-title" className="font-display text-2xl font-bold text-navy">
        Pictures from this unit
      </h2>
      <p className="mt-2 text-base text-ink-muted">Tap one to see it full screen, with where it came from.</p>
      <ul className="mt-6 columns-2 gap-3 sm:columns-3 lg:columns-4">
        {images.map((image) => (
          <li key={image.id} className="mb-3 break-inside-avoid">
            <PhotoViewer imageId={image.id} preview />
          </li>
        ))}
      </ul>
    </section>
  );
}
