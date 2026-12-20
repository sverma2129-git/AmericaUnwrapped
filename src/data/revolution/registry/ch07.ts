import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 7.

const DUNMORE = 'https://www.pbs.org/wgbh/aia/part2/2h42t.html';
const KING = 'https://www.americanyawp.com/reader/the-american-revolution/boston-king-recalls-fighting-for-the-british-and-for-his-freedom-1798/';
const ADAMS = 'https://www.americanyawp.com/reader/the-american-revolution/abigail-and-john-adams-converse-on-womens-rights-1776/';
const ONEIDA = 'https://www.americanyawp.com/reader/the-american-revolution/oneida-declaration-of-neutrality-1775/';
const OS61 = 'https://openstax.org/books/us-history/pages/6-1-britains-law-and-order-strategy-and-its-consequences';
const OS64 = 'https://openstax.org/books/us-history/pages/6-4-identity-during-the-american-revolution';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV17', 7, {
    text: 'all indentured Servants, Negroes, or others, (appertaining to Rebels,) free that are able and willing to bear Arms',
    source: 'Dunmore’s Proclamation',
    who: 'John Murray, Earl of Dunmore, royal governor of Virginia',
    institution: 'PBS, Africans in America',
    date: 'November 1775',
    url: DUNMORE,
    locator: 'The sentence that begins “And I do hereby further declare”',
    claim: 'The royal governor of Virginia offered freedom to servants and enslaved people held by rebels if they would join the king’s troops.',
    limits: 'The offer covered only people held by rebels who could fight. It was meant to weaken the rebellion, not to end slavery.',
  }),
  quote('RV18', 7, {
    text: 'the horrors and devastation of war happily terminated, and peace was restored between America and Great Britain, which diffused universal joy among all parties, except us, who had escaped from slavery and taken refuge in the English army',
    source: 'Memoirs of the Life of Boston King',
    who: 'Boston King',
    institution: 'The American Yawp Reader',
    date: '1798',
    url: KING,
    locator: 'The account of New York in 1783',
    claim: 'King, who had escaped slavery, remembered that peace brought Black refugees fear, not joy, because they thought they would be returned to their owners.',
    limits: 'King wrote years later for a religious magazine.',
  }),
  quote('RV19', 7, {
    text: 'I desire you would Remember the Ladies, and be more generous and favourable to them than your ancestors.',
    source: 'Letter to John Adams',
    who: 'Abigail Adams',
    institution: 'The American Yawp Reader',
    date: 'March 31, 1776',
    url: ADAMS,
    locator: 'The paragraph about the new code of laws',
    claim: 'Abigail Adams asked her husband to protect women when Congress made new laws.',
    limits: 'This was a private letter. John Adams treated the request as a joke, and the law for married women did not change then.',
  }),
  quote('RV20', 7, {
    text: 'As we have declared for peace, we desire you will not apply to our Indian brethren in New-England for their assistance.',
    source: 'Oneida Declaration of Neutrality',
    who: 'The chief warriors of the Oneida',
    institution: 'The American Yawp Reader',
    date: 'June 19, 1775',
    url: ONEIDA,
    locator: 'Near the end of the declaration',
    claim: 'The Oneida told New England that they would stay out of the war and asked that other Native people be left out too.',
    limits: 'A missionary interpreted and wrote down the statement. It shows the Oneida position in 1775, not their choices later in the war.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV17: q('RV17', 1, sources[0]),
  RV18: q('RV18', 2, sources[1]),
  RV19: q('RV19', 3, sources[2]),
  RV20: q('RV20', 4, sources[3]),
  'rv7-1': c(
    'rv7-1', 5,
    'OpenStax. U.S. History, 6.4: Identity during the American Revolution.',
    'Identity during the American Revolution', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Revolution became many civil wars. Historians estimate that from 20 to over 30 percent of colonists were Loyalists. States seized Loyalist land and required oaths of loyalty. William Franklin, Benjamin Franklin’s son and the royal governor of New Jersey, stayed loyal and moved to England. As many as 100,000 colonists left the new nation, over thirty thousand of them for Canada. Thousands of enslaved people escaped to the British, including people held by Washington, Jefferson and Patrick Henry. The Mohawk and the Creek sided with Britain, and Joseph Brant led Mohawk fighters; the British did not keep promises to protect Native land. Women produced cloth and food, ran farms, nursed soldiers and followed the army as cooks and washerwomen. Esther Reed led a fundraising drive in Philadelphia for the army. Paper money printed by Congress and the states lost value fast, and by 1781 it took 146 Continental dollars to equal one dollar in gold.',
    'A college textbook summary. The page also gives figures on wartime money in its section on supplies.',
    OS64, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv7-2': c(
    'rv7-2', 6,
    'OpenStax. U.S. History, 6.1: Britain’s Law-and-Order Strategy and Its Consequences.',
    'Britain’s Law-and-Order Strategy and Its Consequences', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'In November 1775 Lord Dunmore offered freedom to enslaved people and servants of rebels who would fight for the king. The offer alarmed slaveholders, strengthened their commitment to the Patriot cause and moved some to call for independence. Dunmore left Virginia in 1776.',
    'A college textbook summary.',
    OS61, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv7-3': c(
    'rv7-3', 7,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'At first Washington resisted letting Black men join the Continental Army, but he gave in. Peter Salem was freed to serve in the militia and fought at Lexington and Bunker Hill. Britain offered freedom for practical reasons, and formerly enslaved people often served as laborers in the Black Pioneers. In 1783 British commanders kept their promise and took thousands of freed people to Canada, the Caribbean or Britain, although the treaty said not to. Most northern states soon passed gradual emancipation laws, while some owners in the Lower South took back offers of freedom. Abigail Adams ran the family farm in Braintree. Women did not gain civic equality, though the idea of republican motherhood gave them a case for education. Many Native nations, including the Shawnee, Creek, Cherokee and Iroquois, had sided with Britain, and the American victory opened the way for expansion onto their lands. States kept seizing Loyalist property despite the treaty.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
