import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { COLONIES_UNIT } from '@/data/colonies/unit';

export function generateStaticParams() {
  return chapterParams(COLONIES_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(COLONIES_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={COLONIES_UNIT} params={params} />;
}
