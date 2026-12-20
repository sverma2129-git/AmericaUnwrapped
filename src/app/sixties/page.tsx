import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { SIXTIES_UNIT } from '@/data/sixties/unit';

export const metadata = unitMetadata(SIXTIES_UNIT);

export default function Page() {
  return <UnitPage unit={SIXTIES_UNIT} />;
}
