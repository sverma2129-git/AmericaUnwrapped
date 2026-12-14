import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { PROGRESSIVE_UNIT } from '@/data/progressive/unit';

export function generateStaticParams() {
  return chapterParams(PROGRESSIVE_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(PROGRESSIVE_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={PROGRESSIVE_UNIT} params={params} />;
}
