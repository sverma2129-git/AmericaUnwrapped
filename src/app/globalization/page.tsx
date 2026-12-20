import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { GLOBALIZATION_UNIT } from '@/data/globalization/unit';

export const metadata = unitMetadata(GLOBALIZATION_UNIT);

export default function Page() {
  return <UnitPage unit={GLOBALIZATION_UNIT} />;
}
