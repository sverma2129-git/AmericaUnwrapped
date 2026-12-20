import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The American Revolution, Chapter 2.

const CONGRESS = 'https://avalon.law.yale.edu/18th_century/resolu65.asp';
const DECLARATORY = 'https://avalon.law.yale.edu/18th_century/declaratory_act_1766.asp';
const OS52 = 'https://openstax.org/books/us-history/pages/5-2-the-stamp-act-and-the-sons-and-daughters-of-liberty';
const YAWP5 = 'https://www.americanyawp.com/text/05-the-american-revolution/';

export const sources: SourceRegistryEntry[] = [
  quote('RV04', 2, {
    text: 'no taxes be imposed on them, but with their own consent, given personally, or by their representatives.',
    source: 'Resolutions of the Stamp Act Congress',
    who: 'The Stamp Act Congress',
    institution: 'Avalon Project, Yale Law School',
    date: 'October 19, 1765',
    url: CONGRESS,
    locator: 'The resolution on the rights of Englishmen',
    claim: 'Delegates from the colonies declared that Englishmen could be taxed only with their own consent or that of their representatives.',
    limits: 'The same resolutions also promised loyalty to the king and “all due subordination” to Parliament. The delegates did not ask for independence.',
  }),
  quote('RV05', 2, {
    text: 'full power and authority to make laws and statutes of sufficient force and validity to bind the colonies and people of America, subjects of the crown of Great Britain, in all cases whatsoever',
    source: 'The Declaratory Act',
    who: 'Parliament of Great Britain',
    institution: 'Avalon Project, Yale Law School',
    date: '1766',
    url: DECLARATORY,
    locator: 'Section I',
    claim: 'When it repealed the Stamp Act, Parliament declared that it could still make laws for the colonies on any matter.',
    limits: 'The act stated a claim of power. It did not by itself collect any tax.',
  }),
  quote('RV06', 2, {
    text: 'all due subordination',
    source: 'Resolutions of the Stamp Act Congress',
    who: 'The Stamp Act Congress',
    institution: 'Avalon Project, Yale Law School',
    date: 'October 19, 1765',
    url: CONGRESS,
    locator: 'The first resolution',
    claim: 'The delegates said the colonists owed the crown the same loyalty as people born in Britain, and all due subordination to Parliament.',
    limits: 'These are three words from a longer sentence about allegiance.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RV04: q('RV04', 1, sources[0]),
  RV05: q('RV05', 2, sources[1]),
  RV06: q('RV06', 3, sources[2]),
  'rv2-1': c(
    'rv2-1', 4,
    'OpenStax. U.S. History, 5.2: The Stamp Act and the Sons and Daughters of Liberty.',
    'The Stamp Act and the Sons and Daughters of Liberty', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Stamp Act of 1765 was a direct tax on printed paper, such as newspapers, legal documents and playing cards. It took effect on November 1, 1765, and was meant to raise £60,000 a year. The Quartering Act of 1765 made colonies supply British troops, and the New York Assembly refused in 1766. Parliament argued that colonists had “virtual representation,” and James Otis answered that taxation without representation is tyranny. Patrick Henry brought Virginia’s resolutions against the tax. Delegates from nine colonies met in New York in the fall of 1765. The Sons of Liberty formed in Boston that summer among artisans and shopkeepers. On August 14 a crowd attacked the stamp distributor Andrew Oliver, who resigned the next day, and another crowd wrecked the house of Thomas Hutchinson. The Daughters of Liberty boycotted British goods and held spinning bees. British merchants lobbied for repeal, and in March 1766 the government of Lord Rockingham repealed the act. The Declaratory Act kept Parliament’s claim to supreme power.',
    'A college textbook summary.',
    OS52, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'rv2-2': c(
    'rv2-2', 5,
    'The American Yawp. The American Revolution.',
    'The American Revolution', 'The American Yawp', 'Stanford University Press, open textbook',
    'The Stamp Act was the first direct tax Parliament laid on the colonists. Resistance took three forms. Assemblies passed resolutions, such as the Virginia Resolves of May 30, 1765. Merchants agreed not to import British goods, and by January 1766 London merchants told Parliament the boycott was ruining them. Crowds rioted and threatened stamp distributors, and by November 16 all twelve original distributors had resigned, so the act could not be enforced. Colonists said they could not be taxed by Parliament because they elected no members to it. Parliament repealed the act in February 1766 and passed the Declaratory Act, and colonists celebrating repeal took little notice of it.',
    'A college textbook chapter written by historians.',
    YAWP5, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
