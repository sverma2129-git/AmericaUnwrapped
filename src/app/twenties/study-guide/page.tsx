import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { TWENTIES_UNIT } from '@/data/twenties/unit';

export const metadata = studyGuideMetadata(TWENTIES_UNIT);

export default function Page() {
  return <StudyGuidePage unit={TWENTIES_UNIT} />;
}
