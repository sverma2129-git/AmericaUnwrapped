import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { NEW_REPUBLIC_UNIT } from '@/data/new-republic/unit';

export const metadata = unitMetadata(NEW_REPUBLIC_UNIT);

export default function Page() {
  return <UnitPage unit={NEW_REPUBLIC_UNIT} />;
}
