import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 1.

export const sources: SourceRegistryEntry[] = [
  quote('GW01', 1, {
    text: 'He kept us out of war',
    source: 'Campaign slogan of 1916',
    who: 'Wilson’s supporters',
    institution: 'National Archives',
    date: '1916',
    url: 'https://www.archives.gov/milestone-documents/zimmermann-telegram',
    locator: 'Background on the Zimmermann telegram',
    claim: 'Wilson’s backers praised him for keeping the peace.',
    limits: 'A slogan tells us what voters liked to hear, not what would happen.',
  }),
  quote('GW02', 1, {
    text: 'the unrestricted and surprise torpedo attacks from German submarines were deadly',
    source: 'World War I and Its Aftermath',
    who: 'The American Yawp authors',
    institution: 'The American Yawp',
    date: 'Textbook, read December 18, 2026',
    url: 'https://www.americanyawp.com/text/21-world-war-i/',
    locator: 'Section on neutrality',
    claim: 'The authors say submarine attacks were far deadlier than blockades.',
    limits: 'This is a textbook’s summary.',
    type: 'SCHOLARLY_SECONDARY_SOURCE',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GW01: q('GW01', 1, sources[0]),
  GW02: q('GW02', 2, sources[1]),
  'gw1-1': c(
    'gw1-1',
    3,
    'OpenStax. U.S. History, 23.1: American Isolationism and the European Origins of War.',
    'American Isolationism and the European Origins of War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'A Serbian nationalist killed Archduke Franz Ferdinand on June 28, 1914. Alliances turned the quarrel into a war between the Central Powers and the Allies, fought with trenches, machine guns and poison gas. German U-boats tried to break the British blockade. They sank the Lusitania on May 7, 1915, and 128 Americans died. Wilson stayed neutral, kept trading, and ran in 1916 on the slogan that he kept the country out of war.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-1-american-isolationism-and-the-european-origins-of-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw1-2': c(
    'gw1-2',
    4,
    'The American Yawp. World War I and Its Aftermath.',
    'World War I and Its Aftermath',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'British blockades stopped and seized ships, which was costly, but German submarine attacks without warning killed people.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/21-world-war-i/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw1-3': c(
    'gw1-3',
    5,
    'National Archives, Zimmermann Telegram (1917).',
    'Zimmermann Telegram',
    'National Archives',
    'Milestone Documents',
    'Wilson was elected to a second term in 1916 largely because of the slogan that he kept the country out of war.',
    'The text of an opinion of the Supreme Court.',
    'https://www.archives.gov/milestone-documents/zimmermann-telegram',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
