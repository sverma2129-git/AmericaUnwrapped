import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { ANTEBELLUM_UNIT } from '@/data/antebellum/unit';

export const metadata = unitMetadata(ANTEBELLUM_UNIT);

export default function Page() {
  return <UnitPage unit={ANTEBELLUM_UNIT} />;
}
