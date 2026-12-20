import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { EMPIRE_UNIT } from '@/data/empire/unit';

export function generateStaticParams() {
  return chapterParams(EMPIRE_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(EMPIRE_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={EMPIRE_UNIT} params={params} />;
}
