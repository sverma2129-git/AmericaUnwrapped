import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { JACKSON_UNIT } from '@/data/jackson/unit';

export function generateStaticParams() {
  return chapterParams(JACKSON_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(JACKSON_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={JACKSON_UNIT} params={params} />;
}
