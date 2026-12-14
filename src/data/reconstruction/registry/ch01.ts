import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reconstruction Chapters 1 and 2.

const NARA = 'National Archives';
const JUNETEENTH = 'https://www.archives.gov/news/articles/juneteenth-original-document';
const THIRTEENTH = 'https://www.archives.gov/milestone-documents/13th-amendment';
const BUREAU = 'https://www.archives.gov/research/african-americans/freedmens-bureau';
const SFO15 = 'https://www.freedmen.umd.edu/sfo15.htm';
const ANDERSON = 'https://en.wikisource.org/wiki/Letter_from_a_Freedman_to_His_Old_Master';
const LOC = 'https://www.loc.gov/exhibits/african-american-odyssey/reconstruction.html';
const CODE = 'https://teachingamericanhistory.org/document/black-codes-of-mississippi/';
const DOUGLASS = 'https://teachingamericanhistory.org/document/what-the-black-man-wants/';
const JOHNSON = 'https://millercenter.org/president/johnson/domestic-affairs';
const RIGHTS66 = 'https://history.house.gov/Historical-Highlights/1851-1900/The-Civil-Rights-Bill-of-1866/';

export const sources: SourceRegistryEntry[] = [
  quote('RC01', 1, {
    text: 'all slaves are free. This involves an absolute equality of personal rights and rights of property between former masters and slaves',
    source: 'General Order No. 3',
    who: 'Major General Gordon Granger',
    institution: 'National Archives News',
    date: 'June 19, 1865',
    url: JUNETEENTH,
    locator: 'Order text',
    claim: 'The order that told people in Texas they were free.',
    limits: 'The same order told freed people to stay put and work for wages.',
  }),
  quote('RC02', 1, {
    text: 'we have concluded to test your sincerity by asking you to send us our wages for the time we served you.',
    source: 'Letter from a Freedman to His Old Master',
    who: 'Jourdon Anderson',
    institution: 'Wikisource',
    date: 'August 7, 1865',
    url: ANDERSON,
    locator: 'Body of the letter',
    claim: 'A freed man asked his former owner for back pay.',
    limits: 'Anderson dictated the letter, and it was printed by newspapers.',
  }),
  quote('RC03', 1, {
    text: 'the great desire of my life now is to give my children an education',
    source: 'Letter from a Freedman to His Old Master',
    who: 'Jourdon Anderson',
    institution: 'Wikisource',
    date: 'August 7, 1865',
    url: ANDERSON,
    locator: 'Near the end of the letter',
    claim: 'Education was a central hope of freed families.',
    limits: 'One family’s voice.',
  }),
  quote('RC04', 1, {
    text: 'each family shall have a plot of not more than (40) forty acres of tillable ground',
    source: 'Special Field Order No. 15',
    who: 'General William T. Sherman',
    institution: 'Freedmen and Southern Society Project',
    date: 'January 16, 1865',
    url: SFO15,
    locator: 'Section III',
    claim: 'Sherman’s order set aside land for freed families.',
    limits: 'It covered only a strip of coast and was later reversed.',
  }),
  quote('RC05', 2, {
    text: 'if the laborer shall quit the service of the employer before expiration of his term of service without good cause, he shall forfeit his wages for that year',
    source: 'Black Codes of Mississippi',
    who: 'Mississippi Legislature',
    institution: 'Teaching American History',
    date: 'November 1865',
    url: CODE,
    locator: 'Section 6',
    claim: 'A Black worker who left a job could lose a year’s pay.',
    limits: 'Excerpted text of the law.',
  }),
  quote('RC06', 2, {
    text: 'every civil officer shall, and every person may, arrest and carry back to his or her legal employer any freedman',
    source: 'Black Codes of Mississippi',
    who: 'Mississippi Legislature',
    institution: 'Teaching American History',
    date: 'November 1865',
    url: CODE,
    locator: 'Section 7',
    claim: 'Anyone could force a Black worker back to an employer.',
    limits: 'Excerpted text of the law.',
  }),
  quote('RC07', 2, {
    text: 'If you see him going to the ballot box, let him alone, don’t disturb him!',
    source: 'What the Black Man Wants',
    who: 'Frederick Douglass',
    institution: 'Teaching American History',
    date: 'January 26, 1865',
    url: DOUGLASS,
    locator: 'Middle of the speech',
    claim: 'Douglass demanded that Black men be free to vote.',
    limits: 'A speech to an antislavery society.',
  }),
  quote('RC08', 2, {
    text: 'another step, or rather a stride, toward centralization and the concentration of all legislative power in the national Government',
    source: 'Veto of the Civil Rights Bill, as quoted by the House Historian',
    who: 'President Andrew Johnson',
    institution: 'U.S. House of Representatives, History, Art and Archives',
    date: 'March 1866',
    url: RIGHTS66,
    locator: 'The Civil Rights Bill of 1866',
    claim: 'Johnson said the bill gave the national government too much power.',
    limits: 'A short excerpt from a long veto message.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RC01: q('RC01', 1, sources[0]),
  RC02: q('RC02', 2, sources[1]),
  RC03: q('RC03', 3, sources[2]),
  RC04: q('RC04', 4, sources[3]),
  'rc1-1': c('rc1-1', 5, 'National Archives. National Archives Safeguards Original Juneteenth General Order.', 'The Juneteenth General Order', NARA, 'National Archives News', 'On June 19, 1865, General Gordon Granger issued General Order No. 3 in Texas, saying that enslaved people were free. The day is known as Juneteenth.', 'A news article about the record.', JUNETEENTH),
  'rc1-2': c('rc1-2', 6, 'National Archives. The Freedmen’s Bureau.', 'The Freedmen’s Bureau', NARA, 'National Archives, research guide', 'Congress set up the Freedmen’s Bureau on March 3, 1865. It issued rations, ran hospitals, supervised labor contracts, helped set up schools, helped make marriages legal and helped people reunite with family.', 'A guide to the records.', BUREAU),
  'rc1-3': c('rc1-3', 7, 'National Archives. 13th Amendment to the U.S. Constitution.', '13th Amendment', NARA, 'National Archives, Milestone Documents', 'The 13th Amendment was ratified on December 6, 1865, and ended slavery in the United States. It allowed forced labor as punishment for a crime.', 'An archive summary and transcript.', THIRTEENTH),
  'rc1-4': c('rc1-4', 8, 'Library of Congress. Reconstruction and Its Aftermath.', 'Reconstruction and Its Aftermath', 'Library of Congress', 'The African American Odyssey, online exhibition', 'Teachers, missionary groups and churches opened schools, and freed people of every age came to learn to read.', 'An exhibition essay.', LOC),
  'rc1-5': c('rc1-5', 9, 'The American Yawp. Reconstruction.', 'Reconstruction', 'The American Yawp', 'Stanford University Press, open textbook', 'After the war much of the South lay in ruins. Freed people left plantations to search for family members sold away, placing newspaper ads that ran until about 1900, and many held formal weddings. A one-room school could hold more than fifty students aged three to eighty; Booker T. Washington called it a whole race trying to go to school. Churches often served as schoolhouses, and independent Black churches spread rapidly, with Baptists growing fastest; many political leaders were ministers. Sherman’s Field Order No. 15 set aside land in Georgia and South Carolina, but Sherman lacked authority to give it away. The Freedmen’s Bureau was meant to redistribute abandoned and confiscated land, but in 1866 land was returned to former Confederates, and Bureau agents told freed people to work for wages for their former enslavers. The Bureau sometimes pushed freed people into contracts with former enslavers but also set up courts where they could complain about abuse or unpaid wages. Land reform bills from Thaddeus Stevens and Charles Sumner failed in Congress. Many freed people took new names such as Freeman or Lincoln.', 'A college textbook summary.', 'https://www.americanyawp.com/text/15-reconstruction/', 'SCHOLARLY_SECONDARY_SOURCE'),
  RC05: q('RC05', 1, sources[4]),
  RC06: q('RC06', 2, sources[5]),
  RC07: q('RC07', 3, sources[6]),
  RC08: q('RC08', 4, sources[7]),
  'rc2-1': c('rc2-1', 5, 'Miller Center. Andrew Johnson: Domestic Affairs.', 'Andrew Johnson: Domestic Affairs', 'Miller Center, University of Virginia', 'millercenter.org', 'Johnson offered pardons to most Southerners who swore a loyalty oath. Top leaders and rich rebels had to apply to him, and he gave out thousands of pardons, which let many planters and Confederate leaders return to power in their states.', 'A scholarly summary.', JOHNSON),
  'rc2-2': c('rc2-2', 6, 'Teaching American History. Black Codes of Mississippi.', 'Black Codes of Mississippi', 'Mississippi Legislature', 'Teaching American History', 'Mississippi’s 1865 laws required Black residents to show proof of a home or a job, barred them from renting farmland and banned marriage between Black and white people.', 'Excerpted text of the laws.', CODE, 'PRIMARY_SOURCE'),
  'rc2-3': c('rc2-3', 7, 'U.S. House of Representatives. The Civil Rights Bill of 1866.', 'The Civil Rights Bill of 1866', 'Office of the Historian', 'history.house.gov', 'The bill declared people born in the United States, except American Indians, to be citizens. Johnson vetoed it, and Congress passed it over his veto in April 1866.', 'A short history note.', RIGHTS66),
  'rc2-4': c('rc2-4', 8, 'Encyclopaedia Britannica. Reconstruction.', 'Reconstruction', 'Encyclopaedia Britannica', 'britannica.com', 'In December 1863 Lincoln announced the Ten Percent Plan: when one-tenth of a state’s prewar voters took an oath of loyalty, they could form a new state government. Lincoln saw it as a way to weaken the Confederacy more than as a blueprint for the postwar South. In 1864 Congress passed, and Lincoln pocket vetoed, the Wade-Davis Bill.', 'A reference entry by the historian Eric Foner.', 'https://www.britannica.com/event/Reconstruction-United-States-history', 'SCHOLARLY_SECONDARY_SOURCE'),
  'rc2-5': c('rc2-5', 9, 'Encyclopaedia Britannica. Wade-Davis Bill.', 'Wade-Davis Bill', 'Encyclopaedia Britannica', 'britannica.com', 'The 1864 Wade-Davis Bill would have let a seceded state hold a convention only after a majority of its white citizens swore loyalty. Its new constitution had to abolish slavery, reject secession and bar Confederate officials from voting or holding office. To vote, a man would have to swear he had never willingly aided the Confederacy. Lincoln’s pocket veto stopped it.', 'A reference entry.', 'https://www.britannica.com/event/Wade-Davis-Bill', 'SCHOLARLY_SECONDARY_SOURCE'),
  'rc2-6': c('rc2-6', 10, 'The American Yawp. Reconstruction.', 'Reconstruction', 'The American Yawp', 'Stanford University Press, open textbook', 'Lincoln began planning reunion in the fall of 1863; governments under his plan formed in Louisiana, Tennessee and Arkansas. Radical Republicans saw his plan as too easy on traitors. Andrew Johnson, a states’-rights strict constructionist and open racist from Tennessee, required southern governments to void secession, reject Confederate debts and ratify the Thirteenth Amendment, and otherwise left them alone. He pardoned rebels except wealthy planters with more than $20,000 in property, who had to apply to him individually. South Carolina and Mississippi passed the first Black Codes. The codes allowed Black southerners to own property, marry and make contracts, but barred them from juries and militias, refused Black testimony against whites, apprenticed orphans to former enslavers and set harsh vagrancy laws. Under Mississippi’s law, a freedman without proof of work could be arrested and fined, and if he could not pay, the sheriff could hire him out; one scholar called this slavery by another name. Congressional Republicans refused to seat the members elected from Johnson’s restored states. The Civil Rights Act of 1866 was the first federal attempt to define all American-born people, except Native peoples, as citizens.', 'A college textbook summary.', 'https://www.americanyawp.com/text/15-reconstruction/', 'SCHOLARLY_SECONDARY_SOURCE'),
};
