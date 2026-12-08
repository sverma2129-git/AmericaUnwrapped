import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { CIVIL_WAR_UNIT } from '@/data/civil-war/unit';

export function generateStaticParams() {
  return chapterParams(CIVIL_WAR_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(CIVIL_WAR_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={CIVIL_WAR_UNIT} params={params} />;
}
