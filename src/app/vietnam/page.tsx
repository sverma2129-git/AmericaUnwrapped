import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { VIETNAM_UNIT } from '@/data/vietnam/unit';

export const metadata = unitMetadata(VIETNAM_UNIT);

export default function Page() {
  return <UnitPage unit={VIETNAM_UNIT} />;
}
