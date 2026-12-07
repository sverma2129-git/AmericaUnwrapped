import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { REAGAN_UNIT } from '@/data/reagan/unit';

export const metadata = unitMetadata(REAGAN_UNIT);

export default function Page() {
  return <UnitPage unit={REAGAN_UNIT} />;
}
