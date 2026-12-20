// Images for this unit. Files live in public/images/empire; the site registry in
// src/data/site/images.ts adds the folder.
import type { ImageRecord } from '@/data/vietnam/images';

const commons = (title: string) => `https://commons.wikimedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`;

const record = (
  id: string,
  width: number,
  height: number,
  fields: Pick<ImageRecord, 'alt' | 'caption' | 'creator' | 'date' | 'source'> & { title: string; rights?: ImageRecord['rights'] },
): ImageRecord => {
  const { title, ...rest } = fields;
  return { id, file: `${id}.jpg`, width, height, ...rest, archiveId: 'Wikimedia Commons file', sourceUrl: commons(title), rights: rest.rights ?? 'PD_EXPIRED' };
};

export const IMAGE_REGISTRY: Record<string, ImageRecord> = Object.fromEntries(
  [
    record('mahan-portrait', 960, 1385, {
      title: 'File:Alfred-Thayer-Mahan.jpg',
      alt: 'A photograph of a bearded older man from the shoulders up.',
      caption: 'Alfred Thayer Mahan, the writer on sea power, about 1904.',
      creator: 'J. E. Purdy',
      date: 'About 1904',
      source: 'Library of Congress',
    }),
    record('liliuokalani', 960, 1260, {
      title: 'File:Liliuokalani, c. 1891.jpg',
      alt: 'A signed photograph of a woman in formal dress.',
      caption: 'Queen Liliuokalani, the last ruler of the Hawaiian kingdom, about 1891.',
      creator: 'James J. Williams',
      date: 'About 1891',
      source: 'Wikimedia Commons',
    }),
    record('yellow-kid-press', 1400, 879, {
      title: 'File:The Yellow Press by L.M. Glackens.jpg',
      alt: 'A cartoon of a man dressed as a jester tossing newspapers to a crowd.',
      caption: 'The Yellow Press, a 1910 cartoon that mocks William Randolph Hearst’s sensational newspapers.',
      creator: 'L. M. Glackens',
      date: '1910',
      source: 'Wikimedia Commons',
    }),
    record('maine-wreck', 1400, 1110, {
      title: 'File:Destruction of the U.S. battleship Maine in Havana Harbor Feby 15th, 1898 LCCN98508281.jpg',
      alt: 'A color print of a warship exploding in a harbor at night.',
      caption: 'A lithograph of 1898 showing how its artists pictured the destruction of the Maine.',
      creator: 'Kurz and Allison',
      date: '1898',
      source: 'Library of Congress',
    }),
    record('rough-riders', 1071, 877, {
      title: 'File:Colonel Roosevelt and his Rough Riders at the top of the hill which they captured, Battle of San Juan) - by William Dinwiddie LCCN96521936.jpg',
      alt: 'A photograph of soldiers standing with a flag on top of a hill.',
      caption: 'Colonel Roosevelt and his Rough Riders on the hill they captured in the battle of San Juan.',
      creator: 'William Dinwiddie',
      date: '1898',
      source: 'Library of Congress',
    }),
    record('expansion-cartoon', 1400, 903, {
      title: 'File:The bugaboo of the anti-expansionist - Keppler. LCCN2012647457.jpg',
      alt: 'A color cartoon from a humor magazine about people who opposed expansion.',
      caption: 'The bugaboo of the anti-expansionist, an 1899 cartoon that mocks critics of empire.',
      creator: 'Udo J. Keppler',
      date: '1899',
      source: 'Library of Congress',
    }),
    record('mckinley', 960, 1215, {
      title: 'File:President William McKinley, three-quarter length portrait, standing, facing front LCCN96502742.jpg',
      alt: 'A photograph of a man in a dark coat standing and facing the camera.',
      caption: 'President William McKinley in 1900.',
      creator: 'Unknown photographer',
      date: '1900',
      source: 'Library of Congress',
    }),
    record('aguinaldo', 590, 866, {
      title: 'File:Emilio Aguinaldo portrait.jpg',
      alt: 'A portrait photograph of a young man in a dark suit and white collar.',
      caption: 'Emilio Aguinaldo, leader of the Filipino independence forces, before 1900.',
      creator: 'Unknown photographer',
      date: 'Before 1900',
      source: 'Wikimedia Commons',
    }),
    record('taft-philippines', 1400, 1105, {
      title: 'File:William H. Taft, Governor-General of the Philippines, seated at desk in office with map of Manila on the wall LCCN2013649078.jpg',
      alt: 'A photograph of a large man seated at a desk with a map on the wall.',
      caption: 'William Howard Taft as civil governor, in his office with a map of Manila.',
      creator: 'Unknown photographer',
      date: '1901 to 1903',
      source: 'Library of Congress',
    }),
    record('open-door-cartoon', 1400, 964, {
      title: 'File:Putting his foot down.jpg',
      alt: 'A color cartoon of Uncle Sam holding a treaty while rulers with scissors stand around a map of China.',
      caption: 'Putting his foot down, an 1899 cartoon in which Uncle Sam blocks other powers from cutting up China.',
      creator: 'J. S. Pughe',
      date: 'August 1899',
      source: 'Library of Congress',
    }),
    record('boxer-troops', 538, 348, {
      title: 'File:BoxerAmericanTroops.jpg',
      alt: 'A photograph of soldiers in the field.',
      caption: 'American troops during the Boxer Rebellion in China.',
      creator: 'Unknown photographer',
      date: 'About 1900',
      source: 'Wikimedia Commons',
    }),
    record('great-white-fleet', 1400, 1038, {
      title: 'File:Great White Fleet ou grande flotte blanche, escadre américaine, décembre 1907 - btv1b53206430k.jpg',
      alt: 'A photograph of battleships on the water.',
      caption: 'Ships of the American fleet as its world tour began in December 1907.',
      creator: 'Agence Rol',
      date: 'December 1907',
      source: 'National Library of France',
    }),
    record('big-stick-cartoon', 820, 662, {
      title: 'File:Tr-bigstick-cartoon.JPG',
      alt: 'A cartoon of Theodore Roosevelt wading in the Caribbean Sea with a club, towing a line of ships.',
      caption: 'A 1904 cartoon showing Roosevelt and his big stick in the Caribbean.',
      creator: 'William Allen Rogers',
      date: '1904',
      source: 'Wikimedia Commons',
    }),
    record('panama-canal', 1400, 1442, {
      title: 'File:Panama Canal under construction, 1907.jpg',
      alt: 'A photograph of workers and machines digging a deep cut through hills.',
      caption: 'Digging the Culebra Cut on the Panama Canal, 1907.',
      creator: 'H. C. White Company',
      date: '1907',
      source: 'Wikimedia Commons',
    }),
    record('taft-dollars', 1400, 1867, {
      title: 'File:William Howard Taft, head-and-shoulders portrait, facing front.jpg',
      alt: 'A portrait photograph of a heavy man with a large mustache in a dark suit.',
      caption: 'William Howard Taft in the month he became president.',
      creator: 'Unknown photographer',
      date: '1909',
      source: 'Library of Congress',
    }),
    record('wilson-abroad', 1400, 1704, {
      title: 'File:President Woodrow Wilson portrait December 2 1912.jpg',
      alt: 'A portrait photograph of a thin man with glasses in a dark suit.',
      caption: 'Woodrow Wilson a month after he won the 1912 election.',
      creator: 'Pach Brothers',
      date: '1912',
      source: 'Library of Congress',
    }),
    record('villa', 960, 1183, {
      title: 'File:Pancho villa horseback.jpg',
      alt: 'A photograph of a man with a mustache riding a horse.',
      caption: 'Pancho Villa on horseback, about 1912.',
      creator: 'D. W. Hoffman',
      date: 'About 1912',
      source: 'Wikimedia Commons',
    }),
  ].map((r) => [r.id, r]),
);
