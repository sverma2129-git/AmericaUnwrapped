import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { NEW_DEAL_UNIT } from '@/data/new-deal/unit';

export const metadata = studyGuideMetadata(NEW_DEAL_UNIT);

export default function Page() {
  return <StudyGuidePage unit={NEW_DEAL_UNIT} />;
}
