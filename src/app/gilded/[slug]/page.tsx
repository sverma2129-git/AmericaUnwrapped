import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { GILDED_UNIT } from '@/data/gilded/unit';

export function generateStaticParams() {
  return chapterParams(GILDED_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(GILDED_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={GILDED_UNIT} params={params} />;
}
