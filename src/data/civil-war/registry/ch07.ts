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
  'cw7-1': c('cw7-1', 6, 'Library of Congress. The Civil War in America: November 1863–April 1865.', 'The Civil War in America: November 1863–April 1865', 'Library of Congress', 'Library of Congress, online exhibition', 'Sherman captured Atlanta on September 2, 1864, then marched to the sea. Lincoln was reelected in 1864. On April 14, 1865, John Wilkes Booth assassinated him at Ford’s Theatre.', 'An online exhibition.', LOC),
  'cw7-2': c('cw7-2', 7, 'American Battlefield Trust. Appomattox Court House.', 'Appomattox Court House', 'American Battlefield Trust', 'battlefields.org', 'Lee surrendered to Grant on April 9, 1865. About 28,000 Confederates were paroled and allowed to go home. Other Confederate commanders surrendered later.', 'A battle summary.', APPO),
  'cw7-3': c('cw7-3', 8, 'American Battlefield Trust. Civil War Casualties.', 'Civil War Casualties', 'American Battlefield Trust', 'battlefields.org', 'An estimated 620,000 men died, roughly 2 percent of the population. Hundreds of thousands died of disease.', 'An estimate. Some historians argue the true total was higher.', DEAD),
  'cw7-5': c('cw7-5', 10, 'NPR. Professor: Civil War Death Toll May Be Really Off.', 'Professor: Civil War Death Toll May Be Really Off', 'NPR', 'All Things Considered, May 29, 2012', 'The accepted count of Civil War dead was about 620,000. Historian J. David Hacker’s census study put the toll between 650,000 and 850,000, with about 750,000 as his best estimate.', 'A radio interview about a published study.', 'https://www.npr.org/2012/05/29/153937334/professor-civil-war-death-toll-may-be-really-off', 'SCHOLARLY_SECONDARY_SOURCE'),
  'cw7-6': c('cw7-6', 11, 'The American Presidency Project. Election of 1864.', 'Election of 1864', 'University of California, Santa Barbara', 'presidency.ucsb.edu', 'Lincoln won 2,220,846 popular votes, 55.1 percent, and 212 electoral votes. McClellan won 44.9 percent.', 'An election results table.', 'https://www.presidency.ucsb.edu/statistics/elections/1864'),
  'cw7-7': c('cw7-7', 12, 'The American Yawp. The Civil War.', 'The Civil War', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1864 strategy shifted to hard war, aimed at demoralizing southern civilians and destroying the southern economy. Lincoln made Grant general in chief in early 1864. Grant’s Overland Campaign, including the Wilderness, Cold Harbor and the siege of Petersburg, kept attacking Lee’s shrinking army; by June 1864 Grant had surrounded Petersburg, cutting supplies to Richmond. Disease caused over half of all Civil War deaths; doctors did not understand germs, and amputation was the usual treatment for wounded limbs. Lincoln ran in 1864 with Andrew Johnson of Tennessee as his vice presidential candidate. In 1864 the Democrats ran George McClellan on a platform of negotiating an immediate end to the war. Lincoln downplayed his own chances, but Sherman’s capture of Atlanta and strong support from soldiers helped him win 212 electoral votes to 21. Sherman reached Savannah by Christmas 1864, then moved through South Carolina, where Columbia burned and Charleston was captured. Lee surrendered to Grant at Appomattox Court House on April 9, 1865. Republicans drafted the Thirteenth Amendment during the war. After the war, most Black southerners still worked on plantations as tenants or sharecroppers.', 'A college textbook summary.', 'https://www.americanyawp.com/text/14-the-civil-war/', 'SCHOLARLY_SECONDARY_SOURCE'),
  'cw7-4': c('cw7-4', 9, 'National Archives. 13th Amendment to the U.S. Constitution.', '13th Amendment', 'National Archives', 'National Archives, Milestone Documents', 'Congress passed the amendment on January 31, 1865, and it was ratified on December 6, 1865.', 'An archive summary.', THIRTEENTH),
  'cw7-8': c('cw7-8', 13, 'OpenStax. U.S. History, 15.2: Early Mobilization and War.', 'Early Mobilization and War', 'OpenStax, Rice University', 'U.S. History, open textbook', 'The South had fewer than nine million people, nearly four million of them enslaved, against over twenty million in the North. The South lacked substantial industry and an extensive railroad network. The blockade cut off cotton exports to England and made it hard to import manufactured goods, and the Confederate government printed paper money, which led to runaway inflation. The North’s larger population, added to by immigration from Europe, gave it more manpower, and its industry, railroads and farms let it supply its armies. But the North had to invade and conquer the South.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/15-2-early-mobilization-and-war', 'SCHOLARLY_SECONDARY_SOURCE'),
  'cw7-9': c('cw7-9', 14, 'OpenStax. U.S. History, 15.4: The Union Triumphant.', 'The Union Triumphant', 'OpenStax, Rice University', 'U.S. History, open textbook', 'By 1864 the Confederacy faced a shortage of manpower, and its lack of industry, rampant inflation and food shortages lowered morale. Its commitment to slavery worked against British support, since Britain had abolished slavery in 1833, and the 1863 Emancipation Proclamation ended British doubts about the Union cause. Grant knew Union soldiers could be replaced and Confederate soldiers could not. Republicans called Northern Democrats who opposed Lincoln and the war Copperheads, a name many antiwar Democrats accepted. It seemed to most in the North that the Democrat George McClellan would win. Atlanta fell on September 2, 1864, and Union victories turned the election; Lincoln won all but three states.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/15-4-the-union-triumphant', 'SCHOLARLY_SECONDARY_SOURCE'),
};
