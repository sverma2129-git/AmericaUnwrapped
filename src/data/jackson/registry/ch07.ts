import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('JA14', 7, {
    text: 'We love our native country, much as it has wronged us',
    source: 'Black Philadelphians defend their voting rights',
    who: 'Black residents of Philadelphia',
    institution: 'The American Yawp Reader',
    date: 'March 1838',
    url: 'https://www.americanyawp.com/reader/democracy-in-america/black-philadelphians-defend-their-voting-rights-1838/',
    locator: 'The second paragraph',
    claim: 'Black citizens claimed loyalty and rights in the country that was taking away their vote.',
    limits: 'It is one community’s appeal, written to persuade white voters.',
  }),
  quote('JA15', 7, {
    text: 'public opinion constitutes the majority; if to the legislature, it represents the majority, and implicitly obeys its injunctions',
    source: 'Democracy in America',
    who: 'Alexis de Tocqueville',
    institution: 'OpenStax, Rice University',
    date: '1835',
    url: 'https://openstax.org/books/us-history/pages/10-5-the-tyranny-and-triumph-of-the-majority',
    locator: 'Excerpt on the tyranny of the majority',
    claim: 'Tocqueville warned that a person wronged by the majority had nowhere to turn.',
    limits: 'He was a foreign visitor writing from one trip, quoted in a textbook.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JA14: q('JA14', 1, sources[0]),
  JA15: q('JA15', 2, sources[1]),
  'ja7-1': c(
    'ja7-1',
    3,
    'Black Philadelphians Defend Their Voting Rights, March 14, 1838.',
    'Appeal of Black Philadelphians',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The writers protested a reform convention that stripped them of a right held for forty seven years. They listed taxes paid, churches, schools and libraries.',
    'An appeal to fellow citizens.',
    'https://www.americanyawp.com/reader/democracy-in-america/black-philadelphians-defend-their-voting-rights-1838/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja7-2': c(
    'ja7-2',
    4,
    'OpenStax. U.S. History, 10.5: The Tyranny and Triumph of the Majority.',
    'The Tyranny and Triumph of the Majority',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Tocqueville saw equality before the law but warned of a tyranny of the majority that could overwhelm minorities, especially Native and Black people.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/10-5-the-tyranny-and-triumph-of-the-majority',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja7-3': c(
    'ja7-3',
    5,
    'The American Yawp. Democracy in America.',
    'Democracy in America',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'As property rules fell and northern states ended slavery, many passed laws that made race the basis of voting and stripped rights from free Black men.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/09-democracy-in-america/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'ja7-4': c(
    'ja7-4',
    6,
    'Rhode Islanders Protest Property Restrictions on Voting, 1834.',
    'Rhode Islanders’ protest',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Reformers demanded an end to the land rule. Years later many of them took up arms to fight for voting rights.',
    'A protest by people seeking the vote.',
    'https://www.americanyawp.com/reader/democracy-in-america/rhode-islanders-protest-property-restrictions-on-voting-1834/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
