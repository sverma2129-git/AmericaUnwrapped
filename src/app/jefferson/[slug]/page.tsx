import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { JEFFERSON_UNIT } from '@/data/jefferson/unit';

export function generateStaticParams() {
  return chapterParams(JEFFERSON_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(JEFFERSON_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={JEFFERSON_UNIT} params={params} />;
}
