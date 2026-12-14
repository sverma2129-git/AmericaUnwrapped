// "Look closer" details for images, from every unit.
import { LOOK_CLOSER as VIETNAM_LOOK_CLOSER, type LookCloserEntry } from '@/data/vietnam/lookCloser';
import { LOOK_CLOSER as WATERGATE_LOOK_CLOSER } from '@/data/watergate/lookCloser';
import { LOOK_CLOSER as REAGAN_LOOK_CLOSER } from '@/data/reagan/lookCloser';
import { LOOK_CLOSER as CIVIL_WAR_LOOK_CLOSER } from '@/data/civil-war/lookCloser';
import { LOOK_CLOSER as RECONSTRUCTION_LOOK_CLOSER } from '@/data/reconstruction/lookCloser';
import { LOOK_CLOSER as WEST_LOOK_CLOSER } from '@/data/west/lookCloser';
import { LOOK_CLOSER as GILDED_LOOK_CLOSER } from '@/data/gilded/lookCloser';
import { LOOK_CLOSER as PROGRESSIVE_LOOK_CLOSER } from '@/data/progressive/lookCloser';
import { mergeById } from './merge';

export type { LookCloserEntry, LookCloserSpot } from '@/data/vietnam/lookCloser';

export const LOOK_CLOSER: Record<string, LookCloserEntry> = mergeById('look-closer', [VIETNAM_LOOK_CLOSER, WATERGATE_LOOK_CLOSER, REAGAN_LOOK_CLOSER, CIVIL_WAR_LOOK_CLOSER, RECONSTRUCTION_LOOK_CLOSER, WEST_LOOK_CLOSER, GILDED_LOOK_CLOSER, PROGRESSIVE_LOOK_CLOSER]);
