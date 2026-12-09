import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { RECONSTRUCTION_UNIT } from '@/data/reconstruction/unit';

export function generateStaticParams() {
  return chapterParams(RECONSTRUCTION_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(RECONSTRUCTION_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={RECONSTRUCTION_UNIT} params={params} />;
}
