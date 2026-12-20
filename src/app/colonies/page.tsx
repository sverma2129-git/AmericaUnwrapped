import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { COLONIES_UNIT } from '@/data/colonies/unit';

export const metadata = unitMetadata(COLONIES_UNIT);

export default function Page() {
  return <UnitPage unit={COLONIES_UNIT} />;
}
