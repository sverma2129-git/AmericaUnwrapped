import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { WATERGATE_UNIT } from '@/data/watergate/unit';

export const metadata = studyGuideMetadata(WATERGATE_UNIT);

export default function Page() {
  return <StudyGuidePage unit={WATERGATE_UNIT} />;
}
