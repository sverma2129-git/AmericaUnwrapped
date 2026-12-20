import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('GZ05', 4, {
    text: 'our war against terror is only beginning',
    source: 'State of the Union address',
    who: 'President George W. Bush',
    institution: 'The American Yawp Reader',
    date: '2002',
    url: 'https://www.americanyawp.com/reader/30-the-recent-past/george-w-bush-on-the-post-911-world-2002/',
    locator: 'On the war',
    claim: 'Bush said the fight would go beyond Afghanistan.',
    limits: 'It was a wartime speech.',
  }),
  quote('GZ06', 4, {
    text: 'threats are defined more by the fault lines within societies than by the territorial boundaries between them',
    source: 'The 9/11 Commission Report',
    who: 'National Commission on Terrorist Attacks',
    institution: 'The American Yawp Reader',
    date: '2004',
    url: 'https://www.americanyawp.com/reader/30-the-recent-past/the-911-commission-report-reflecting-on-a-generational-challenge-2004/',
    locator: 'Defining the threat',
    claim: 'The panel said dangers now crossed borders.',
    limits: 'It was written to advise.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GZ05: q('GZ05', 1, sources[0]),
  GZ06: q('GZ06', 2, sources[1]),
  'gz4-1': c(
    'gz4-1',
    3,
    'OpenStax. U.S. History, 32.1: The War on Terror.',
    'The War on Terror',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'On September 11, 2001, al-Qaeda teams seized four airliners. The USA Patriot Act allowed wider monitoring without a warrant. Congress created the Department of Homeland Security. American forces attacked the Taliban in Afghanistan, and the administration invaded Iraq in 2003, citing weapons of mass destruction.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/32-1-the-war-on-terror',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz4-2': c(
    'gz4-2',
    4,
    'George W. Bush, State of the Union address, January 29, 2002.',
    'Bush',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Bush described a wide war on terror.',
    'A president’s own case.',
    'https://www.americanyawp.com/reader/30-the-recent-past/george-w-bush-on-the-post-911-world-2002/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gz4-3': c(
    'gz4-3',
    5,
    'The 9/11 Commission Report, 2004.',
    'Commission',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The commission described a new kind of threat.',
    'A government report.',
    'https://www.americanyawp.com/reader/30-the-recent-past/the-911-commission-report-reflecting-on-a-generational-challenge-2004/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
