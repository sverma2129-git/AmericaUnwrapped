import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { RECONSTRUCTION_UNIT } from '@/data/reconstruction/unit';

export const metadata = studyGuideMetadata(RECONSTRUCTION_UNIT);

export default function Page() {
  return <StudyGuidePage unit={RECONSTRUCTION_UNIT} />;
}
