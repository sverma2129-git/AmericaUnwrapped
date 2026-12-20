import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { TWENTIES_UNIT } from '@/data/twenties/unit';

export function generateStaticParams() {
  return chapterParams(TWENTIES_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(TWENTIES_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={TWENTIES_UNIT} params={params} />;
}
