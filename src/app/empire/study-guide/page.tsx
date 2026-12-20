import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { EMPIRE_UNIT } from '@/data/empire/unit';

export const metadata = studyGuideMetadata(EMPIRE_UNIT);

export default function Page() {
  return <StudyGuidePage unit={EMPIRE_UNIT} />;
}
