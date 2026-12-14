import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Reconstruction Chapters 5 and 6.

const LABOR = 'https://encyclopediaofalabama.org/article/sharecropping-and-tenant-farming-in-alabama/';
const GEORGIA = 'https://www.georgiaencyclopedia.org/articles/history-archaeology/shermans-field-order-no-15/';
const KLAN = 'https://www.pbs.org/wgbh/americanexperience/features/grant-kkk/';
const FORCE = 'https://www.senate.gov/artandhistory/history/common/generic/EnforcementActs.htm';
const KKKACT = 'https://history.house.gov/Historical-Highlights/1851-1900/hh_1871_04_20_KKK_Act/';
const COLFAX = 'https://64parishes.org/entry/colfax-massacre';
const CRUIKSHANK = 'https://www.law.cornell.edu/supremecourt/text/92/542';

export const sources: SourceRegistryEntry[] = [
  quote('RC14', 5, {
    text: 'a majority of the agricultural riches were still in the hands of white landowners.',
    source: 'Sharecropping and Tenant Farming in Alabama',
    who: 'Encyclopedia of Alabama',
    institution: 'encyclopediaofalabama.org',
    date: 'Page read December 8, 2026',
    url: LABOR,
    locator: 'Origins of the system',
    type: 'REFERENCE_SOURCE',
    claim: 'Emancipation did not move farm wealth to freed people.',
    limits: 'An article about one state.',
  }),
  quote('RC15', 5, {
    text: 'freedpeople had nothing but their ability to work to bring to the contract.',
    source: 'Sharecropping and Tenant Farming in Alabama',
    who: 'Encyclopedia of Alabama',
    institution: 'encyclopediaofalabama.org',
    date: 'Page read December 8, 2026',
    url: LABOR,
    locator: 'Origins of the system',
    type: 'REFERENCE_SOURCE',
    claim: 'Freed workers entered contracts without land or money.',
    limits: 'An article about one state.',
  }),
  quote('RC16', 5, {
    text: 'returned most of the land along the South Carolina, Georgia, and Florida coasts to the planters who had originally owned it.',
    source: 'Sherman’s Field Order No. 15',
    who: 'New Georgia Encyclopedia',
    institution: 'georgiaencyclopedia.org',
    date: 'Page read December 8, 2026',
    url: GEORGIA,
    locator: 'Final section',
    type: 'REFERENCE_SOURCE',
    claim: 'President Johnson gave the land back to its former owners.',
    limits: 'An encyclopedia summary.',
  }),
  quote('RC17', 6, {
    text: 'the Klan evolved into a terrorist organization.',
    source: 'Grant, Reconstruction and the KKK',
    who: 'PBS American Experience',
    institution: 'pbs.org',
    date: 'Page read December 8, 2026',
    url: KLAN,
    locator: 'Opening paragraph',
    type: 'REFERENCE_SOURCE',
    claim: 'The Klan began as a club and became a terror group.',
    limits: 'A television companion article.',
  }),
  quote('RC18', 6, {
    text: 'terrorized black citizens for exercising their right to vote, running for public office, and serving on juries.',
    source: 'The Enforcement Acts of 1870 and 1871',
    who: 'Senate Historical Office',
    institution: 'senate.gov',
    date: 'Page read December 8, 2026',
    url: FORCE,
    locator: 'First section',
    type: 'REFERENCE_SOURCE',
    claim: 'Klan violence aimed to stop Black political rights.',
    limits: 'An institutional summary.',
  }),
  quote('RC19', 6, {
    text: 'the deadliest incident of racial and political violence during the Reconstruction era',
    source: 'Colfax Massacre',
    who: 'LeeAnna Keith',
    institution: '64 Parishes',
    date: 'Page read December 8, 2026',
    url: COLFAX,
    locator: 'Opening paragraph',
    type: 'REFERENCE_SOURCE',
    claim: 'The scale of the Colfax Massacre.',
    limits: 'Estimates of the dead differ.',
  }),
  quote('RC20', 6, {
    text: 'this adds nothing to the rights of one citizen as against another.',
    source: 'United States v. Cruikshank, 92 U.S. 542',
    who: 'Supreme Court of the United States',
    institution: 'Legal Information Institute, Cornell Law School',
    date: 'Decided 1876',
    url: CRUIKSHANK,
    locator: 'Opinion of the Court',
    claim: 'The Court said the 14th Amendment limited states, not private people.',
    limits: 'One sentence from a long opinion.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  RC14: q('RC14', 1, sources[0]),
  RC15: q('RC15', 2, sources[1]),
  RC16: q('RC16', 3, sources[2]),
  'rc5-1': c('rc5-1', 4, 'Encyclopedia of Alabama. Sharecropping and Tenant Farming in Alabama.', 'Sharecropping and Tenant Farming in Alabama', 'Encyclopedia of Alabama', 'encyclopediaofalabama.org', 'Freed people refused to work in gangs or live in former slave quarters, and landowners had no money to pay wages. Families farmed plots for a share of the crop: about a third if they brought only labor, half if they had animals and tools. Poor white farmers entered the system too.', 'An article about one state.', LABOR),
  'rc5-2': c('rc5-2', 5, 'Encyclopedia of Alabama. Sharecropping and Tenant Farming in Alabama.', 'Sharecropping and Tenant Farming in Alabama', 'Encyclopedia of Alabama', 'encyclopediaofalabama.org', 'Landlords and merchants advanced supplies against the coming crop, called a crop lien. If the crop did not cover the debt, the rest carried over.', 'An article about one state.', LABOR),
  'rc5-3': c('rc5-3', 6, 'The American Yawp. Reconstruction.', 'Reconstruction', 'The American Yawp', 'Stanford University Press, open textbook', 'Before the war, enslaved people were counted as their enslavers’ most valuable assets, worth roughly $3 billion, and planters lost most of their wealth with emancipation. Planters broke large farms into plots worked by single families for a share of the crop, a system called sharecropping. Southern cotton now competed with new plantations around the world. The war and Reconstruction began a period of deep southern poverty that lasted until at least the New Deal. Vagrancy laws and convict leasing forced many Black men into unpaid labor, a system that lasted until World War II. Sharecropping often led to cycles of debt that kept families tied to the land. The Freedmen’s Bureau told freed people the promise of land would not be kept; at Edisto Island, freedmen answered that they had been promised homesteads by the government and asked how they could forgive the man who had whipped them.', 'A college textbook summary.', 'https://www.americanyawp.com/text/15-reconstruction/', 'SCHOLARLY_SECONDARY_SOURCE'),
  RC17: q('RC17', 1, sources[3]),
  RC18: q('RC18', 2, sources[4]),
  RC19: q('RC19', 3, sources[5]),
  RC20: q('RC20', 4, sources[6]),
  'rc6-1': c('rc6-1', 5, 'PBS American Experience. Grant, Reconstruction and the KKK.', 'Grant, Reconstruction and the KKK', 'PBS', 'American Experience', 'The Klan formed in Pulaski, Tennessee, in 1865. Klansmen whipped teachers, burned schoolhouses and attacked and killed Republican leaders and voters.', 'A television companion article.', KLAN),
  'rc6-2': c('rc6-2', 6, 'U.S. House of Representatives. The Ku Klux Klan Act of 1871.', 'The Ku Klux Klan Act of 1871', 'Office of the Historian', 'history.house.gov', 'The 1871 law let the president use the army and suspend habeas corpus against groups that denied people their rights. Grant used these powers in South Carolina that October.', 'A short history note.', KKKACT),
  'rc6-3': c('rc6-3', 7, 'Keith, LeeAnna. Colfax Massacre. 64 Parishes.', 'Colfax Massacre', 'LeeAnna Keith', '64 Parishes', 'On Easter Sunday, April 13, 1873, an armed white force attacked Black defenders of the courthouse in Colfax, Louisiana, and set it on fire. At least 60 and perhaps 150 men died, nearly all of them Black.', 'An encyclopedia entry.', COLFAX),
  'rc6-4': c('rc6-4', 8, 'The American Yawp. Reconstruction.', 'Reconstruction', 'The American Yawp', 'Stanford University Press, open textbook', 'Investigator Carl Schurz reported in 1865 that white southerners widely believed freed people could not be made to work without physical force. Violence took three forms: riots against Black political power, everyday fights and organized vigilante groups. Riots struck Memphis and New Orleans in 1866, Colfax in 1873, Hamburg, South Carolina, in 1876 and other towns; white conservatives started nearly all of them, and most victims were Black. White men were almost never prosecuted for violence against Black people. Nightriders in disguise attacked Black officeholders and voters and freed people who tried to buy land. The Klan formed in Pulaski, Tennessee, and by 1868 had spread to nearly every former Confederate state; similar groups included the White Line and the Knights of the White Camellia. In Lafayette County, Mississippi, Klansmen drowned thirty Black people in a single mass murder. Perhaps dozens of Republican politicians were killed, and thousands of people were whipped, raped or murdered. The Enforcement Acts made it a crime to deny Black citizens their civil rights and treated Klan violence as rebellion. Georgia state senator Joseph Adkins was murdered by Klansmen in 1869, and his widow Sallie wrote to President Grant demanding protection. By 1876 federal efforts weakened.', 'A college textbook summary.', 'https://www.americanyawp.com/text/15-reconstruction/', 'SCHOLARLY_SECONDARY_SOURCE'),
};
