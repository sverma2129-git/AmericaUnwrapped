import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { ANTEBELLUM_UNIT } from '@/data/antebellum/unit';

export function generateStaticParams() {
  return chapterParams(ANTEBELLUM_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(ANTEBELLUM_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={ANTEBELLUM_UNIT} params={params} />;
}
