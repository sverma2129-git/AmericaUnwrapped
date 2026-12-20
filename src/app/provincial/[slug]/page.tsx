import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { PROVINCIAL_UNIT } from '@/data/provincial/unit';

export function generateStaticParams() {
  return chapterParams(PROVINCIAL_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(PROVINCIAL_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={PROVINCIAL_UNIT} params={params} />;
}
