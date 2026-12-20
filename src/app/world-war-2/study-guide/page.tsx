import StudyGuidePage, { studyGuideMetadata } from '@/components/unit/StudyGuidePage';
import { WORLD_WAR_2_UNIT } from '@/data/world-war-2/unit';

export const metadata = studyGuideMetadata(WORLD_WAR_2_UNIT);

export default function Page() {
  return <StudyGuidePage unit={WORLD_WAR_2_UNIT} />;
}
