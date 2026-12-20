// "Look closer" details for images, from every unit.
import { LOOK_CLOSER as VIETNAM_LOOK_CLOSER, type LookCloserEntry } from '@/data/vietnam/lookCloser';
import { LOOK_CLOSER as WATERGATE_LOOK_CLOSER } from '@/data/watergate/lookCloser';
import { LOOK_CLOSER as REAGAN_LOOK_CLOSER } from '@/data/reagan/lookCloser';
import { LOOK_CLOSER as CIVIL_WAR_LOOK_CLOSER } from '@/data/civil-war/lookCloser';
import { LOOK_CLOSER as RECONSTRUCTION_LOOK_CLOSER } from '@/data/reconstruction/lookCloser';
import { LOOK_CLOSER as WEST_LOOK_CLOSER } from '@/data/west/lookCloser';
import { LOOK_CLOSER as GILDED_LOOK_CLOSER } from '@/data/gilded/lookCloser';
import { LOOK_CLOSER as PROGRESSIVE_LOOK_CLOSER } from '@/data/progressive/lookCloser';
import { LOOK_CLOSER as COLONIES_LOOK_CLOSER } from '@/data/colonies/lookCloser';
import { LOOK_CLOSER as PROVINCIAL_LOOK_CLOSER } from '@/data/provincial/lookCloser';
import { LOOK_CLOSER as REVOLUTION_LOOK_CLOSER } from '@/data/revolution/lookCloser';
import { LOOK_CLOSER as GLOBALIZATION_LOOK_CLOSER } from '@/data/globalization/lookCloser';
import { LOOK_CLOSER as SIXTIES_LOOK_CLOSER } from '@/data/sixties/lookCloser';
import { LOOK_CLOSER as COLD_WAR_LOOK_CLOSER } from '@/data/cold-war/lookCloser';
import { LOOK_CLOSER as WORLD_WAR_2_LOOK_CLOSER } from '@/data/world-war-2/lookCloser';
import { LOOK_CLOSER as NEW_DEAL_LOOK_CLOSER } from '@/data/new-deal/lookCloser';
import { LOOK_CLOSER as TWENTIES_LOOK_CLOSER } from '@/data/twenties/lookCloser';
import { LOOK_CLOSER as GREAT_WAR_LOOK_CLOSER } from '@/data/great-war/lookCloser';
import { LOOK_CLOSER as EMPIRE_LOOK_CLOSER } from '@/data/empire/lookCloser';
import { LOOK_CLOSER as ANTEBELLUM_LOOK_CLOSER } from '@/data/antebellum/lookCloser';
import { LOOK_CLOSER as JACKSON_LOOK_CLOSER } from '@/data/jackson/lookCloser';
import { LOOK_CLOSER as JEFFERSON_LOOK_CLOSER } from '@/data/jefferson/lookCloser';
import { LOOK_CLOSER as NEW_REPUBLIC_LOOK_CLOSER } from '@/data/new-republic/lookCloser';
import { mergeById } from './merge';

export type { LookCloserEntry, LookCloserSpot } from '@/data/vietnam/lookCloser';

export const LOOK_CLOSER: Record<string, LookCloserEntry> = mergeById('look-closer', [VIETNAM_LOOK_CLOSER, WATERGATE_LOOK_CLOSER, REAGAN_LOOK_CLOSER, CIVIL_WAR_LOOK_CLOSER, RECONSTRUCTION_LOOK_CLOSER, WEST_LOOK_CLOSER, GILDED_LOOK_CLOSER, PROGRESSIVE_LOOK_CLOSER, COLONIES_LOOK_CLOSER, PROVINCIAL_LOOK_CLOSER, REVOLUTION_LOOK_CLOSER, NEW_REPUBLIC_LOOK_CLOSER, JEFFERSON_LOOK_CLOSER, JACKSON_LOOK_CLOSER, ANTEBELLUM_LOOK_CLOSER, EMPIRE_LOOK_CLOSER, GREAT_WAR_LOOK_CLOSER, TWENTIES_LOOK_CLOSER, NEW_DEAL_LOOK_CLOSER, WORLD_WAR_2_LOOK_CLOSER, COLD_WAR_LOOK_CLOSER, SIXTIES_LOOK_CLOSER, GLOBALIZATION_LOOK_CLOSER]);
