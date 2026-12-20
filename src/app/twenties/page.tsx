import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { TWENTIES_UNIT } from '@/data/twenties/unit';

export const metadata = unitMetadata(TWENTIES_UNIT);

export default function Page() {
  return <UnitPage unit={TWENTIES_UNIT} />;
}
