// Every source and citation on the site, from every unit.
import type { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import * as vietnam from '@/data/vietnam/sourceRegistry';
import * as watergate from '@/data/watergate/sourceRegistry';
import * as reagan from '@/data/reagan/sourceRegistry';
import * as civilWar from '@/data/civil-war/sourceRegistry';
import * as reconstruction from '@/data/reconstruction/sourceRegistry';
import * as west from '@/data/west/sourceRegistry';
import * as gilded from '@/data/gilded/sourceRegistry';
import * as progressive from '@/data/progressive/sourceRegistry';
import { mergeById } from './merge';

export const SOURCE_REGISTRY: SourceRegistryEntry[] = [...vietnam.SOURCE_REGISTRY, ...watergate.SOURCE_REGISTRY, ...reagan.SOURCE_REGISTRY, ...civilWar.SOURCE_REGISTRY, ...reconstruction.SOURCE_REGISTRY, ...west.SOURCE_REGISTRY, ...gilded.SOURCE_REGISTRY, ...progressive.SOURCE_REGISTRY];

export const CITATION_REGISTRY: Record<string, ChapterCitation> = mergeById('citation', [vietnam.CITATION_REGISTRY, watergate.CITATION_REGISTRY, reagan.CITATION_REGISTRY, civilWar.CITATION_REGISTRY, reconstruction.CITATION_REGISTRY, west.CITATION_REGISTRY, gilded.CITATION_REGISTRY, progressive.CITATION_REGISTRY]);
