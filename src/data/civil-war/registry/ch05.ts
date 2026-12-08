import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Civil War Chapters 5 and 6.

const NARA = 'National Archives, Milestone Documents';
const ABT = 'American Battlefield Trust';
const EMANC = 'https://www.archives.gov/milestone-documents/emancipation-proclamation';
const SOLDIERS = 'https://www.archives.gov/education/lessons/blacks-civil-war';
const LOC1 = 'https://www.loc.gov/exhibits/civil-war-in-america/april-1861-april-1862.html';
const DOUGLASS = 'https://teachingamericanhistory.org/document/men-of-color-to-arms/';
const GETTYSBURG = 'https://avalon.law.yale.edu/19th_century/gettyb.asp';
const GBATTLE = 'https://www.battlefields.org/learn/civil-war/battles/gettysburg';
const VICKSBURG = 'https://www.battlefields.org/learn/civil-war/battles/vicksburg';
const DRAFT = 'https://www.archives.gov/publications/prologue/1994/winter/civil-war-draft-records.html';
const RIOTS = 'https://www.history.com/topics/american-civil-war/draft-riots';
const BARTON = 'https://www.battlefields.org/learn/biographies/clara-barton';

export const sources: SourceRegistryEntry[] = [
  quote('CW21', 5, {
    text: 'Butler effectively wiped the Fugitive Slave Act off the legal slate in the Confederacy',
    source: 'The Civil War in America: Fortress Monroe',
    who: 'Library of Congress',
    institution: 'Library of Congress, online exhibition',
    date: 'Page read December 8, 2026',
    url: LOC1,
    locator: 'Fortress Monroe',
    type: 'REFERENCE_SOURCE',
    claim: 'General Butler’s choice to keep escaped people behind Union lines changed what escape could mean.',
    limits: 'An exhibition caption’s judgment.',
  }),
  quote('CW22', 5, {
    text: 'are, and henceforward shall be free.',
    source: 'Emancipation Proclamation, as quoted by the National Archives',
    who: 'President Abraham Lincoln',
    institution: NARA,
    date: 'January 1, 1863',
    url: EMANC,
    locator: 'Introduction',
    claim: 'The promise of freedom to people enslaved in the rebelling areas.',
    limits: 'It applied only to areas in rebellion.',
  }),
  quote('CW23', 5, {
    text: 'Although the Emancipation Proclamation did not end slavery in the nation, it did fundamentally transform the character of the war.',
    source: 'Emancipation Proclamation (1863)',
    who: 'National Archives',
    institution: NARA,
    date: 'Page read December 8, 2026',
    url: EMANC,
    locator: 'Introduction',
    type: 'REFERENCE_SOURCE',
    claim: 'What the proclamation did and did not do.',
    limits: 'The Archives’ summary.',
  }),
  quote('CW24', 5, {
    text: 'I urge you to fly to arms, and smite with death the power that would bury the government and your liberty in the same hopeless grave.',
    source: 'Men of Color, To Arms!',
    who: 'Frederick Douglass',
    institution: 'Teaching American History',
    date: 'March 21, 1863',
    url: DOUGLASS,
    locator: 'Broadside text',
    claim: 'Douglass urged Black men to join the army.',
    limits: 'A recruiting appeal.',
  }),
  quote('CW25', 5, {
    text: 'The iron gate of our prison stands half open.',
    source: 'Men of Color, To Arms!',
    who: 'Frederick Douglass',
    institution: 'Teaching American History',
    date: 'March 21, 1863',
    url: DOUGLASS,
    locator: 'Broadside text',
    claim: 'Douglass saw the war as a chance to end slavery.',
    limits: 'A recruiting appeal.',
  }),
  quote('CW26', 6, {
    text: 'With more than 50,000 estimated casualties, the three-day engagement was the bloodiest single battle of the conflict.',
    source: 'Gettysburg',
    who: ABT,
    institution: 'battlefields.org',
    date: 'Page read December 8, 2026',
    url: GBATTLE,
    locator: 'Introduction',
    type: 'REFERENCE_SOURCE',
    claim: 'The scale of the Battle of Gettysburg.',
    limits: 'Casualty figures are estimates.',
  }),
  quote('CW27', 6, {
    text: 'The Confederate surrender there ensured Union control of the Mississippi River and cleaved the South in two.',
    source: 'Vicksburg',
    who: ABT,
    institution: 'battlefields.org',
    date: 'Page read December 8, 2026',
    url: VICKSBURG,
    locator: 'Introduction',
    type: 'REFERENCE_SOURCE',
    claim: 'Why Vicksburg mattered.',
    limits: 'A battle summary.',
  }),
  quote('CW28', 6, {
    text: 'a new nation, conceived in liberty and dedicated to the proposition that all men are created equal',
    source: 'Gettysburg Address',
    who: 'President Abraham Lincoln',
    institution: 'The Avalon Project, Yale Law School',
    date: 'November 19, 1863',
    url: GETTYSBURG,
    locator: 'First sentence',
    claim: 'Lincoln tied the war to the Declaration of Independence.',
    limits: 'Several handwritten versions of the address differ slightly.',
  }),
  quote('CW29', 6, {
    text: 'government of the people, by the people, for the people shall not perish from the earth.',
    source: 'Gettysburg Address',
    who: 'President Abraham Lincoln',
    institution: 'The Avalon Project, Yale Law School',
    date: 'November 19, 1863',
    url: GETTYSBURG,
    locator: 'Last sentence',
    claim: 'Lincoln said the war would decide whether government by the people survived.',
    limits: 'Several handwritten versions of the address differ slightly.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  CW21: q('CW21', 1, sources[0]),
  CW22: q('CW22', 2, sources[1]),
  CW23: q('CW23', 3, sources[2]),
  CW24: q('CW24', 4, sources[3]),
  CW25: q('CW25', 5, sources[4]),
  'cw5-1': c('cw5-1', 6, 'Library of Congress. The Civil War in America: Fortress Monroe.', 'Fortress Monroe', 'Library of Congress', 'Library of Congress, online exhibition', 'In 1861 three enslaved men, Frank Baker, Shepard Mallory and James Townsend, escaped to Fortress Monroe. General Benjamin Butler kept them there as contraband of war.', 'An exhibition caption.', LOC1),
  'cw5-2': c('cw5-2', 7, 'National Archives. Emancipation Proclamation (1863).', 'Emancipation Proclamation', 'National Archives', NARA, 'The proclamation applied only to states that had seceded, left slavery in the loyal border states, exempted some areas already under Union control, depended on Union victory and accepted Black men into the army and navy.', 'An archive summary.', EMANC),
  'cw5-3': c('cw5-3', 8, 'National Archives. Black Soldiers in the U.S. Military During the Civil War.', 'Black Soldiers in the U.S. Military During the Civil War', 'National Archives', 'National Archives, Educator Resources', 'About 179,000 Black men served in the army, about 10 percent of it, and another 19,000 in the navy. Nearly 40,000 Black soldiers died, 30,000 of them from infection or disease. They were first paid $10 a month, less $3 for clothing, while white soldiers got $13. Congress granted equal pay in June 1864. The 54th Massachusetts attacked Fort Wagner in July 1863.', 'An archive teaching article.', SOLDIERS),
  CW26: q('CW26', 1, sources[5]),
  CW27: q('CW27', 2, sources[6]),
  CW28: q('CW28', 3, sources[7]),
  CW29: q('CW29', 4, sources[8]),
  'cw6-1': c('cw6-1', 5, 'American Battlefield Trust. Gettysburg; Vicksburg.', 'Gettysburg and Vicksburg', ABT, 'battlefields.org', 'The Battle of Gettysburg was fought July 1 to 3, 1863, and ended Lee’s invasion of the North; Pickett’s Charge failed on the third day. Vicksburg surrendered to Ulysses S. Grant on July 4 after a 47-day siege.', 'Battle summaries.', VICKSBURG),
  'cw6-2': c('cw6-2', 6, 'National Archives. Civil War Draft Records: Exemptions and Enrollments. Prologue, Winter 1994.', 'Civil War Draft Records', 'National Archives', 'Prologue magazine', 'The Enrollment Act of 1863 let a man who was drafted pay $300 for a substitute to serve instead.', 'A magazine article about records.', DRAFT),
  'cw6-3': c('cw6-3', 7, 'History.com. New York Draft Riots.', 'New York Draft Riots', 'A&E Television Networks', 'history.com', 'In July 1863, anger at the draft set off five days of rioting in New York City. Mobs attacked Black New Yorkers and burned the Colored Orphan Asylum. Federal troops arrived to end it.', 'A popular history site.', RIOTS),
  'cw6-4': c('cw6-4', 8, 'American Battlefield Trust. Clara Barton.', 'Clara Barton', ABT, 'battlefields.org', 'Clara Barton brought supplies to soldiers in the field, including at Antietam, where she organized help for the wounded. The American Red Cross was founded in 1880, and she was its first president.', 'A short biography.', BARTON),
};
