import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('EM03', 2, {
    text: 'When we are guaranteed freedom and equality before the law, as other American citizens, then we will have a right, as such, to take up arms in defense of our country.',
    source: 'Debate over enlistment',
    who: 'Black residents of Hartford, as reported by the Indianapolis Freeman',
    institution: 'The American Yawp Reader',
    date: 'March 19, 1898',
    url: 'https://www.americanyawp.com/reader/19-american-empire/african-americans-debate-enlistment-1898/',
    locator: 'The end of the article',
    claim: 'The writers asked for protection at home before fighting abroad.',
    limits: 'Other Black Americans did volunteer.',
  }),
  quote('EM04', 2, {
    text: 'hereby disclaims any disposition of intention to exercise sovereignty, jurisdiction, or control over said island except for pacification thereof',
    source: 'The Teller Amendment',
    who: 'United States Congress',
    institution: 'National Archives',
    date: 'April 1898',
    url: 'https://www.archives.gov/milestone-documents/platt-amendment',
    locator: 'Quoted in the archives summary',
    claim: 'Congress promised not to take Cuba for itself.',
    limits: 'The wording is quoted as printed on the archives page, and control continued in other forms.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM03: q('EM03', 1, sources[0]),
  EM04: q('EM04', 2, sources[1]),
  'em2-1': c(
    'em2-1',
    3,
    'OpenStax. U.S. History, 22.2: The Spanish American War and Overseas Empire.',
    'The Spanish American War and Overseas Empire',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Cubans rose against Spain in 1895. Spain forced rural people into camps where many died. Sugar businesses and a Cuba Libre movement pressed for action, and Hearst and Pulitzer printed sensational stories. The Maine exploded on February 15, 1898, killing over 250, and many historians now think it was likely an accident. Congress authorized war in April with the Teller Amendment. The war lasted about ten weeks, and nearly ten thousand Black men volunteered.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-2-the-spanish-american-war-and-overseas-empire',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em2-2': c(
    'em2-2',
    4,
    'African Americans Debate Enlistment, 1898.',
    'Debate over enlistment',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'A newspaper report said some Black men in Hartford wanted protection from lynching before serving.',
    'A newspaper report reprinted in a reader.',
    'https://www.americanyawp.com/reader/19-american-empire/african-americans-debate-enlistment-1898/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em2-3': c(
    'em2-3',
    5,
    'National Archives, Platt Amendment (1903), background on the Teller Amendment.',
    'Platt Amendment page',
    'National Archives',
    'Milestone Documents',
    'The page quotes the Teller Amendment disclaiming American control of Cuba.',
    'A government archive’s explanation.',
    'https://www.archives.gov/milestone-documents/platt-amendment',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
