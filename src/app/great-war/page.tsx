import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { GREAT_WAR_UNIT } from '@/data/great-war/unit';

export const metadata = unitMetadata(GREAT_WAR_UNIT);

export default function Page() {
  return <UnitPage unit={GREAT_WAR_UNIT} />;
}
