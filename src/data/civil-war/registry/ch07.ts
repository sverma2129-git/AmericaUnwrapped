import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Civil War Chapter 7.

const AVALON = 'The Avalon Project, Yale Law School';
const SECOND = 'https://avalon.law.yale.edu/19th_century/lincoln2.asp';
const LOC = 'https://www.loc.gov/exhibits/civil-war-in-america/november-1863-april-1865.html';
const APPO = 'https://www.battlefields.org/learn/civil-war/battles/appomattox-court-house';
const THIRTEENTH = 'https://www.archives.gov/milestone-documents/13th-amendment';
const DEAD = 'https://www.battlefields.org/learn/articles/civil-war-casualties';

export const sources: SourceRegistryEntry[] = [
  quote('CW30', 7, {
    text: 'War is cruelty, and you cannot refine it',
    source: 'Letter to James M. Calhoun, E. E. Rawson and S. C. Wells',
    who: 'Major General William T. Sherman',
    institution: 'Civil War Era NC, North Carolina State University',
    date: 'September 12, 1864',
    url: 'https://cwnc.omeka.chass.ncsu.edu/items/show/23',
    locator: 'Letter text',
    claim: 'Sherman’s answer to Atlanta’s leaders, who asked him not to force people out of the city.',
    limits: 'The sentence goes on to blame those who started the war.',
  }),
  quote('CW31', 7, {
    text: 'All knew that this interest was somehow the cause of the war.',
    source: 'Second Inaugural Address',
    who: 'President Abraham Lincoln',
    institution: AVALON,
    date: 'March 4, 1865',
    url: SECOND,
    locator: 'Second part of the address',
    claim: 'Lincoln named slavery as the cause of the war.',
    limits: '“This interest” refers to slavery, named in the sentences just before.',
  }),
  quote('CW32', 7, {
    text: 'With malice toward none, with charity for all',
    source: 'Second Inaugural Address',
    who: 'President Abraham Lincoln',
    institution: AVALON,
    date: 'March 4, 1865',
    url: SECOND,
    locator: 'Last paragraph',
    claim: 'The spirit in which Lincoln hoped to make peace.',
    limits: 'The opening of a longer sentence.',
  }),
  quote('CW33', 7, {
    text: 'each officer and man will be allowed to return to their homes, not to be disturbed by United States authority so long as they observe their paroles and the laws in force where they may reside.',
    source: 'Terms of surrender, printed in Personal Memoirs of U. S. Grant',
    who: 'Lieutenant General Ulysses S. Grant',
    institution: 'Project Gutenberg',
    date: 'April 9, 1865',
    url: 'https://www.gutenberg.org/files/4367/4367-h/4367-h.htm',
    locator: 'Chapter on the surrender at Appomattox',
    claim: 'Grant let Lee’s soldiers go home.',
    limits: 'Read in Grant’s memoirs, written twenty years later, which print the terms.',
  }),
  quote('CW34', 7, {
    text: 'Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.',
    source: 'Thirteenth Amendment to the Constitution',
    who: 'United States Congress and the states',
    institution: 'National Archives, Milestone Documents',
    date: 'Ratified December 6, 1865',
    url: THIRTEENTH,
    locator: 'Section 1',
    claim: 'The amendment that ended slavery throughout the country.',
    limits: 'It allowed forced labor as punishment for a crime, an exception that mattered later.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CW30: q('CW30', 1, sources[0]),
  CW31: q('CW31', 2, sources[1]),
  CW32: q('CW32', 3, sources[2]),
  CW33: q('CW33', 4, sources[3]),
  CW34: q('CW34', 5, sources[4]),
  'cw7-1': c('cw7-1', 6, 'Library of Congress. The Civil War in America: November 1863–April 1865.', 'The Civil War in America: November 1863–April 1865', 'Library of Congress', 'Library of Congress, online exhibition', 'Sherman captured Atlanta on September 2, 1864, then marched to the sea. Lincoln was reelected in 1864 with 54 percent of the popular vote. On April 14, 1865, John Wilkes Booth assassinated him at Ford’s Theatre.', 'An online exhibition.', LOC),
  'cw7-2': c('cw7-2', 7, 'American Battlefield Trust. Appomattox Court House.', 'Appomattox Court House', 'American Battlefield Trust', 'battlefields.org', 'Lee surrendered to Grant on April 9, 1865. About 28,000 Confederates were paroled and allowed to go home. Other Confederate commanders surrendered later.', 'A battle summary.', APPO),
  'cw7-3': c('cw7-3', 8, 'American Battlefield Trust. Civil War Casualties.', 'Civil War Casualties', 'American Battlefield Trust', 'battlefields.org', 'An estimated 620,000 men died, roughly 2 percent of the population. Hundreds of thousands died of disease.', 'An estimate. Some historians argue the true total was higher.', DEAD),
  'cw7-4': c('cw7-4', 9, 'National Archives. 13th Amendment to the U.S. Constitution.', '13th Amendment', 'National Archives', 'National Archives, Milestone Documents', 'Congress passed the amendment on January 31, 1865, and it was ratified on December 6, 1865.', 'An archive summary.', THIRTEENTH),
};
