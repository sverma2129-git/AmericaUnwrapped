import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Civil War Chapters 1 and 2.

const STATE = 'https://history.state.gov/milestones/1830-1860/texas-annexation';
const TREATY = 'https://www.archives.gov/milestone-documents/treaty-of-guadalupe-hidalgo';
const FUGITIVE = 'https://avalon.law.yale.edu/19th_century/fugitive.asp';
const COMPROMISE = 'https://www.archives.gov/milestone-documents/compromise-of-1850';
const KANSAS = 'https://www.archives.gov/milestone-documents/kansas-nebraska-act';
const SCOTT = 'https://www.archives.gov/milestone-documents/dred-scott-v-sandford';
const SUMNER = 'https://www.senate.gov/artandhistory/history/minute/The_Caning_of_Senator_Charles_Sumner.htm';
const NARA = 'National Archives, Milestone Documents';
const OH = 'Office of the Historian, U.S. Department of State';

export const sources: SourceRegistryEntry[] = [
  quote('CW01', 1, {
    text: 'Mexico has passed the boundary of the United States, has invaded our territory and shed American blood upon the American soil.',
    source: 'Special Message to Congress on Mexican Relations',
    who: 'President James K. Polk',
    institution: 'The American Presidency Project, University of California, Santa Barbara',
    date: 'May 11, 1846',
    url: 'https://www.presidency.ucsb.edu/documents/special-message-congress-mexican-relations',
    locator: 'War message',
    claim: 'How Polk asked Congress to treat the fighting as a war Mexico had started.',
    limits: 'Mexico also claimed the land where the fighting took place.',
  }),
  quote('CW02', 1, {
    text: 'Polk used news of skirmishes inside disputed territory between Mexican troops and Taylor’s army to gain Congressional support for a declaration of war against Mexico.',
    source: 'The Annexation of Texas, the Mexican-American War, and the Treaty of Guadalupe-Hidalgo, 1845–1848',
    who: OH,
    institution: 'U.S. Department of State, Milestones series',
    date: 'Page read December 8, 2026',
    url: STATE,
    locator: 'Paragraph on the road to war',
    type: 'REFERENCE_SOURCE',
    claim: 'The fighting took place on land both countries claimed.',
    limits: 'The State Department has retired this series and no longer updates it.',
  }),
  quote('CW03', 1, {
    text: 'neither slavery nor involuntary servitude shall ever exist',
    source: 'The Wilmot Proviso, as quoted by the Office of the Historian',
    who: 'Representative David Wilmot',
    institution: 'U.S. Department of State, Milestones series',
    date: 'August 8, 1846',
    url: STATE,
    locator: 'Paragraph on the Wilmot Proviso',
    claim: 'Wilmot tried to keep slavery out of any land won from Mexico.',
    limits: 'A short part of the proviso, read in a modern summary. It never became law.',
  }),
  quote('CW04', 1, {
    text: 'Mexico ceded 55 percent of its territory',
    source: 'Treaty of Guadalupe Hidalgo (1848)',
    who: 'National Archives',
    institution: NARA,
    date: 'Page read December 8, 2026',
    url: TREATY,
    locator: 'Introduction',
    type: 'REFERENCE_SOURCE',
    claim: 'How much land Mexico gave up.',
    limits: 'The Archives’ summary, not the words of the treaty.',
  }),
  quote('CW05', 2, {
    text: 'all good citizens are hereby commanded to aid and assist in the prompt and efficient execution of this law',
    source: 'Fugitive Slave Act of 1850',
    who: 'United States Congress',
    institution: 'The Avalon Project, Yale Law School',
    date: 'September 18, 1850',
    url: FUGITIVE,
    locator: 'Section 5',
    claim: 'The law ordered ordinary people to help capture people who had escaped slavery.',
    limits: 'One part of a long law.',
  }),
  quote('CW06', 2, {
    text: 'In no trial or hearing under this act shall the testimony of such alleged fugitive be admitted in evidence',
    source: 'Fugitive Slave Act of 1850',
    who: 'United States Congress',
    institution: 'The Avalon Project, Yale Law School',
    date: 'September 18, 1850',
    url: FUGITIVE,
    locator: 'Section 6',
    claim: 'The person accused of escaping could not testify.',
    limits: 'One sentence of a long section.',
  }),
  quote('CW07', 2, {
    text: 'What, to the American slave, is your 4th of July?',
    source: 'What to the Slave Is the Fourth of July?',
    who: 'Frederick Douglass',
    institution: 'Teaching American History',
    date: 'July 5, 1852',
    url: 'https://teachingamericanhistory.org/document/what-to-the-slave-is-the-fourth-of-july/',
    locator: 'Speech text',
    claim: 'Douglass asked what a holiday about liberty meant to enslaved people.',
    limits: 'One line from a long speech given in Rochester, New York.',
  }),
  quote('CW08', 2, {
    text: 'perfectly free to form and regulate their domestic institutions in their own way',
    source: 'Kansas-Nebraska Act',
    who: 'United States Congress',
    institution: NARA,
    date: 'May 30, 1854',
    url: KANSAS,
    locator: 'Transcript, section 14',
    claim: 'The law left the question of slavery to settlers.',
    limits: 'Part of a longer sentence, which adds that this was subject to the Constitution.',
  }),
  quote('CW09', 2, {
    text: 'they had no rights which the white man was bound to respect',
    source: 'Dred Scott v. Sandford, opinion of the Court',
    who: 'Chief Justice Roger B. Taney',
    institution: NARA,
    date: 'March 6, 1857',
    url: SCOTT,
    locator: 'Transcript of the opinion',
    claim: 'Taney’s account of how Black people had been regarded, which he used to deny them citizenship.',
    limits: 'Taney was describing what he said was the view when the Constitution was written. Historians have challenged that account.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CW01: q('CW01', 1, sources[0]),
  CW02: q('CW02', 2, sources[1]),
  CW03: q('CW03', 3, sources[2]),
  CW04: q('CW04', 4, sources[3]),
  'cw1-1': c('cw1-1', 5, 'Office of the Historian, U.S. Department of State. The Annexation of Texas, the Mexican-American War, and the Treaty of Guadalupe-Hidalgo, 1845–1848.', 'The Annexation of Texas, the Mexican-American War, and the Treaty of Guadalupe-Hidalgo', OH, 'U.S. Department of State, Milestones series', 'Congress passed a joint resolution to annex Texas on March 1, 1845, and Texas became a state on December 29. Texans claimed the border was the Rio Grande; Mexico said it was the Nueces River. In July 1845 Polk ordered Zachary Taylor into the land between them. The United States declared war on May 13, 1846. U.S. forces took Mexico City in September 1847.', 'The State Department has retired this series and no longer updates it.', STATE),
  'cw1-2': c('cw1-2', 6, 'National Archives. Treaty of Guadalupe Hidalgo (1848).', 'Treaty of Guadalupe Hidalgo', 'National Archives', NARA, 'The treaty was signed on February 2, 1848. The United States gained more than 525,000 square miles, including California, and paid Mexico $15 million. Mexico gave up its claims to Texas.', 'An archive summary.', TREATY),
  CW05: q('CW05', 1, sources[4]),
  CW06: q('CW06', 2, sources[5]),
  CW07: q('CW07', 3, sources[6]),
  CW08: q('CW08', 4, sources[7]),
  CW09: q('CW09', 5, sources[8]),
  'cw2-1': c('cw2-1', 6, 'National Archives. Compromise of 1850.', 'Compromise of 1850', 'National Archives', NARA, 'California asked to join as a free state in 1849. The Compromise of 1850, a series of bills first shaped by Henry Clay and passed through Stephen Douglas, ended the slave trade in the District of Columbia, left slavery in some new lands to popular sovereignty and made the fugitive slave law much stricter. Anyone helping a person escape could be fined and jailed.', 'An archive summary.', COMPROMISE),
  'cw2-2': c('cw2-2', 7, 'National Archives. Kansas-Nebraska Act (1854).', 'Kansas-Nebraska Act', 'National Archives', NARA, 'The act repealed the Missouri Compromise line and let settlers decide on slavery. Fighting in Kansas became known as Bleeding Kansas, and opponents of the act helped found the Republican Party.', 'An archive summary.', KANSAS),
  'cw2-3': c('cw2-3', 8, 'U.S. Senate. The Caning of Senator Charles Sumner.', 'The Caning of Senator Charles Sumner', 'U.S. Senate Historical Office', 'senate.gov', 'On May 22, 1856, Representative Preston Brooks of South Carolina beat Senator Charles Sumner of Massachusetts unconscious in the Senate chamber, after Sumner’s speech on Kansas and slavery.', 'A short official history.', SUMNER),
  'cw2-4': c('cw2-4', 9, 'National Archives. Dred Scott v. Sandford (1857).', 'Dred Scott v. Sandford', 'National Archives', NARA, 'Dred and Harriet Scott sued for freedom in 1846 because they had lived where slavery was banned. In 1857 the Supreme Court ruled that enslaved people were not citizens and that Congress could not ban slavery in a federal territory.', 'An archive summary.', SCOTT),
};
