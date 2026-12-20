import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Colonial society, Chapter 5.

const FRANKLIN = 'https://www.gutenberg.org/cache/epub/20203/pg20203.txt';
const OS44 = 'https://openstax.org/books/us-history/pages/4-4-great-awakening-and-enlightenment';
const YAWP4 = 'https://www.americanyawp.com/text/04-colonial-society/';
const ZENGER = 'https://www.nps.gov/feha/learn/historyculture/the-trial-of-john-peter-zenger.htm';

export const sources: SourceRegistryEntry[] = [
  quote('PV08', 5, {
    text: 'These libraries have improved the general conversation of the Americans, made the common tradesmen and farmers as intelligent as most gentlemen from other countries',
    source: 'The Autobiography of Benjamin Franklin',
    who: 'Benjamin Franklin',
    institution: 'Project Gutenberg',
    date: 'Written 1771, describing the 1730s',
    url: FRANKLIN,
    locator: 'End of the first part, on the Library Company of Philadelphia',
    claim: 'Franklin believed that subscription libraries had spread learning to ordinary colonists.',
    limits: 'Franklin founded the first of these libraries, so he had reason to praise them. He wrote this in 1771, as quarrels with Britain grew, and in the same sentence he linked the libraries to the colonists’ defense of their rights.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  PV08: q('PV08', 1, sources[0]),
  'pv5-1': c(
    'pv5-1', 2,
    'OpenStax. U.S. History, 4.4: The Great Awakening and the Enlightenment.',
    'The Great Awakening and the Enlightenment', 'OpenStax, Rice University', 'U.S. History, open textbook',
    'The Enlightenment was an eighteenth-century movement that put reason over superstition and science over blind faith. Thinkers such as John Locke, Isaac Newton and Voltaire used the press to question accepted knowledge. Rationalism held that people could gain knowledge by reason rather than by relying on scripture or church authorities; empiricism held that knowledge comes from experience and observation. Benjamin Franklin, born in Boston in 1706, was apprenticed in 1718 to his brother’s print shop, where he learned to write by copying the Spectator. At seventeen he ran away to Philadelphia, where he published the Pennsylvania Gazette from the late 1720s and Poor Richard’s almanac from 1732. Franklin was a deist, who believed in a God who created the world but did not take part in its events, and who valued good works over church doctrine. He founded the Library Company of Philadelphia in 1731 and the American Philosophical Society in 1743, laid the groundwork for the University of Pennsylvania in 1749, and helped found Pennsylvania Hospital in 1751. After retiring from printing in 1748, he studied electricity, reasoned that lightning could be led safely to the ground, promoted lightning rods, and published his findings in 1751.',
    'A college textbook summary.',
    OS44, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv5-2': c(
    'pv5-2', 3,
    'The American Yawp. Colonial Society.',
    'Colonial Society', 'The American Yawp', 'Stanford University Press, open textbook',
    'White male voting was far more widespread in the colonies than in Europe, and colonial assemblies regulated business, levied taxes, cared for the poor, built roads and ran most schooling. The most common political quarrel was between an elected assembly and the royal governor. Royal colonies, such as Virginia and New York, had governors appointed by the king, who could veto the assembly. Proprietary colonies, such as Pennsylvania and Maryland, had governors chosen by a proprietor. Charter colonies, Massachusetts, Rhode Island and Connecticut, elected their own governors. Assemblies approved taxes and budgets and saw it as their duty to check the governor’s power. Colonists widely accepted the idea of a social contract, that government is put in place by the people, an idea from Thomas Hobbes and John Locke. Philadelphia passed Boston as the printing capital in 1770, helped by Franklin’s arrival in 1723 and by German immigrants who wanted books in their own language.',
    'A college textbook chapter written by historians.',
    YAWP4, 'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'pv5-3': c(
    'pv5-3', 4,
    'National Park Service. The Trial of John Peter Zenger. Federal Hall National Memorial.',
    'The Trial of John Peter Zenger', 'National Park Service', 'Federal Hall National Memorial',
    'The printer John Peter Zenger was charged with printing a false, scandalous and seditious libel against New York’s governor, William Cosby. The court disbarred his first lawyers. After Zenger had spent a year in jail, his trial began on August 4, 1735. The chief justice told the jury that the truth of a libel was no defense, but Andrew Hamilton of Philadelphia argued that truth is a defense against libel. The jury found Zenger not guilty. The Park Service links the case to the later protection of a free press in the First Amendment.',
    'A short history from the National Park Service.',
    ZENGER, 'REFERENCE_SOURCE',
  ),
};
