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
];

export const citations: Record<string, ChapterCitation> = {
  'rc3-1': c('rc3-1', 1, 'PBS American Experience. Grant, Reconstruction and the KKK.', 'Grant, Reconstruction and the KKK', 'PBS', 'American Experience', 'In 1866, white mobs attacked Black residents in Memphis, where dozens died and churches and schools burned, and attacked a Black suffrage meeting in New Orleans.', 'A television companion article.', KLAN),
  RC09: q('RC09', 2, sources[0]),
  RC10: q('RC10', 3, sources[1]),
  'rc3-2': c('rc3-2', 4, 'U.S. House of Representatives. Reconstruction and Black Political Activism.', 'Reconstruction and Black Political Activism', 'Office of the Historian', HOUSE, 'The Reconstruction Acts of 1867 split the South into five military districts. To return to Congress, a state had to ratify the 14th Amendment, write a new constitution and let Black men vote.', 'A historical essay.', ESSAY),
  'rc3-3': c('rc3-3', 5, 'U.S. Senate. Impeachment Trial of President Andrew Johnson, 1868.', 'Impeachment Trial of President Andrew Johnson', 'Senate Historical Office', 'senate.gov', 'Johnson fired Secretary of War Edwin Stanton despite the Tenure of Office Act. The House impeached him on February 24, 1868. In May the Senate voted 35 to 19 to convict, one vote short of two thirds.', 'An institutional history.', SENATE),
  'rc4-1': c('rc4-1', 1, 'U.S. House of Representatives. Reconstruction and Black Political Activism.', 'Reconstruction and Black Political Activism', 'Office of the Historian', HOUSE, 'Black voters built the Republican Party in the South. By 1877, about 2,000 Black men held local, state and federal offices there. In South Carolina, Black lawmakers held a majority in the state house from 1868 to 1876.', 'A historical essay.', ESSAY),
  'rc4-2': c('rc4-2', 2, 'U.S. House of Representatives. REVELS, Hiram Rhodes.', 'Hiram Rhodes Revels', 'Office of the Historian', HOUSE, 'Hiram Revels, a minister from Mississippi, took the oath on February 25, 1870, as the first African American senator.', 'A biography.', REVELS),
  RC11: q('RC11', 3, sources[2]),
  RC12: q('RC12', 4, sources[3]),
  RC13: q('RC13', 5, sources[4]),
  'rc4-3': c('rc4-3', 6, 'National Archives. Woman Suffrage and the 19th Amendment.', 'Woman Suffrage and the 19th Amendment', 'National Archives', 'National Archives, Educator Resources', 'The fight over the 15th Amendment split the movement in 1869. Elizabeth Cady Stanton and Susan B. Anthony opposed it because it left out women. The group founded by Lucy Stone and others supported it.', 'A teaching article.', SUFFRAGE),
};
