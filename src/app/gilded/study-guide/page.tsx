import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { GILDED_UNIT } from '@/data/gilded/unit';

export const metadata = studyGuideMetadata(GILDED_UNIT);

export default function Page() {
  return <StudyGuidePage unit={GILDED_UNIT} />;
}
