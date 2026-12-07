import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { REAGAN_UNIT } from '@/data/reagan/unit';

export const metadata = studyGuideMetadata(REAGAN_UNIT);

export default function Page() {
  return <StudyGuidePage unit={REAGAN_UNIT} />;
}
