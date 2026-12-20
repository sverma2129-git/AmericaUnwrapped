import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { GREAT_WAR_UNIT } from '@/data/great-war/unit';

export function generateStaticParams() {
  return chapterParams(GREAT_WAR_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(GREAT_WAR_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={GREAT_WAR_UNIT} params={params} />;
}
