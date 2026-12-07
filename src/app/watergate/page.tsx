import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { WATERGATE_UNIT } from '@/data/watergate/unit';

export const metadata = unitMetadata(WATERGATE_UNIT);

export default function Page() {
  return <UnitPage unit={WATERGATE_UNIT} />;
}
