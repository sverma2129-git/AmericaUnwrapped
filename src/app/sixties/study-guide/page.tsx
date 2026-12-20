import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { SIXTIES_UNIT } from '@/data/sixties/unit';

export const metadata = studyGuideMetadata(SIXTIES_UNIT);

export default function Page() {
  return <StudyGuidePage unit={SIXTIES_UNIT} />;
}
