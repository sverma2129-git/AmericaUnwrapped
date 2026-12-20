import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('WW01', 1, {
    text: 'It is a policy not of isolation, but of independence',
    source: 'America First speech',
    who: 'Charles A. Lindbergh',
    institution: 'The American Yawp Reader',
    date: '1941',
    url: 'https://www.americanyawp.com/reader/24-world-war-ii/charles-a-lindbergh-america-first-1941/',
    locator: 'On the America First Committee',
    claim: 'Lindbergh rejected the label of isolation.',
    limits: 'Opponents saw the policy as isolation all the same.',
  }),
  quote('WW02', 1, {
    text: 'most Americans, including many prominent politicians, were leery of getting too involved in European affairs',
    source: 'The Origins of War',
    who: 'OpenStax authors',
    institution: 'OpenStax, Rice University',
    date: 'Textbook, read December 18, 2026',
    url: 'https://openstax.org/books/us-history/pages/27-1-the-origins-of-war-europe-asia-and-the-united-states',
    locator: 'Opening',
    claim: 'The authors describe the public mood between the wars.',
    limits: 'Views were not uniform.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WW01: q('WW01', 1, sources[0]),
  WW02: q('WW02', 2, sources[1]),
  'ww1-1': c(
    'ww1-1',
    3,
    'OpenStax. U.S. History, 27.1: The Origins of War.',
    'The Origins of War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The Washington Naval Conference of 1921 and 1922 limited navies. The crash of 1929 spread economic crisis. Mussolini led Fascist Italy and Hitler gained power in 1933. Japan set up Manchukuo in 1931 and invaded China in 1937. Senator Nye claimed bankers and arms makers had drawn the country into the last war, and Neutrality Acts of 1935 to 1937 banned arms sales and loans to nations at war.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/27-1-the-origins-of-war-europe-asia-and-the-united-states',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
