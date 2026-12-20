import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { NEW_REPUBLIC_UNIT } from '@/data/new-republic/unit';

export function generateStaticParams() {
  return chapterParams(NEW_REPUBLIC_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(NEW_REPUBLIC_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={NEW_REPUBLIC_UNIT} params={params} />;
}
