import TestReviewPage, { testReviewMetadata } from '@/components/unit/TestReviewPage';
import { PROGRESSIVE_UNIT } from '@/data/progressive/unit';
import { CHECK_THESE, MIX_UPS, REVIEW_PERIODS, REVIEW_SOURCES } from '@/data/progressive/testReview';
import { TEST_QUESTIONS } from '@/data/progressive/testQuestions';

const content = { periods: REVIEW_PERIODS, mixUps: MIX_UPS, checkThese: CHECK_THESE, sources: REVIEW_SOURCES, questions: TEST_QUESTIONS };

export const metadata = testReviewMetadata(PROGRESSIVE_UNIT, content);

export default function Page() {
  return <TestReviewPage unit={PROGRESSIVE_UNIT} content={content} />;
}
