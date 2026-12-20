import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { EMPIRE_UNIT } from '@/data/empire/unit';

export const metadata = unitMetadata(EMPIRE_UNIT);

export default function Page() {
  return <UnitPage unit={EMPIRE_UNIT} />;
}
