import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { REAGAN_UNIT } from '@/data/reagan/unit';

export function generateStaticParams() {
  return chapterParams(REAGAN_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(REAGAN_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={REAGAN_UNIT} params={params} />;
}
