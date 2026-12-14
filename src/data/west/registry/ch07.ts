import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The West, Chapter 7.

const MUNN = 'https://www.law.cornell.edu/supremecourt/text/94/113';
const FARM = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.ag.001.html';
const DRY = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.ag.027.html';
const WIRE = 'https://plainshumanities.unl.edu/encyclopedia/doc/egp.ag.011.html';
const POPULISM = 'https://www.encyclopedia.com/history/dictionaries-thesauruses-pictures-and-press-releases/populism';
const YAWP17 = 'https://www.americanyawp.com/text/17-conquering-the-west/';
const EGP = 'Encyclopedia of the Great Plains';

export const sources: SourceRegistryEntry[] = [
  quote('WE13', 7, {
    text: 'Property does become clothed with a public interest when used in a manner to make it of public consequence, and affect the community at large.',
    source: 'Munn v. Illinois',
    who: 'Supreme Court of the United States',
    institution: 'Legal Information Institute',
    date: '1877',
    url: MUNN,
    locator: 'Opinion of the Court',
    claim: 'States could regulate businesses that served the public, such as grain warehouses.',
    limits: 'Later rulings narrowed what states could do about railroads.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  WE13: q('WE13', 1, sources[0]),
  'we7-1': c('we7-1', 2, 'Encyclopedia of the Great Plains. Agriculture.', 'Agriculture', EGP, 'University of Nebraska', 'Homesteaders had to break the thick prairie sod with heavy plows. Farming on the Plains has always been risky because of drought, grasshoppers and frost.', 'A survey essay.', FARM),
  'we7-2': c('we7-2', 3, 'Encyclopedia of the Great Plains. Dryland Farming.', 'Dryland Farming', EGP, 'University of Nebraska', 'Dryland farming works the soil in ways that save moisture in a region often short on rain.', 'A reference entry.', DRY),
  'we7-3': c('we7-3', 4, 'Encyclopedia of the Great Plains. Barbed Wire.', 'Barbed Wire', EGP, 'University of Nebraska', 'Barbed wire gave farmers a way to fence land on the Plains and let farming expand.', 'A reference entry.', WIRE),
  'we7-4': c('we7-4', 5, 'Encyclopedia.com. Populism.', 'Populism', 'Encyclopedia.com', 'Dictionary of American History', 'Indian removal and railroad expansion opened the West to wheat and other staple crops, but world demand did not keep pace with American farm output, which pushed prices down. The wholesale index of farm product prices fell from 112 to 71 between 1870 and 1890, and many farms were heavily mortgaged and deep in debt. Alliances promoted cooperative buying and selling and demanded postal savings banks, a postal telegraph, government-owned railroads and a subtreasury plan of low-interest federal loans on crops stored in federal warehouses. They ran lectures and reading networks across rural America; Mary Lease of Kansas was a famous Alliance speaker, and many women joined seeking suffrage and temperance. The Alliances were organized along strict racial lines: the Southern Alliance admitted whites only, Black farmers joined a separate Colored Farmers’ Alliance, and the two were separate and unequal. White members tended to own land, while Black members were mostly tenants or sharecroppers on white-owned land, and the white Alliance was committed to segregation and white supremacy. Farmers organized in Alliances. By 1890 the Southern Alliance claimed over 1,200,000 members, and about one in four Alliance members was a woman.', 'A reference entry.', POPULISM),
  'we7-5': c('we7-5', 6, 'Legal Information Institute. Munn v. Illinois.', 'Munn v. Illinois', 'Supreme Court of the United States', 'law.cornell.edu', 'Illinois set limits on what grain warehouses could charge. Munn, a Chicago grain warehouse operator, was found guilty of breaking the law and appealed, and the Court upheld the law in 1877.', 'The court’s own opinion.', MUNN, 'PRIMARY_SOURCE'),
  'we7-6': c('we7-6', 7, 'The American Yawp. The West.', 'The West', 'The American Yawp', 'Stanford University Press, open textbook', 'Boosters advertised the semiarid Plains as a fertile meadow watered by many streams. Kansas grew from about 10,000 farms in 1860 to 239,000 in 1880. Most farm families divided the work: men worked the fields and women ran the home and kept the family fed, and both jobs were essential.', 'A college textbook summary.', YAWP17, 'SCHOLARLY_SECONDARY_SOURCE'),
};
