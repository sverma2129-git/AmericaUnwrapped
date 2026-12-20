import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('JE06', 3, {
    text: 'The inhabitants of the ceded territory shall be incorporated in the Union of the United States',
    source: 'Louisiana Purchase Treaty',
    who: 'The United States and France',
    institution: 'Avalon Project, Yale Law School',
    date: 'April 30, 1803',
    url: 'https://avalon.law.yale.edu/19th_century/louis1.asp',
    locator: 'Article III',
    claim: 'The treaty promised that people in Louisiana would become part of the United States with the rights of citizens.',
    limits: 'The promise did not cover enslaved people or Native nations as equals.',
  }),
  quote('JE07', 3, {
    text: 'throw himself on the justice of his country',
    source: 'Jefferson on acting beyond the written law',
    who: 'Thomas Jefferson',
    institution: 'The American Yawp',
    date: 'Quoted in the textbook',
    url: 'https://www.americanyawp.com/text/07-the-early-republic/',
    locator: 'Section on Jeffersonian republicanism',
    claim: 'Jefferson held that a leader might act for the public good beyond strict limits and then answer to the nation.',
    limits: 'These are a few words quoted in a textbook, and the idea could justify many things.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  JE06: q('JE06', 1, sources[0]),
  JE07: q('JE07', 2, sources[1]),
  'je3-1': c(
    'je3-1',
    3,
    'OpenStax. U.S. History, 8.3: Partisan Politics.',
    'Partisan Politics',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Spain held New Orleans and let Americans ship goods there. In 1802 that right was lost after Spain had agreed to give Louisiana to France. Jefferson sent Robert Livingston and James Monroe to secure access. Since the Haitian Revolution had ruined Napoleon’s American plans, he agreed in 1803 to sell Louisiana for 15 million dollars, which doubled the size of the country.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/8-3-partisan-politics',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je3-2': c(
    'je3-2',
    4,
    'The American Yawp. The Early Republic.',
    'The Early Republic',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'Jefferson questioned whether the Constitution allowed the purchase but believed he had to act beyond its strict limits when the good of the nation was at stake. Rebellion and yellow fever in Haiti helped push Napoleon to sell.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/07-the-early-republic/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je3-3': c(
    'je3-3',
    5,
    'Louisiana Purchase Treaty, April 30, 1803.',
    'Treaty between the United States and France',
    'Avalon Project, Yale Law School',
    'Avalon Project',
    'Article III says the inhabitants will be incorporated in the Union, receive the rights of citizens as soon as possible and be protected in their liberty, property and religion.',
    'The English text of a treaty.',
    'https://avalon.law.yale.edu/19th_century/louis1.asp',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'je3-4': c(
    'je3-4',
    6,
    'OpenStax. U.S. History, 11.1: Lewis and Clark.',
    'Lewis and Clark',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Jefferson sent army captain Meriwether Lewis, who chose William Clark, to lead the Corps of Discovery. They set off in May 1804 to seek a river route to the Pacific, map the land, open trade and claim the territory. They wintered in a Mandan village in what is now North Dakota. Sacagawea, a Shoshone woman, served as interpreter. An encounter with Blackfeet ended with two Blackfeet men killed. They reached the Pacific in 1805 and returned to St. Louis in 1806 with one man lost. No all-water route existed, but the land was mapped and claimed.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/11-1-lewis-and-clark',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
