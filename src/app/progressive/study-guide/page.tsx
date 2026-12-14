import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { PROGRESSIVE_UNIT } from '@/data/progressive/unit';

export const metadata = studyGuideMetadata(PROGRESSIVE_UNIT);

export default function Page() {
  return <StudyGuidePage unit={PROGRESSIVE_UNIT} />;
}
