import ChapterPage, { chapterMetadata, chapterParams, type ChapterParams } from '@/components/unit/ChapterPage';
import { NEW_DEAL_UNIT } from '@/data/new-deal/unit';

export function generateStaticParams() {
  return chapterParams(NEW_DEAL_UNIT);
}

export function generateMetadata({ params }: { params: ChapterParams }) {
  return chapterMetadata(NEW_DEAL_UNIT, params);
}

export default function Page({ params }: { params: ChapterParams }) {
  return <ChapterPage unit={NEW_DEAL_UNIT} params={params} />;
}
