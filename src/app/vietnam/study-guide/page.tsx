import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { VIETNAM_UNIT } from '@/data/vietnam/unit';

export const metadata = studyGuideMetadata(VIETNAM_UNIT);

export default function Page() {
  return <StudyGuidePage unit={VIETNAM_UNIT} />;
}
