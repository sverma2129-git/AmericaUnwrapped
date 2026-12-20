import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('AB09', 5, {
    text: 'The secrets of slavery are concealed like those of the Inquisition',
    source: 'Incidents in the life of a slave girl',
    who: 'Harriet Jacobs',
    institution: 'The American Yawp Reader',
    date: '1861',
    url: 'https://www.americanyawp.com/reader/the-cotton-revolution/harriet-jacobs-on-rape-and-slavery/',
    locator: 'The opening of the excerpt',
    claim: 'Jacobs said slaveholders hid abuse, especially of women.',
    limits: 'She wrote under a pen name after escaping.',
  }),
  quote('AB10', 5, {
    text: 'You have seen how a man was made a slave; you shall see how a slave was made a man',
    source: 'Narrative of the Life of Frederick Douglass',
    who: 'Frederick Douglass',
    institution: 'Project Gutenberg',
    date: '1845',
    url: 'https://www.gutenberg.org/ebooks/23',
    locator: 'Chapter ten',
    claim: 'Douglass presented resisting a brutal master as the turning point of his life.',
    limits: 'It was written for readers in the North to support abolition.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  AB09: q('AB09', 1, sources[0]),
  AB10: q('AB10', 2, sources[1]),
  'ab5-1': c(
    'ab5-1',
    3,
    'OpenStax. U.S. History, 12.2: African Americans in the Antebellum United States.',
    'African Americans in the Antebellum United States',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'By 1850 about 3.2 million people were enslaved, 1.8 million in cotton. Slaveholders used violence and threats of sale. Enslaved people could not legally marry but formed families. They kept stories, work songs with double meanings, African customs and Christian faith. They resisted by slowing work, breaking tools and other acts.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/12-2-african-americans-in-the-antebellum-united-states',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab5-2': c(
    'ab5-2',
    4,
    'OpenStax. U.S. History, 13.4: Addressing Slavery.',
    'Addressing Slavery',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1831 Nat Turner led a revolt in Southampton County, Virginia, in which about sixty five white people were killed. Virginia executed fifty six people, militias killed about two hundred more, and southern states tightened slavery.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/13-4-addressing-slavery',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab5-3': c(
    'ab5-3',
    5,
    'Harriet Jacobs on rape and slavery.',
    'Jacobs’s narrative',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Jacobs described sexual abuse by her enslaver and the silence that surrounded it.',
    'A narrative by a formerly enslaved woman.',
    'https://www.americanyawp.com/reader/the-cotton-revolution/harriet-jacobs-on-rape-and-slavery/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ab5-4': c(
    'ab5-4',
    6,
    'Frederick Douglass, Narrative of the Life of Frederick Douglass, 1845.',
    'Douglass’s narrative',
    'Project Gutenberg',
    'Project Gutenberg',
    'Douglass described slavery in Maryland, his fight with an overseer and his escape.',
    'An autobiography.',
    'https://www.gutenberg.org/ebooks/23',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
