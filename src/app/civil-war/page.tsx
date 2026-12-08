import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { CIVIL_WAR_UNIT } from '@/data/civil-war/unit';

export const metadata = unitMetadata(CIVIL_WAR_UNIT);

export default function Page() {
  return <UnitPage unit={CIVIL_WAR_UNIT} />;
}
