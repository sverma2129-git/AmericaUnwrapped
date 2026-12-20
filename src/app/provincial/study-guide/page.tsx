import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { PROVINCIAL_UNIT } from '@/data/provincial/unit';

export const metadata = studyGuideMetadata(PROVINCIAL_UNIT);

export default function Page() {
  return <StudyGuidePage unit={PROVINCIAL_UNIT} />;
}
