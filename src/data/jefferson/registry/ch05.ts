import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 5.

export const sources: SourceRegistryEntry[] = [
  quote('JE10', 5, {
    text: 'We are determined to defend our lands, and if it is his will, we wish to leave our bones upon them.',
    source: 'Tecumseh to the British commander',
    who: 'Tecumseh',
    institution: 'The American Yawp',
    date: '1813',
    url: 'https://www.americanyawp.com/text/07-the-early-republic/',
    locator: 'Section on Tecumseh',
    claim: 'Tecumseh pressed the British to stand and fight for Native land.',
    limits: 'The words are a translated speech quoted in a textbook.',
  }),
  quote('JE11', 5, {
    text: 'Congress shall not make or declare war, or authorize acts of hostility against any foreign nation, without the concurrence of two-thirds of both Houses',
    source: 'Amendments proposed by the Hartford Convention',
    who: 'New England Federalist delegates',
    institution: 'Avalon Project, Yale Law School',
    date: '1814',
    url: 'https://avalon.law.yale.edu/19th_century/hartconv.asp',
    locator: 'The proposed amendments',
    claim: 'Federalists wanted a higher bar for going to war.',
    limits: 'The amendment never passed, and the text also allowed defense against invasion.',
  }),
  quote('JE12', 5, {
    text: 'There shall be a firm and universal Peace between His Britannic Majesty and the United States',
    source: 'Treaty of Ghent',
    who: 'The United States and Britain',
    institution: 'Avalon Project, Yale Law School',
    date: 'December 24, 1814',
    url: 'https://avalon.law.yale.edu/19th_century/ghent.asp',
    locator: 'Article I',
    claim: 'The treaty ended the war and restored peace between the two nations.',
    limits: 'It did not settle impressment.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JE10: q('JE10', 1, sources[0]),
  JE11: q('JE11', 2, sources[1]),
  JE12: q('JE12', 3, sources[2]),
  'je5-1': c(
    'je5-1',
    4,
    'The American Yawp. The Early Republic.',
    'The Early Republic',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'The invasion of Canada in 1812 failed and cost control of Detroit. In 1813 Americans took Detroit back and killed Tecumseh, who had told the British commander that Native fighters would defend their lands. At sea the Constitution beat the Guerriere, earning the name Old Ironsides. The British blockaded ports, burned Washington in August 1814 and were beaten back at Fort McHenry, where Francis Scott Key wrote the Star Spangled Banner. The Red Sticks, a Creek faction, were defeated by Jackson at Horseshoe Bend, and the Creeks gave up fourteen million acres. The war strengthened national feeling.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/07-the-early-republic/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je5-2': c(
    'je5-2',
    5,
    'OpenStax. U.S. History, 8.4: The United States Goes Back to War.',
    'The United States Goes Back to War',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Perry won on Lake Erie in 1813, and Tecumseh died at the Battle of the Thames. British troops burned Washington in 1814. The Hartford Convention of December 1814 brought twenty-six Federalists together, and some called for leaving the union. The Treaty of Ghent kept the boundaries as before. On January 8, 1815, Jackson’s forces at New Orleans killed more than two thousand British soldiers, after the treaty had been signed. The convention discredited the Federalists.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-4-the-united-states-goes-back-to-war',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je5-3': c(
    'je5-3',
    6,
    'Treaty of Ghent, December 24, 1814.',
    'Treaty between the United States and Britain',
    'Avalon Project, Yale Law School',
    'Avalon Project',
    'The first article declares a firm and universal peace. The ninth article says the United States will end hostilities with Native nations and restore to them the rights and possessions they held in 1811.',
    'The English text of a treaty.',
    'https://avalon.law.yale.edu/19th_century/ghent.asp',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
