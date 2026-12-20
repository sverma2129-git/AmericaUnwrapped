// Images for this unit. Files live in public/images/antebellum; the site registry in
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
    record('irish-emigrants', 1000, 697, {
      title: 'File:Emigrants leaving Queenstown Ireland for New York 1874.jpg',
      alt: 'An engraving of people with bundles boarding a boat at a quay.',
      caption: 'Emigrants leaving Queenstown, Ireland, in a picture from 1874, after this era.',
      creator: 'Michael Fitzgerald',
      date: '1874',
      source: 'Wikimedia Commons',
    }),
    record('know-nothing', 1400, 1855, {
      title: 'File:Citizen Know Nothing.jpg',
      alt: 'A lithograph portrait of a young man in a wide brimmed hat.',
      caption: 'Citizen Know Nothing, a print from 1854 that idealizes a nativist voter.',
      creator: 'Sarony and Co., lithographers',
      date: '1854',
      source: 'Library of Congress',
    }),
    record('canal-boats', 1400, 1090, {
      title: 'File:Erie canal lockport c1855.jpg',
      alt: 'A print of boats in a canal with locks and buildings.',
      caption: 'The Erie Canal at Lockport, about 1855.',
      creator: 'Herrmann J. Meyer',
      date: 'About 1855',
      source: 'Wikimedia Commons',
    }),
    record('early-train', 1400, 1088, {
      title: 'File:DeWitt Clinton railway train LCCN2012649454.jpg',
      alt: 'A photograph of an early steam engine and cars displayed inside a large hall.',
      caption: 'The DeWitt Clinton train of 1831, as shown at the 1904 World’s Fair in St. Louis.',
      creator: 'Unknown artist',
      date: '1904',
      source: 'Library of Congress',
    }),
    record('lowell-mills', 1400, 941, {
      title: 'File:Winslow Homer - New England Factory Life - \u0022Bell-Time\u0022 - 1942.1287 - Cleveland Museum of Art.jpg',
      alt: 'A magazine engraving of workers leaving a factory when the bell rings.',
      caption: 'Winslow Homer’s 1868 picture of New England mill workers, drawn after this era.',
      creator: 'Winslow Homer',
      date: '1868',
      source: 'Cleveland Museum of Art',
      rights: 'CC0',
    }),
    record('slater-mill', 1400, 1896, {
      title: 'File:Samuel Slater Biographicalcycl00prov 0057.jpg',
      alt: 'An engraved portrait of an older man in a dark coat.',
      caption: 'Samuel Slater, who helped start American cotton mills.',
      creator: 'Unknown engraver',
      date: '1881',
      source: 'Wikimedia Commons',
    }),
    record('cotton-plantation', 1024, 718, {
      title: 'File:Cotton plantation on the Mississippi, 1884.jpg',
      alt: 'A print of people picking cotton in a field with a house and river beyond.',
      caption: 'A Cotton Plantation on the Mississippi, a print of 1884 that paints the old South in a rosy light.',
      creator: 'Currier and Ives',
      date: '1884',
      source: 'Library of Congress',
    }),
    record('douglass-young', 1293, 1791, {
      title: 'File:Frederick Douglass by Samuel J Miller, 1847-52.png',
      alt: 'A photograph of a young Black man in a dark coat looking at the camera.',
      caption: 'Frederick Douglass, photographed around 1850.',
      creator: 'Samuel J. Miller',
      date: '1847 to 1852',
      source: 'Art Institute of Chicago',
    }),
    record('drunkards-progress', 1400, 992, {
      title: 'File:The Drunkard\'s Progress - Color.jpg',
      alt: 'A colored print of a man’s rise and fall along a row of steps.',
      caption: 'The Drunkard’s Progress, a temperance print of 1846.',
      creator: 'Nathaniel Currier',
      date: '1846',
      source: 'Wikimedia Commons',
    }),
    record('camp-revival', 1400, 945, {
      title: 'File:American methodists proceeding to their camp meeting - J. Milbert del. ; M. Dubourg sculp. LCCN95504484.jpg',
      alt: 'An engraving of people with wagons and tents traveling to a meeting.',
      caption: 'Methodists on their way to a camp meeting, drawn in 1819.',
      creator: 'J. Milbert and M. Dubourg',
      date: '1819',
      source: 'Library of Congress',
    }),
    record('garrison-portrait', 952, 1143, {
      title: 'File:William-Lloyd-Garrison-by-Jocelyn,-1833.jpg',
      alt: 'A painted portrait of a young man with glasses.',
      caption: 'William Lloyd Garrison, painted by Nathaniel Jocelyn in 1833.',
      creator: 'Nathaniel Jocelyn',
      date: '1833',
      source: 'National Portrait Gallery',
    }),
    record('walker-appeal', 325, 450, {
      title: 'File:David Walker Appeal.jpg',
      alt: 'An engraving of a man on a rocky height raising his arms to the sky.',
      caption: 'The frontispiece of an 1830 edition of David Walker’s Appeal.',
      creator: 'David Walker',
      date: '1830',
      source: 'Wikimedia Commons',
    }),
    record('turner-capture', 750, 720, {
      title: 'File:Nat Turner captured.jpg',
      alt: 'An engraving of an armed man confronting a man emerging from hiding.',
      caption: 'An artist’s later picture of the capture of Nat Turner.',
      creator: 'William Henry Shelton',
      date: 'Late 1800s',
      source: 'Wikimedia Commons',
    }),
    record('mott-portrait', 1330, 2000, {
      title: 'File:Lucretia Mott. 275011v.jpg',
      alt: 'A photograph of an older woman in a white cap and shawl.',
      caption: 'Lucretia Mott, photographed late in life.',
      creator: 'Frederick Gutekunst',
      date: 'About 1870 to 1880',
      source: 'Library of Congress',
    }),
  ].map((r) => [r.id, r]),
);
