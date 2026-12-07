// Where image files are served from. Pure functions, safe in client components.

/** Path to a registered image's file. Raw <img> src needs the deploy base path added by hand. */
export function imageSrc(image: { dir: string; file: string }): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/images/${image.dir}/${image.file}`;
}

/** Path to a small copy of a registered image (public/images/thumbs/{sm,md}/name.jpg). */
export function thumbSrc(file: string, size: 'sm' | 'md'): string {
  const stem = file.replace(/\.[^.]+$/, '');
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/images/thumbs/${size}/${stem}.jpg`;
}
