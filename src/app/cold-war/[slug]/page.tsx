import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { COLD_WAR_UNIT } from '@/data/cold-war/unit';

export function generateStaticParams() {
  return chapterParams(COLD_WAR_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(COLD_WAR_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={COLD_WAR_UNIT} params={params} />;
}
