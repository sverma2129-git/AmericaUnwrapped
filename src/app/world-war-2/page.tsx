import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { WORLD_WAR_2_UNIT } from '@/data/world-war-2/unit';

export const metadata = unitMetadata(WORLD_WAR_2_UNIT);

export default function Page() {
  return <UnitPage unit={WORLD_WAR_2_UNIT} />;
}
