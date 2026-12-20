import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { COLD_WAR_UNIT } from '@/data/cold-war/unit';

export const metadata = unitMetadata(COLD_WAR_UNIT);

export default function Page() {
  return <UnitPage unit={COLD_WAR_UNIT} />;
}
