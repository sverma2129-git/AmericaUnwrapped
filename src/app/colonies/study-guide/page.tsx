import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { COLONIES_UNIT } from '@/data/colonies/unit';

export const metadata = studyGuideMetadata(COLONIES_UNIT);

export default function Page() {
  return <StudyGuidePage unit={COLONIES_UNIT} />;
}
