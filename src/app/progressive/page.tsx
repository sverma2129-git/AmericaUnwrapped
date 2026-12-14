import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { PROGRESSIVE_UNIT } from '@/data/progressive/unit';

export const metadata = unitMetadata(PROGRESSIVE_UNIT);

export default function Page() {
  return <UnitPage unit={PROGRESSIVE_UNIT} />;
}
