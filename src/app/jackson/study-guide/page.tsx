import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { JACKSON_UNIT } from '@/data/jackson/unit';

export const metadata = studyGuideMetadata(JACKSON_UNIT);

export default function Page() {
  return <StudyGuidePage unit={JACKSON_UNIT} />;
}
