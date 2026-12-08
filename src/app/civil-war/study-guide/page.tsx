import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { CIVIL_WAR_UNIT } from '@/data/civil-war/unit';

export const metadata = studyGuideMetadata(CIVIL_WAR_UNIT);

export default function Page() {
  return <StudyGuidePage unit={CIVIL_WAR_UNIT} />;
}
