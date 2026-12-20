import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { NEW_REPUBLIC_UNIT } from '@/data/new-republic/unit';

export const metadata = studyGuideMetadata(NEW_REPUBLIC_UNIT);

export default function Page() {
  return <StudyGuidePage unit={NEW_REPUBLIC_UNIT} />;
}
