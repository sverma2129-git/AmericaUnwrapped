import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { JEFFERSON_UNIT } from '@/data/jefferson/unit';

export const metadata = unitMetadata(JEFFERSON_UNIT);

export default function Page() {
  return <UnitPage unit={JEFFERSON_UNIT} />;
}
