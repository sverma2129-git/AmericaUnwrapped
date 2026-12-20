import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reconstruction Chapters 3 and 4.

const NARA = 'National Archives, Milestone Documents';
const HOUSE = 'U.S. House of Representatives, History, Art and Archives';
const FOURTEENTH = 'https://www.archives.gov/milestone-documents/14th-amendment';
const ESSAY = 'https://history.house.gov/Exhibitions-and-Publications/BAIC/Historical-Essays/Fifteenth-Amendment/Reconstruction/';
const SENATE = 'https://www.senate.gov/about/powers-procedures/impeachment/impeachment-johnson.htm';
const KLAN = 'https://www.pbs.org/wgbh/americanexperience/features/grant-kkk/';
const HARPER = 'https://awpc.cattcenter.iastate.edu/2017/03/21/we-are-all-bound-up-together-may-1866/';
const REVELS = 'https://history.house.gov/People/Listing/R/REVELS,-Hiram-Rhodes-(R000166)/';
const SUFFRAGE = 'https://www.archives.gov/education/lessons/woman-suffrage';

export const sources: SourceRegistryEntry[] = [
  quote('RC09', 3, {
    text: 'All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside.',
    source: 'Fourteenth Amendment, Section 1',
    who: 'United States Constitution',
    institution: NARA,
    date: 'Ratified July 9, 1868',
    url: FOURTEENTH,
    locator: 'Section 1',
    claim: 'The amendment made people born in the country citizens.',
    limits: 'Courts later argued over who was covered.',
  }),
  quote('RC10', 3, {
    text: 'nor deny to any person within its jurisdiction the equal protection of the laws.',
    source: 'Fourteenth Amendment, Section 1',
    who: 'United States Constitution',
    institution: NARA,
    date: 'Ratified July 9, 1868',
    url: FOURTEENTH,
    locator: 'Section 1',
    claim: 'States must give every person equal protection.',
    limits: 'Courts long read it narrowly.',
  }),
  quote('RC11', 4, {
    text: 'shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude.',
    source: 'Fifteenth Amendment, as quoted by the House Historian',
    who: 'United States Constitution',
    institution: HOUSE,
    date: 'Ratified 1870',
    url: ESSAY,
    locator: 'Last paragraph of the essay',
    claim: 'The vote could not be denied because of race.',
    limits: 'It did not ban poll taxes or literacy tests, and it left out women.',
  }),
  quote('RC12', 4, {
    text: 'We are all bound up together in one great bundle of humanity',
    source: 'We Are All Bound Up Together',
    who: 'Frances Ellen Watkins Harper',
    institution: 'Archives of Women’s Political Communication, Iowa State University',
    date: 'May 1866',
    url: HARPER,
    locator: 'Middle of the speech',
    claim: 'Harper linked the rights of Black people and women.',
    limits: 'A speech to a women’s rights convention.',
  }),
  quote('RC13', 4, {
    text: 'You white women speak here of rights. I speak of wrongs.',
    source: 'We Are All Bound Up Together',
    who: 'Frances Ellen Watkins Harper',
    institution: 'Archives of Women’s Political Communication, Iowa State University',
    date: 'May 1866',
    url: HARPER,
    locator: 'Middle of the speech',
    claim: 'Harper said Black women faced harms white women did not.',
    limits: 'A speech to a women’s rights convention.',
  }),
  quote('RC25', 3, {
    text: 'until 1896, when the great Klondike Gold Strike convinced even the harshest critics that Alaska was a valuable addition to American territory.',
    source: 'Check for the Purchase of Alaska (1868)',
    who: 'National Archives staff',
    institution: 'National Archives, Milestone Documents',
    date: 'Undated archive summary',
    url: 'https://www.archives.gov/milestone-documents/check-for-the-purchase-of-alaska',
    locator: 'Second paragraph of the summary',
    type: 'REFERENCE_SOURCE',
    claim: 'Critics mocked the Alaska Purchase until the 1896 Klondike gold strike changed their minds.',
    limits: 'An archive summary written long after the events, not a source from the time.',
    note: 'Checked against the page named in the source link on December 17, 2026. Nothing changed.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  'rc3-1': c('rc3-1', 1, 'PBS American Experience. Grant, Reconstruction and the KKK.', 'Grant, Reconstruction and the KKK', 'PBS', 'American Experience', 'In 1866, white mobs attacked Black residents in Memphis, where dozens died and churches and schools burned, and attacked a Black suffrage meeting in New Orleans.', 'A television companion article.', KLAN),
  RC09: q('RC09', 2, sources[0]),
  RC10: q('RC10', 3, sources[1]),
  'rc3-2': c('rc3-2', 4, 'U.S. House of Representatives. Reconstruction and Black Political Activism.', 'Reconstruction and Black Political Activism', 'Office of the Historian', HOUSE, 'The Reconstruction Acts of 1867 split the South into five military districts. To return to Congress, a state had to ratify the 14th Amendment, write a new constitution and let Black men vote. Radical Republicans, led by Thaddeus Stevens in the House and Charles Sumner in the Senate, were a faction of the party with roots in the abolitionist movement who sought to protect the rights of African Americans and believed the federal government could guarantee equal rights. They were a vocal minority within the party but drove the congressional Reconstruction agenda.', 'A historical essay.', ESSAY),
  'rc3-3': c('rc3-3', 5, 'U.S. Senate. Impeachment Trial of President Andrew Johnson, 1868.', 'Impeachment Trial of President Andrew Johnson', 'Senate Historical Office', 'senate.gov', 'The Tenure of Office Act of 1867 required Senate approval for dismissals as well as appointments. Stanton, a Lincoln appointee and ally of the Radical Republicans, strongly opposed Johnson’s Reconstruction policies. Johnson fired Secretary of War Edwin Stanton despite the Tenure of Office Act. The House impeached him on February 24, 1868. In May the Senate voted 35 to 19 to convict, one vote short of two thirds.', 'An institutional history.', SENATE),
  'rc3-4': c('rc3-4', 6, 'Miller Center. Andrew Johnson: Domestic Affairs.', 'Andrew Johnson: Domestic Affairs', 'Miller Center, University of Virginia', 'millercenter.org', 'Johnson offered pardons to most Southerners who swore a loyalty oath. Top leaders and rich rebels had to apply to him, and he gave out thousands of pardons, which let many planters and Confederate leaders return to power in their states.', 'A scholarly summary.', 'https://millercenter.org/president/johnson/domestic-affairs'),
  'rc3-5': c('rc3-5', 7, 'Teaching American History. Black Codes of Mississippi.', 'Black Codes of Mississippi', 'Mississippi Legislature', 'Teaching American History', 'Mississippi’s 1865 laws required Black residents to show proof of a home or a job, barred them from renting farmland and banned marriage between Black and white people.', 'Excerpted text of the laws.', 'https://teachingamericanhistory.org/document/black-codes-of-mississippi/', 'PRIMARY_SOURCE'),
  'rc3-6': c('rc3-6', 8, 'U.S. House of Representatives. The Civil Rights Bill of 1866.', 'The Civil Rights Bill of 1866', 'Office of the Historian', 'history.house.gov', 'The bill declared people born in the United States, except American Indians, to be citizens. Johnson vetoed it, and Congress passed it over his veto in April 1866.', 'A short history note.', 'https://history.house.gov/Historical-Highlights/1851-1900/The-Civil-Rights-Bill-of-1866/'),
  RC25: q('RC25', 10, sources[5]),
  'rc3-8': c('rc3-8', 11, 'National Archives. Check for the Purchase of Alaska (1868).', 'Check for the Purchase of Alaska', 'National Archives', 'National Archives, Milestone Documents', 'In 1866 Russia offered to sell Alaska. Secretary of State William H. Seward negotiated for the United States and Edouard de Stoeckl for Russia. On March 30, 1867, they agreed that the United States would pay $7.2 million. For less than 2 cents an acre, the United States gained nearly 600,000 square miles. Opponents called it Seward’s Folly or Seward’s Icebox until the Klondike gold strike of 1896.', 'An archive summary.', 'https://www.archives.gov/milestone-documents/check-for-the-purchase-of-alaska'),
  'rc3-7': c('rc3-7', 9, 'National Archives. Brown v. Board of Education (1954).', 'Brown v. Board of Education', 'National Archives', 'National Archives, Milestone Documents', 'In 1954 the Supreme Court ruled unanimously that state-sanctioned segregation of public schools denied Black children the equal protection of the laws guaranteed by the 14th Amendment, ending the separate but equal rule of Plessy v. Ferguson.', 'An archive summary with the text of the ruling.', 'https://www.archives.gov/milestone-documents/brown-v-board-of-education'),
  'rc4-1': c('rc4-1', 1, 'U.S. House of Representatives. Reconstruction and Black Political Activism.', 'Reconstruction and Black Political Activism', 'Office of the Historian', HOUSE, 'Black voters built the Republican Party in the South. By 1877, about 2,000 Black men held local, state and federal offices there. In South Carolina, Black lawmakers held a majority in the state house from 1868 to 1876.', 'A historical essay.', ESSAY),
  'rc4-2': c('rc4-2', 2, 'U.S. House of Representatives. REVELS, Hiram Rhodes.', 'Hiram Rhodes Revels', 'Office of the Historian', HOUSE, 'Hiram Revels, a minister from Mississippi, took the oath on February 25, 1870, as the first African American senator.', 'A biography.', REVELS),
  RC11: q('RC11', 3, sources[2]),
  RC12: q('RC12', 4, sources[3]),
  RC13: q('RC13', 5, sources[4]),
  'rc4-3': c('rc4-3', 6, 'National Archives. Woman Suffrage and the 19th Amendment.', 'Woman Suffrage and the 19th Amendment', 'National Archives', 'National Archives, Educator Resources', 'The fight over the 15th Amendment split the movement in 1869. Elizabeth Cady Stanton and Susan B. Anthony opposed it because it left out women. The group founded by Lucy Stone and others supported it.', 'A teaching article.', SUFFRAGE),
  'rc4-4': c('rc4-4', 7, 'National Park Service. Why the Women’s Rights Movement Split Over the 15th Amendment.', 'Why the Women’s Rights Movement Split Over the 15th Amendment', 'National Park Service', 'nps.gov', 'Opponents of the 15th Amendment argued that educated white women deserved the vote more than Black men. Elizabeth Cady Stanton called African Americans ignorant of American law and used a racist slur. At a May 1869 meeting, Frederick Douglass called her racist language offensive.', 'A park history article.', 'https://www.nps.gov/articles/000/why-the-women-s-rights-movement-split-over-the-15th-amendment.htm'),
  'rc4-5': c('rc4-5', 8, 'The American Yawp. Reconstruction.', 'Reconstruction', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1860 only five northern states let Black men vote on equal terms. After 1867 Black men voted in large numbers and served as delegates to the 1868 state constitutional conventions, which set up public school systems; by the end of Reconstruction every southern state had one. Republican governments opened asylums, hospitals, orphanages and prisons to both races, often segregated. Hiram Revels and Blanche K. Bruce served as senators from Mississippi, fourteen Black men served in the House, more than 1,000 held state offices and almost 800 served as state legislators. P. B. S. Pinchback was governor of Louisiana for thirty-four days, the only Black governor until 1989. Many Black officeholders had been free before the war; most gained freedom during it, among them craftsmen, ministers and teachers. When white Democrats returned to power, nearly all lost their offices. The Fourteenth Amendment put the word male into the Constitution for the first time. Frederick Douglass said the ballot was a question of life and death for southern Black men. Stanton and Anthony formed the National Woman Suffrage Association, and supporters of the Fifteenth Amendment formed the American Woman Suffrage Association. About 700 women tried to register to vote between 1868 and 1872; Susan B. Anthony was arrested. In 1875 the Supreme Court ruled that voting was not a right of all citizens.', 'A college textbook summary.', 'https://www.americanyawp.com/text/15-reconstruction/', 'SCHOLARLY_SECONDARY_SOURCE'),
};
