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
import { IMAGE_REGISTRY as COLONIES_IMAGES } from '@/data/colonies/images';
import { IMAGE_REGISTRY as PROVINCIAL_IMAGES } from '@/data/provincial/images';
import { IMAGE_REGISTRY as REVOLUTION_IMAGES } from '@/data/revolution/images';
import { IMAGE_REGISTRY as GLOBALIZATION_IMAGES } from '@/data/globalization/images';
import { IMAGE_REGISTRY as SIXTIES_IMAGES } from '@/data/sixties/images';
import { IMAGE_REGISTRY as COLD_WAR_IMAGES } from '@/data/cold-war/images';
import { IMAGE_REGISTRY as WORLD_WAR_2_IMAGES } from '@/data/world-war-2/images';
import { IMAGE_REGISTRY as NEW_DEAL_IMAGES } from '@/data/new-deal/images';
import { IMAGE_REGISTRY as TWENTIES_IMAGES } from '@/data/twenties/images';
import { IMAGE_REGISTRY as GREAT_WAR_IMAGES } from '@/data/great-war/images';
import { IMAGE_REGISTRY as EMPIRE_IMAGES } from '@/data/empire/images';
import { IMAGE_REGISTRY as ANTEBELLUM_IMAGES } from '@/data/antebellum/images';
import { IMAGE_REGISTRY as JACKSON_IMAGES } from '@/data/jackson/images';
import { IMAGE_REGISTRY as JEFFERSON_IMAGES } from '@/data/jefferson/images';
import { IMAGE_REGISTRY as NEW_REPUBLIC_IMAGES } from '@/data/new-republic/images';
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
  inFolder('colonies', COLONIES_IMAGES),
  inFolder('provincial', PROVINCIAL_IMAGES),
  inFolder('revolution', REVOLUTION_IMAGES),
  inFolder('globalization', GLOBALIZATION_IMAGES),
  inFolder('sixties', SIXTIES_IMAGES),
  inFolder('cold-war', COLD_WAR_IMAGES),
  inFolder('world-war-2', WORLD_WAR_2_IMAGES),
  inFolder('new-deal', NEW_DEAL_IMAGES),
  inFolder('twenties', TWENTIES_IMAGES),
  inFolder('great-war', GREAT_WAR_IMAGES),
  inFolder('empire', EMPIRE_IMAGES),
  inFolder('antebellum', ANTEBELLUM_IMAGES),
  inFolder('jackson', JACKSON_IMAGES),
  inFolder('jefferson', JEFFERSON_IMAGES),
  inFolder('new-republic', NEW_REPUBLIC_IMAGES),
]);
