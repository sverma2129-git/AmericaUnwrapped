// Every image on the site, from every unit. Components look images up here by
// id; each unit keeps its own registry and folder under public/images.
import { IMAGE_REGISTRY as VIETNAM_IMAGES, type ImageRecord } from '@/data/vietnam/images';
import { IMAGE_REGISTRY as WATERGATE_IMAGES } from '@/data/watergate/images';
import { IMAGE_REGISTRY as REAGAN_IMAGES } from '@/data/reagan/images';
import { IMAGE_REGISTRY as CIVIL_WAR_IMAGES } from '@/data/civil-war/images';
import { IMAGE_REGISTRY as RECONSTRUCTION_IMAGES } from '@/data/reconstruction/images';
import { IMAGE_REGISTRY as WEST_IMAGES } from '@/data/west/images';
import { IMAGE_REGISTRY as GILDED_IMAGES } from '@/data/gilded/images';
import { IMAGE_REGISTRY as PROGRESSIVE_IMAGES } from '@/data/progressive/images';
import { mergeById } from './merge';

export { RIGHTS_LABEL } from '@/data/vietnam/images';
export type { ImageRecord, ImageRights } from '@/data/vietnam/images';

/** An image plus the folder under public/images that holds its file. */
export interface SiteImage extends ImageRecord {
  dir: string;
}

function inFolder(dir: string, registry: Record<string, ImageRecord>): Record<string, SiteImage> {
  return Object.fromEntries(Object.entries(registry).map(([id, image]) => [id, { ...image, dir }]));
}

export const IMAGE_REGISTRY: Record<string, SiteImage> = mergeById('image', [
  inFolder('vietnam', VIETNAM_IMAGES),
  inFolder('watergate', WATERGATE_IMAGES),
  inFolder('reagan', REAGAN_IMAGES),
  inFolder('civil-war', CIVIL_WAR_IMAGES),
  inFolder('reconstruction', RECONSTRUCTION_IMAGES),
  inFolder('west', WEST_IMAGES),
  inFolder('gilded', GILDED_IMAGES),
  inFolder('progressive', PROGRESSIVE_IMAGES),
]);
