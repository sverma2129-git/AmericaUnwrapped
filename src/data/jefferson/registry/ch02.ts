import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('JE03', 2, {
    text: 'We are all Republicans, we are all Federalists.',
    source: 'First inaugural address',
    who: 'Thomas Jefferson',
    institution: 'Avalon Project, Yale Law School',
    date: 'March 4, 1801',
    url: 'https://avalon.law.yale.edu/19th_century/jefinau1.asp',
    locator: 'Early in the speech',
    claim: 'Jefferson asked Americans to treat party fights as differences within one nation.',
    limits: 'A call for unity did not end party conflict.',
  }),
  quote('JE04', 2, {
    text: 'It is emphatically the province and duty of the judicial department to say what the law is.',
    source: 'Marbury v. Madison',
    who: 'Chief Justice John Marshall',
    institution: 'Legal Information Institute, Cornell Law School',
    date: '1803',
    url: 'https://www.law.cornell.edu/supremecourt/text/5/137',
    locator: 'The opinion of the Court',
    claim: 'Marshall claimed that judges decide what the law means.',
    limits: 'Courts used the power to strike down federal laws very rarely for decades after.',
  }),
  quote('JE05', 2, {
    text: 'was as real a revolution in the principles of our government as that of 76',
    source: 'Jefferson on the election of 1800',
    who: 'Thomas Jefferson',
    institution: 'The American Yawp',
    date: '1819',
    url: 'https://www.americanyawp.com/text/07-the-early-republic/',
    locator: 'Section on Jeffersonian republicanism',
    claim: 'Jefferson later called his election a second revolution, made by voting.',
    limits: 'He wrote years afterward, when he wanted to defend his legacy.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JE03: q('JE03', 1, sources[0]),
  JE04: q('JE04', 2, sources[1]),
  JE05: q('JE05', 3, sources[2]),
  'je2-1': c(
    'je2-1',
    4,
    'The American Yawp. The Early Republic.',
    'The Early Republic',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Jefferson cut taxes and the budget, limited the army to three thousand men, paid down debt and ended internal taxes in his first term. He wrote that government should answer to the people. By 1824 only three states still required property to vote. James Callender published charges, later made credible by DNA evidence, that Jefferson had a sexual relationship with Sally Hemings, one of the people he enslaved.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/07-the-early-republic/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je2-2': c(
    'je2-2',
    5,
    'OpenStax. U.S. History, 8.3: Partisan Politics.',
    'Partisan Politics',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Adams appointed many Federalist judges at the end of his term. Jefferson refused to deliver some commissions, including William Marbury’s. In 1803 Marshall ruled that Marbury had a right to a remedy but that the part of the 1789 Judiciary Act letting him come straight to the Supreme Court was unconstitutional. This set the principle of judicial review. In 1804 Aaron Burr, Jefferson’s first vice president, shot Alexander Hamilton in a duel.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-3-partisan-politics',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je2-3': c(
    'je2-3',
    6,
    'Marbury v. Madison, 5 U.S. 137 (1803).',
    'Marbury v. Madison',
    'Supreme Court of the United States',
    'Legal Information Institute',
    'The Court held that it is the duty of judges to say what the law is, and that a law in conflict with the Constitution cannot be enforced.',
    'The text of an opinion of the Supreme Court.',
    'https://www.law.cornell.edu/supremecourt/text/5/137',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
