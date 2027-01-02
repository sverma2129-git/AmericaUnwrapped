import React from 'react';
import { imageSrc } from '@/components/common/Figure';
import { IMAGE_REGISTRY, RIGHTS_LABEL } from '@/data/site/images';
import type { HeroPhoto } from '@/data/site/heroes';

/**
 * A full-width archive photo with the page title over it, and the photo's
 * caption and credit underneath. Titles inside it should be white.
 */
export default function PhotoHero({
  photo,
  kicker,
  width = 'max-w-6xl lg:px-8',
  children,
}: {
  photo: HeroPhoto;
  kicker?: string;
  /** Matches the title to the width of the page below it. */
  width?: string;
  children: React.ReactNode;
}) {
  const image = IMAGE_REGISTRY[photo.imageId];
  return (
    <header>
      <div className="relative overflow-hidden bg-navy">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export: files are served as-is from /public */}
        <img
          src={imageSrc(image)}
          alt={image.alt}
          fetchPriority="high"
          className="hero-zoom absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: photo.focus }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
        <div className="relative flex min-h-[58vh] flex-col justify-end">
          <div className={`hero-rise mx-auto w-full px-4 pb-7 pt-24 sm:px-6 [&_h1]:text-balance ${width}`}>
            {kicker && <p className="mb-1 font-display text-lg font-bold text-white">{kicker}</p>}
            {children}
          </div>
        </div>
      </div>
      <p className={`mx-auto px-4 pt-2 font-serif text-sm leading-relaxed text-ink-soft sm:px-6 ${width}`}>
        {image.caption} {image.creator}, {image.date}. {RIGHTS_LABEL[image.rights]}.{' '}
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">
          Source record
        </a>
      </p>
    </header>
  );
}
