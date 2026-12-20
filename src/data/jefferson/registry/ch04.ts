import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('JE08', 4, {
    text: 'The way, and the only way, to check and to stop this evil, is for all the red men to unite in claiming a common and equal right in the land',
    source: 'Tecumseh’s statement to Governor Harrison',
    who: 'Tecumseh',
    institution: 'The American Yawp Reader',
    date: '1810',
    url: 'https://www.americanyawp.com/reader/the-early-republic/tecumseh-letter-to-william-henry-harrison-1810/',
    locator: 'The opening of the statement',
    claim: 'Tecumseh argued that the land belonged to all Native people and no single group could sell it.',
    limits: 'The words come to us through an 1836 book by a white writer, so the exact wording is uncertain.',
  }),
  quote('JE09', 4, {
    text: 'thousands of American citizens, under the safeguard of public law and of their national flag, have been torn from their country',
    source: 'War message to Congress',
    who: 'President James Madison',
    institution: 'Miller Center, University of Virginia',
    date: 'June 1, 1812',
    url: 'https://millercenter.org/the-presidency/presidential-speeches/june-1-1812-special-message-congress-foreign-policy-crisis-war',
    locator: 'The second grievance section',
    claim: 'Madison charged that British impressment seized Americans from their own ships.',
    limits: 'The message was written to win a declaration of war.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JE08: q('JE08', 1, sources[0]),
  JE09: q('JE09', 2, sources[1]),
  'je4-1': c(
    'je4-1',
    3,
    'The American Yawp. The Early Republic.',
    'The Early Republic',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Britain and France seized about 900 American ships between 1807 and 1812. About 6,000 Americans were impressed from 1803 to 1812. British captains took sailors because they needed crews and did not accept that British subjects could become Americans. Exports fell from 108 million dollars in 1807 to 22 million in 1808 under the embargo. Young Republicans called War Hawks, such as Henry Clay and John C. Calhoun, pushed for war, and Madison signed the declaration on June 18, 1812.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/07-the-early-republic/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je4-2': c(
    'je4-2',
    4,
    'OpenStax. U.S. History, 8.4: The United States Goes Back to War.',
    'The United States Goes Back to War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In 1807 the British ship Leopard fired on the American Chesapeake off Norfolk and took four sailors. The Embargo Act of 1807 kept American ships in port. Smuggling spread and business fell by 75 percent from 1808 to 1809. Congress replaced it with a narrower law. Tecumseh and his brother Tenskwatawa revived the Western Confederacy in 1809. In 1811 William Henry Harrison attacked Prophetstown at Tippecanoe. War was declared in June 1812 over Federalist opposition.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-4-the-united-states-goes-back-to-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je4-3': c(
    'je4-3',
    5,
    'The American Yawp. Tecumseh Calls for Pan-Indian Resistance, 1810.',
    'Tecumseh Calls for Pan-Indian Resistance, 1810',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Tecumseh said the land belonged to all Native people and that a sale by only part of them was not valid.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/reader/the-early-republic/tecumseh-letter-to-william-henry-harrison-1810/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
