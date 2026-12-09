import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { WEST_UNIT } from '@/data/west/unit';

export const metadata = unitMetadata(WEST_UNIT);

export default function Page() {
  return <UnitPage unit={WEST_UNIT} />;
}
