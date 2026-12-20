import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { ANTEBELLUM_UNIT } from '@/data/antebellum/unit';

export const metadata = studyGuideMetadata(ANTEBELLUM_UNIT);

export default function Page() {
  return <StudyGuidePage unit={ANTEBELLUM_UNIT} />;
}
