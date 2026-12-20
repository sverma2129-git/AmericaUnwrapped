import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { REVOLUTION_UNIT } from '@/data/revolution/unit';

export function generateStaticParams() {
  return chapterParams(REVOLUTION_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(REVOLUTION_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={REVOLUTION_UNIT} params={params} />;
}
