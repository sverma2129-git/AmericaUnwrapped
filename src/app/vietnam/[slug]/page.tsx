import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { VIETNAM_UNIT } from '@/data/vietnam/unit';

export function generateStaticParams() {
  return chapterParams(VIETNAM_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(VIETNAM_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={VIETNAM_UNIT} params={params} />;
}
