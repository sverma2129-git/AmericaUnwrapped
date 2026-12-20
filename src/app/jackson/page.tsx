import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { JACKSON_UNIT } from '@/data/jackson/unit';

export const metadata = unitMetadata(JACKSON_UNIT);

export default function Page() {
  return <UnitPage unit={JACKSON_UNIT} />;
}
