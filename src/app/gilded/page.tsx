import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { GILDED_UNIT } from '@/data/gilded/unit';

export const metadata = unitMetadata(GILDED_UNIT);

export default function Page() {
  return <UnitPage unit={GILDED_UNIT} />;
}
