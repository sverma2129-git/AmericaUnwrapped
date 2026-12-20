import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('AB01', 1, {
    text: 'I was now going to be an alien among strangers',
    source: 'An emigrant recalls arriving',
    who: 'Rebecca Burlend',
    institution: 'The American Yawp Reader',
    date: '1848, about 1831',
    url: 'https://www.americanyawp.com/reader/the-market-revolution/rebecca-burlend-recalls-her-emigration-from-england-to-illinois-1848/',
    locator: 'The passage on leaving the ship',
    claim: 'A newcomer felt cut off from home on reaching the United States.',
    limits: 'She wrote years later and came from England, not Ireland or Germany.',
  }),
  quote('AB02', 1, {
    text: 'This nativist movement, especially fearful of the growing Catholic presence, sought to limit European immigration',
    source: 'The Market Revolution',
    who: 'American Yawp authors',
    institution: 'The American Yawp',
    date: 'Textbook, read December 18, 2026',
    url: 'https://www.americanyawp.com/text/08-the-market-revolution/',
    locator: 'Section on immigration',
    claim: 'The authors say fear of Catholics drove the movement against immigrants.',
    limits: 'This is the judgment of a textbook’s authors.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  AB01: q('AB01', 1, sources[0]),
  AB02: q('AB02', 2, sources[1]),
  'ab1-1': c(
    'ab1-1',
    3,
    'The American Yawp. The Market Revolution.',
    'The Market Revolution',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'More than five million immigrants arrived between 1820 and 1860, and by the Civil War nearly one in eight Americans was born abroad. Over 250,000 Irish came from 1820 to 1840 and 1.7 million from 1840 to 1860, many fleeing famine. Irish settled mostly in coastal cities and did unskilled work. Over 1.5 million Germans came, many as families with skills and money, and many farmed in the Old Northwest. Nativists targeted Catholics, and the American Party, or Know Nothings, rose in the 1850s. Immigration fell after 1855.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/08-the-market-revolution/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab1-2': c(
    'ab1-2',
    4,
    'OpenStax. U.S. History, 9.2: A Vibrant Capitalist Republic.',
    'A Vibrant Capitalist Republic',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'New York City grew from 33,000 people in 1790 to 200,000 by 1820 and 270,000 by 1825.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/9-2-a-vibrant-capitalist-republic',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab1-3': c(
    'ab1-3',
    5,
    'Rebecca Burlend recalls her emigration from England to Illinois, 1848.',
    'Burlend’s account',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Burlend described landing at New Orleans, traveling up the Mississippi and feeling like an unsettled exile.',
    'A personal account written after the events.',
    'https://www.americanyawp.com/reader/the-market-revolution/rebecca-burlend-recalls-her-emigration-from-england-to-illinois-1848/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
