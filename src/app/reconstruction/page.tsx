import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { RECONSTRUCTION_UNIT } from '@/data/reconstruction/unit';

export const metadata = unitMetadata(RECONSTRUCTION_UNIT);

export default function Page() {
  return <UnitPage unit={RECONSTRUCTION_UNIT} />;
}
