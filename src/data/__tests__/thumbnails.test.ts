import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { IMAGE_REGISTRY } from '@/data/site/images';

describe('thumbnails', () => {
  it('every registered image has a small and a medium copy', () => {
    const missing = Object.values(IMAGE_REGISTRY).flatMap((image) => {
      const name = `${image.file.replace(/\.[^.]+$/, '')}.jpg`;
      return ['sm', 'md']
        .filter((size) => !existsSync(join(process.cwd(), 'public/images/thumbs', size, name)))
        .map((size) => `${size}/${name}`);
    });
    expect(missing).toEqual([]);
  });
});
