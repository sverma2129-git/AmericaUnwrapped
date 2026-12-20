import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { GLOBALIZATION_UNIT } from '@/data/globalization/unit';

export const metadata = studyGuideMetadata(GLOBALIZATION_UNIT);

export default function Page() {
  return <StudyGuidePage unit={GLOBALIZATION_UNIT} />;
}
