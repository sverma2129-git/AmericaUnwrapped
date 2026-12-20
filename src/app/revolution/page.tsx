import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { REVOLUTION_UNIT } from '@/data/revolution/unit';

export const metadata = unitMetadata(REVOLUTION_UNIT);

export default function Page() {
  return <UnitPage unit={REVOLUTION_UNIT} />;
}
