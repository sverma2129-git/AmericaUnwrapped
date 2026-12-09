import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { WEST_UNIT } from '@/data/west/unit';

export function generateStaticParams() {
  return chapterParams(WEST_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(WEST_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={WEST_UNIT} params={params} />;
}
