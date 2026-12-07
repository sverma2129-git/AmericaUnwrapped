import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { WATERGATE_UNIT } from '@/data/watergate/unit';

export function generateStaticParams() {
  return chapterParams(WATERGATE_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(WATERGATE_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={WATERGATE_UNIT} params={params} />;
}
