import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { GREAT_WAR_UNIT } from '@/data/great-war/unit';

export const metadata = studyGuideMetadata(GREAT_WAR_UNIT);

export default function Page() {
  return <StudyGuidePage unit={GREAT_WAR_UNIT} />;
}
