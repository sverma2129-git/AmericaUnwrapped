import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('TW14', 7, {
    text: 'not heroics, but healing; not nostrums, but normalcy',
    source: 'Return to normalcy',
    who: 'Senator Warren G. Harding',
    institution: 'The American Yawp Reader',
    date: 'May 14, 1920',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/warren-g-harding-and-the-return-to-normalcy-1920/',
    locator: 'Address in Boston',
    claim: 'Harding promised calm after war and reform.',
    limits: 'A campaign speech promises more than it can show.',
  }),
  quote('TW15', 7, {
    text: 'the chief business of the American people is business',
    source: 'On business',
    who: 'President Calvin Coolidge',
    institution: 'OpenStax, Rice University',
    date: '1925',
    url: 'https://openstax.org/books/us-history/pages/24-4-republican-ascendancy-politics-in-the-1920s',
    locator: 'Opening of the section',
    claim: 'Coolidge put business at the center of national life.',
    limits: 'It is often quoted without the rest of his speech.',
  }),
  quote('TW16', 7, {
    text: 'Bureaucracy is ever desirous of spreading its influence and its power.',
    source: 'Principles and Ideals of the United States Government',
    who: 'Herbert Hoover',
    institution: 'The American Yawp Reader',
    date: 'October 1928',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/herbert-hoover-principles-and-ideals-of-the-united-states-government-1928/',
    locator: 'Middle of the speech',
    claim: 'Hoover warned against government growth.',
    limits: 'He spoke before the crash of 1929.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW14: q('TW14', 1, sources[0]),
  TW15: q('TW15', 2, sources[1]),
  TW16: q('TW16', 3, sources[2]),
  'tw7-1': c(
    'tw7-1',
    4,
    'OpenStax. U.S. History, 24.4: Republican Ascendancy: Politics in the 1920s.',
    'Republican Ascendancy: Politics in the 1920s',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Harding won 61 percent of the popular vote in 1920, cut taxes with Mellon, created a federal budget process and held a conference to reduce navies. Interior Secretary Fall took bribes in the Teapot Dome scandal and was convicted. Harding died in 1923. Coolidge favored business and won in 1924. Hoover beat Al Smith, a Catholic, in 1928.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-4-republican-ascendancy-politics-in-the-1920s',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw7-2': c(
    'tw7-2',
    5,
    'Warren G. Harding, speech on normalcy, 1920.',
    'Harding’s speech',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Harding asked for restoration instead of revolution.',
    'A campaign speech.',
    'https://www.americanyawp.com/reader/22-the-new-era/warren-g-harding-and-the-return-to-normalcy-1920/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw7-3': c(
    'tw7-3',
    6,
    'Herbert Hoover, Principles and Ideals of the United States Government, 1928.',
    'Hoover’s speech',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Hoover said government operation of business would harm liberty.',
    'A campaign speech.',
    'https://www.americanyawp.com/reader/22-the-new-era/herbert-hoover-principles-and-ideals-of-the-united-states-government-1928/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
