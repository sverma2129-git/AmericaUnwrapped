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
import * as colonies from '@/data/colonies/sourceRegistry';
import * as provincial from '@/data/provincial/sourceRegistry';
import * as revolution from '@/data/revolution/sourceRegistry';
import * as globalization from '@/data/globalization/sourceRegistry';
import * as sixties from '@/data/sixties/sourceRegistry';
import * as coldWar from '@/data/cold-war/sourceRegistry';
import * as worldWar2 from '@/data/world-war-2/sourceRegistry';
import * as newDeal from '@/data/new-deal/sourceRegistry';
import * as twenties from '@/data/twenties/sourceRegistry';
import * as greatWar from '@/data/great-war/sourceRegistry';
import * as empire from '@/data/empire/sourceRegistry';
import * as antebellum from '@/data/antebellum/sourceRegistry';
import * as jackson from '@/data/jackson/sourceRegistry';
import * as jefferson from '@/data/jefferson/sourceRegistry';
import * as newRepublic from '@/data/new-republic/sourceRegistry';
import { mergeById } from './merge';

export const SOURCE_REGISTRY: SourceRegistryEntry[] = [...vietnam.SOURCE_REGISTRY, ...watergate.SOURCE_REGISTRY, ...reagan.SOURCE_REGISTRY, ...civilWar.SOURCE_REGISTRY, ...reconstruction.SOURCE_REGISTRY, ...west.SOURCE_REGISTRY, ...gilded.SOURCE_REGISTRY, ...progressive.SOURCE_REGISTRY, ...colonies.SOURCE_REGISTRY, ...provincial.SOURCE_REGISTRY, ...revolution.SOURCE_REGISTRY, ...newRepublic.SOURCE_REGISTRY, ...jefferson.SOURCE_REGISTRY, ...jackson.SOURCE_REGISTRY, ...antebellum.SOURCE_REGISTRY, ...empire.SOURCE_REGISTRY, ...greatWar.SOURCE_REGISTRY, ...twenties.SOURCE_REGISTRY, ...newDeal.SOURCE_REGISTRY, ...worldWar2.SOURCE_REGISTRY, ...coldWar.SOURCE_REGISTRY, ...sixties.SOURCE_REGISTRY, ...globalization.SOURCE_REGISTRY];

export const CITATION_REGISTRY: Record<string, ChapterCitation> = mergeById('citation', [vietnam.CITATION_REGISTRY, watergate.CITATION_REGISTRY, reagan.CITATION_REGISTRY, civilWar.CITATION_REGISTRY, reconstruction.CITATION_REGISTRY, west.CITATION_REGISTRY, gilded.CITATION_REGISTRY, progressive.CITATION_REGISTRY, colonies.CITATION_REGISTRY, provincial.CITATION_REGISTRY, revolution.CITATION_REGISTRY, newRepublic.CITATION_REGISTRY, jefferson.CITATION_REGISTRY, jackson.CITATION_REGISTRY, antebellum.CITATION_REGISTRY, empire.CITATION_REGISTRY, greatWar.CITATION_REGISTRY, twenties.CITATION_REGISTRY, newDeal.CITATION_REGISTRY, worldWar2.CITATION_REGISTRY, coldWar.CITATION_REGISTRY, sixties.CITATION_REGISTRY, globalization.CITATION_REGISTRY]);
