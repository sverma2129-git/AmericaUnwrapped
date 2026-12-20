import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { SIXTIES_UNIT } from '@/data/sixties/unit';

export function generateStaticParams() {
  return chapterParams(SIXTIES_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(SIXTIES_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={SIXTIES_UNIT} params={params} />;
}
