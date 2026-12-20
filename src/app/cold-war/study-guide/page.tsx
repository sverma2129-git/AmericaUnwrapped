import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { COLD_WAR_UNIT } from '@/data/cold-war/unit';

export const metadata = studyGuideMetadata(COLD_WAR_UNIT);

export default function Page() {
  return <StudyGuidePage unit={COLD_WAR_UNIT} />;
}
