import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { GLOBALIZATION_UNIT } from '@/data/globalization/unit';

export function generateStaticParams() {
  return chapterParams(GLOBALIZATION_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(GLOBALIZATION_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={GLOBALIZATION_UNIT} params={params} />;
}
