import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { JEFFERSON_UNIT } from '@/data/jefferson/unit';

export const metadata = studyGuideMetadata(JEFFERSON_UNIT);

export default function Page() {
  return <StudyGuidePage unit={JEFFERSON_UNIT} />;
}
