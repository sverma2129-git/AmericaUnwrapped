import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { WORLD_WAR_2_UNIT } from '@/data/world-war-2/unit';

export function generateStaticParams() {
  return chapterParams(WORLD_WAR_2_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(WORLD_WAR_2_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={WORLD_WAR_2_UNIT} params={params} />;
}
