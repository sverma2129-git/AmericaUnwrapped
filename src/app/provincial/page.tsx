import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { PROVINCIAL_UNIT } from '@/data/provincial/unit';

export const metadata = unitMetadata(PROVINCIAL_UNIT);

export default function Page() {
  return <UnitPage unit={PROVINCIAL_UNIT} />;
}
