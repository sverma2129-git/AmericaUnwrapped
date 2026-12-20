import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('AB13', 7, {
    text: 'I will not equivocate',
    source: 'First issue of The Liberator',
    who: 'William Lloyd Garrison',
    institution: 'The American Yawp Reader',
    date: '1831',
    url: 'https://www.americanyawp.com/reader/religion-and-reform/william-lloyd-garrison-introduces-the-liberator-1831/',
    locator: 'The statement of purpose',
    claim: 'Garrison refused to soften his demand to end slavery.',
    limits: 'It was one editor’s pledge, and many northerners rejected him.',
  }),
  quote('AB14', 7, {
    text: 'all men and women are created equal',
    source: 'Declaration of Sentiments',
    who: 'Seneca Falls Convention',
    institution: 'National Park Service',
    date: '1848',
    url: 'https://www.nps.gov/wori/learn/historyculture/declaration-of-sentiments.htm',
    locator: 'The second paragraph',
    claim: 'The convention rewrote the Declaration of Independence to include women.',
    limits: 'It was agreed by one meeting and did not change law at once.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  AB13: q('AB13', 1, sources[0]),
  AB14: q('AB14', 2, sources[1]),
  'ab7-1': c(
    'ab7-1',
    3,
    'OpenStax. U.S. History, 13.4: Addressing Slavery.',
    'Addressing Slavery',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The American Colonization Society of 1816 sought to move free Black people to Africa and helped found Liberia. David Walker’s Appeal of 1829 urged resistance. Garrison began The Liberator in 1831 and helped found the American Anti Slavery Society in 1833, which had 250,000 members by 1838. Abolitionists used moral suasion and petitions. Most northerners rejected abolition. The Liberty Party ran James Birney in 1840.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/13-4-addressing-slavery',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab7-2': c(
    'ab7-2',
    4,
    'The American Yawp. Religion and Reform.',
    'Religion and Reform',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Mobs smashed abolitionist presses and killed editor Elijah Lovejoy. In 1836 Congress passed the gag rule to block discussion of antislavery petitions.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/10-religion-and-reform/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab7-3': c(
    'ab7-3',
    5,
    'OpenStax. U.S. History, 13.5: Women’s Rights.',
    'Women’s Rights',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Women worked in antislavery but were barred from leadership in the American Anti Slavery Society. Lucretia Mott and Elizabeth Cady Stanton met in London in 1840 and organized the Seneca Falls convention of 1848, attended by about three hundred people.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/13-5-womens-rights',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab7-4': c(
    'ab7-4',
    6,
    'Declaration of Sentiments, Seneca Falls, 1848.',
    'Declaration of Sentiments',
    'National Park Service',
    'Women’s Rights National Historical Park',
    'The declaration lists wrongs to women, including denial of the vote.',
    'The text of the declaration.',
    'https://www.nps.gov/wori/learn/historyculture/declaration-of-sentiments.htm',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
