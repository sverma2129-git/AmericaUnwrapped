import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { REVOLUTION_UNIT } from '@/data/revolution/unit';

export const metadata = studyGuideMetadata(REVOLUTION_UNIT);

export default function Page() {
  return <StudyGuidePage unit={REVOLUTION_UNIT} />;
}
