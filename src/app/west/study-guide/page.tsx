import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { WEST_UNIT } from '@/data/west/unit';

export const metadata = studyGuideMetadata(WEST_UNIT);

export default function Page() {
  return <StudyGuidePage unit={WEST_UNIT} />;
}
