import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The West, Chapters 3 and 4.

const NARA = 'National Archives';
const HOMESTEAD = 'https://www.archives.gov/milestone-documents/homestead-act';
const RAILWAY = 'https://www.archives.gov/milestone-documents/pacific-railway-act';
const ROCK = 'https://www.wyohistory.org/encyclopedia/rock-springs-massacre';
const EXODUS = 'https://www.kshs.org/kansapedia/exodusters/17162';
const COMSTOCK = 'https://www.onlinenevada.org/articles/comstock-lode';
const COWBOYS = 'https://www.smithsonianmag.com/smart-news/lesser-known-history-african-american-cowboys-180962144/';
const BOOM = 'https://www.wyohistory.org/encyclopedia/wyoming-cattle-boom-1868-1886';
const TRAILS = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.tra.007.html';
const RANCHING = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.ag.019.html';
const WIRE = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.ag.011.html';
const EGP = 'Encyclopedia of the Great Plains';

export const sources: SourceRegistryEntry[] = [
  quote('WE06', 3, {
    text: 'any person who is the head of a family, or who has arrived at the age of twenty-one years',
    source: 'Homestead Act',
    who: 'United States Congress',
    institution: NARA,
    date: 'May 20, 1862',
    url: HOMESTEAD,
    locator: 'Section 1',
    claim: 'Who could file a claim for public land.',
    limits: 'The law also required citizenship or a declared plan to become a citizen.',
  }),
  quote('WE07', 4, {
    text: 'a great many saloons, dance halls, and gambling houses, and very little of anything else',
    source: 'The Life and Adventures of Nat Love, as quoted by Smithsonian Magazine',
    who: 'Nat Love',
    institution: 'Smithsonian Magazine',
    date: '1907',
    url: COWBOYS,
    locator: 'Description of Dodge City',
    claim: 'A Black cowboy’s memory of a Kansas cattle town.',
    limits: 'Written decades later, and Love liked a lively story.',
  }),
  quote('WE08', 4, {
    text: 'Barbed wire signaled the end of the Old West and the beginning of modern ranching.',
    source: 'Barbed Wire',
    who: 'Encyclopedia of the Great Plains',
    institution: 'University of Nebraska',
    date: 'Reference entry',
    url: WIRE,
    locator: 'Opening sentence',
    type: 'REFERENCE_SOURCE',
    claim: 'Fencing ended the open range.',
    limits: 'A modern writer’s summary.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WE06: q('WE06', 1, sources[0]),
  'we3-1': c('we3-1', 2, 'National Archives. Homestead Act.', 'Homestead Act', NARA, 'National Archives, Milestone Documents', 'The 1862 law gave 160 acres of public land for a small filing fee and five years of living on the land.', 'An archive summary and transcript.', HOMESTEAD),
  'we3-2': c('we3-2', 3, 'National Archives. Pacific Railway Act.', 'Pacific Railway Act', NARA, 'National Archives, Milestone Documents', 'The 1862 law backed a railroad to the Pacific with grants of public land and government bonds.', 'An archive summary and transcript.', RAILWAY),
  'we3-3': c('we3-3', 4, 'WyoHistory.org. The Rock Springs Massacre.', 'The Rock Springs Massacre', 'Wyoming State Historical Society', 'WyoHistory.org', 'In 1869 the Central Pacific met the Union Pacific in Utah, giving the nation a transcontinental railroad.', 'A state history article about another subject.', ROCK),
  'we3-4': c('we3-4', 5, 'Kansas Historical Society. Exodusters.', 'Exodusters', 'Kansas Historical Society', 'Kansapedia', 'Poverty and violence led Black Southerners to move to Kansas. Benjamin Singleton helped settlers go, including to Nicodemus, and many Exodusters came between 1879 and 1881, often with little money.', 'A state encyclopedia entry.', EXODUS),
  'we3-5': c('we3-5', 6, 'Online Nevada Encyclopedia. Comstock Lode.', 'Comstock Lode', 'Nevada Humanities', 'Online Nevada Encyclopedia', 'A silver rush to the Comstock began in 1859. Bankers and large companies came to control the mines, and most mining companies did not pay their owners a profit.', 'A state encyclopedia entry.', COMSTOCK),
  WE07: q('WE07', 1, sources[1]),
  WE08: q('WE08', 2, sources[2]),
  'we4-1': c('we4-1', 3, 'WyoHistory.org. The Wyoming Cattle Boom, 1868-1886.', 'The Wyoming Cattle Boom', 'Wyoming State Historical Society', 'WyoHistory.org', 'After the war a steer worth under 10 dollars in Texas sold for 86 dollars in Massachusetts. Railroads and refrigerated cars connected the two. The harsh winter of 1886-87 helped end the boom.', 'A state history article.', BOOM),
  'we4-2': c('we4-2', 4, 'Encyclopedia of the Great Plains. Cattle Trails.', 'Cattle Trails', EGP, 'University of Nebraska', 'Cowboys drove millions of cattle north from the mid-1860s to the mid-1880s. The Chisholm Trail ran to Abilene, Kansas, where cattle were loaded on trains.', 'A reference entry.', TRAILS),
  'we4-3': c('we4-3', 5, 'Smithsonian Magazine. The Lesser-Known History of African-American Cowboys.', 'African-American Cowboys', 'Smithsonian Magazine', 'smithsonianmag.com', 'Historians estimate that one in four cowboys was Black.', 'A magazine article reporting an estimate.', COWBOYS),
  'we4-4': c('we4-4', 6, 'Encyclopedia of the Great Plains. Barbed Wire.', 'Barbed Wire', EGP, 'University of Nebraska', 'Joseph Glidden received a patent for barbed wire in 1874. Fences ended the trail drive and the open range and let farming expand, after fights over water and grass.', 'A reference entry.', WIRE),
  'we4-5': c('we4-5', 7, 'Encyclopedia of the Great Plains. Cattle Ranching.', 'Cattle Ranching', EGP, 'University of Nebraska', 'Large permanent ranches followed the trail drives. Some, partly owned by outside or foreign interests, covered millions of acres.', 'A reference entry.', RANCHING),
};
