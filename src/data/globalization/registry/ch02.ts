import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('GZ02', 2, {
    text: 'NAFTA will tear down trade barriers between our three nations',
    source: 'Remarks on signing the trade agreement',
    who: 'President Bill Clinton',
    institution: 'The American Yawp Reader',
    date: '1993',
    url: 'https://www.americanyawp.com/reader/30-the-recent-past/bill-clinton-on-free-trade-and-financial-deregulation-1993-2000/',
    locator: 'On the trade pact',
    claim: 'Clinton promised open trade.',
    limits: 'He also predicted new jobs.',
  }),
  quote('GZ03', 2, {
    text: 'We cannot stop global change',
    source: 'Remarks on the trade agreement',
    who: 'President Bill Clinton',
    institution: 'The American Yawp Reader',
    date: '1993',
    url: 'https://www.americanyawp.com/reader/30-the-recent-past/bill-clinton-on-free-trade-and-financial-deregulation-1993-2000/',
    locator: 'On the world economy',
    claim: 'Clinton said change could only be used well.',
    limits: 'It was an argument for the pact.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ02: q('GZ02', 1, sources[0]),
  GZ03: q('GZ03', 2, sources[1]),
  'gz2-1': c(
    'gz2-1',
    3,
    'OpenStax. U.S. History, 31.4: Bill Clinton and the New Economy.',
    'Bill Clinton and the New Economy',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Clinton ran as a New Democrat, and Ross Perot took 19 percent of the vote. He supported the North American Free Trade Agreement. A health care plan failed. Republicans led by Newt Gingrich offered a Contract with America. A 1996 law set time limits on welfare and required work.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/31-4-bill-clinton-and-the-new-economy',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz2-2': c(
    'gz2-2',
    4,
    'Bill Clinton, signing statements on free trade and deregulation, 1993–2000.',
    'Clinton',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Clinton defended open trade.',
    'A president’s own case.',
    'https://www.americanyawp.com/reader/30-the-recent-past/bill-clinton-on-free-trade-and-financial-deregulation-1993-2000/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
