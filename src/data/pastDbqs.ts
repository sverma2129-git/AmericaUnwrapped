import type { PastExamQuestion } from '@/types/studyGuide';

/**
 * Document-based questions from released College Board exams, described in our
 * own words. Each link opens the College Board's booklet. Checked against the
 * booklets in January 2027. A unit lists a question when its years cover a good
 * part of the question's.
 */
const booklet = (file: string) => `https://apcentral.collegeboard.org/media/pdf/${file}.pdf`;
const DBQ = 'The document-based question';

export const SLAVERY_2024: PastExamQuestion = {
  exam: '2024 exam, set 1',
  question: DBQ,
  summary: 'Asked how far slavery shaped American society from 1783 to 1840.',
  url: booklet('ap24-frq-us-history-set-1'),
};

export const THREATS_2024: PastExamQuestion = {
  exam: '2024 exam, set 2',
  question: DBQ,
  summary: 'Asked how far beliefs about threats to the United States shaped society from 1917 to 1945.',
  url: booklet('ap24-frq-us-history-set-2'),
};

export const GOVERNMENT_2025: PastExamQuestion = {
  exam: '2025 exam, set 1',
  question: DBQ,
  summary: 'Asked how far the federal government’s role in the economy changed from 1932 to 1980.',
  url: booklet('ap25-frq-us-history-set-1'),
};

export const ECONOMY_2025: PastExamQuestion = {
  exam: '2025 exam, set 2',
  question: DBQ,
  summary: 'Asked how far economic changes influenced American society from 1865 to 1910.',
  url: booklet('ap25-frq-us-history-set-2'),
};

export const WOMEN_2026: PastExamQuestion = {
  exam: '2026 exam',
  question: DBQ,
  summary: 'Asked how far women’s part in public life changed from 1783 to 1855.',
  url: booklet('ap26-frq-us-history'),
};
