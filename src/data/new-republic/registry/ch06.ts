import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 6.

export const sources: SourceRegistryEntry[] = [
  quote('NR17', 6, {
    text: 'adopt and pursue a conduct friendly and impartial toward the belligerant Powers',
    source: 'Proclamation of Neutrality',
    who: 'George Washington',
    institution: 'Avalon Project, Yale Law School',
    date: 'April 22, 1793',
    url: 'https://avalon.law.yale.edu/18th_century/neutra93.asp',
    locator: 'The first sentence',
    claim: 'Washington declared that the United States would not take sides in the war between France and its enemies.',
    limits: 'The word belligerent is spelled as the page prints it.',
  }),
  quote('NR18', 6, {
    text: 'Henceforth all hostilities shall cease; peace is hereby established, and shall be perpetual',
    source: 'Treaty of Greenville',
    who: 'The United States and a confederacy of Native nations',
    institution: 'Avalon Project, Yale Law School',
    date: 'August 3, 1795',
    url: 'https://avalon.law.yale.edu/18th_century/greenvil.asp',
    locator: 'Article 1',
    claim: 'The treaty ended the war for the Ohio country.',
    limits: 'The promise of lasting peace did not hold, and the same treaty took large areas of Native land.',
  }),
  quote('NR19', 6, {
    text: 'It is our true policy to steer clear of permanent alliances with any portion of the foreign world',
    source: 'Farewell Address',
    who: 'George Washington',
    institution: 'Avalon Project, Yale Law School',
    date: '1796',
    url: 'https://avalon.law.yale.edu/18th_century/washing.asp',
    locator: 'The part on foreign relations',
    claim: 'Washington advised against lasting alliances.',
    limits: 'In the same sentence he said the country should still keep the agreements it had already made.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  NR17: q('NR17', 1, sources[0]),
  NR18: q('NR18', 2, sources[1]),
  NR19: q('NR19', 3, sources[2]),
  'nr6-1': c(
    'nr6-1',
    4,
    'OpenStax. U.S. History, 8.2: The New American Republic.',
    'The New American Republic',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'A 1791 tax of 7.5 cents a gallon on whiskey angered farmers in four western Pennsylvania counties, who turned grain into liquor to ship it. In 1794 they tarred and feathered officials and stopped the mail, and Washington raised 13,000 militia. The French Revolution split Americans, especially after the king was executed in 1793. France went to war with Britain that year, and Washington declared neutrality. The French envoy Genêt recruited Americans for the French cause. Britain seized hundreds of American ships. Jay’s Treaty of 1794 got Britain to leave its northwest posts and opened some West Indian trade but did not end impressment, the forcing of American sailors into the British navy. Spain then agreed to Pinckney’s Treaty, which let American goods pass down the Mississippi through New Orleans. A slave uprising in French Saint-Domingue in 1791 alarmed slaveholders.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-2-the-new-american-republic',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nr6-2': c(
    'nr6-2',
    5,
    'The American Yawp. A New Nation.',
    'A New Nation',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'About seven thousand armed men gathered near Pittsburgh in 1794. Washington led troops in the field and the rebels scattered. Those sentenced to death were pardoned. Washington’s proclamation of neutrality came in April 1793. Republicans saw Jay’s Treaty as siding with a monarchy against a republic, and the debate hardened the two parties.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/06-a-new-nation/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'nr6-3': c(
    'nr6-3',
    6,
    'OpenStax. U.S. History, 8.3: Partisan Politics.',
    'Partisan Politics',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'From 1785 to 1795 there was war between settlers and Native nations in the Ohio country. The Shawnee and Miami defended their lands in 1790 and 1791. General Anthony Wayne defeated the Western Confederacy at Fallen Timbers in 1794. In the 1795 Treaty of Greenville the confederacy gave up its claims to much of Ohio. Washington refused to run for a third term.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-3-partisan-politics',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
