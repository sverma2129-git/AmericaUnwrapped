import UnitPage, { unitMetadata } from '@/components/unit/UnitPage';
import { NEW_DEAL_UNIT } from '@/data/new-deal/unit';

export const metadata = unitMetadata(NEW_DEAL_UNIT);

export default function Page() {
  return <UnitPage unit={NEW_DEAL_UNIT} />;
}
