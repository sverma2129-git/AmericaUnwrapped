// Images for this unit. Files live in public/images/jackson; the site registry in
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
    record('county-election', 1400, 1008, {
      title: 'File:George Caleb Bingham - The County Election - 44-2001 - Saint Louis Art Museum.jpg',
      alt: 'A painting of a crowd of men voting and talking outside a building.',
      caption: 'Election day in Missouri, painted by George Caleb Bingham some years after this era.',
      creator: 'George Caleb Bingham',
      date: '1852',
      source: 'Saint Louis Art Museum',
    }),
    record('jackson-portrait', 1400, 1699, {
      title: 'File:Andrew jackson head.jpg',
      alt: 'A painted portrait of a man with swept back gray hair and a high collar.',
      caption: 'Andrew Jackson, painted by Ralph E. W. Earl.',
      creator: 'Ralph Eleaser Whiteside Earl',
      date: '1830s',
      source: 'Wikimedia Commons',
    }),
    record('king-andrew', 1400, 1988, {
      title: 'File:King Andrew the First (political cartoon of President Andrew Jackson).jpg',
      alt: 'A printed cartoon of a man dressed as a king, holding a veto and standing on torn papers.',
      caption: 'King Andrew the First, a cartoon from Jackson’s opponents.',
      creator: 'Unknown artist',
      date: 'About 1832',
      source: 'Library of Congress',
    }),
    record('van-buren', 1400, 1798, {
      title: 'File:Martin Van Buren edit.jpg',
      alt: 'A photograph of an older man with white side whiskers.',
      caption: 'Martin Van Buren, photographed years after his presidency.',
      creator: 'Mathew Brady',
      date: 'About 1860',
      source: 'Library of Congress',
    }),
    record('calhoun', 1400, 1735, {
      title: 'File:George Peter Alexander Healy - John C. Calhoun - Google Art Project.jpg',
      alt: 'A painted portrait of a man with thick gray hair and a serious face.',
      caption: 'John C. Calhoun, painted by George P. A. Healy.',
      creator: 'George Peter Alexander Healy',
      date: 'About 1845',
      source: 'Wikimedia Commons',
    }),
    record('removal-map', 1400, 1070, {
      title: 'File:Trails of Tears en.png',
      alt: 'A modern map of the southeastern United States with colored routes running west.',
      caption: 'A modern map of the routes used to remove southeastern nations between 1836 and 1839.',
      creator: 'Nikater, Wikimedia Commons',
      date: '2007',
      source: 'Wikimedia Commons',
      rights: 'PD_COMMONS',
    }),
    record('john-ross', 649, 776, {
      title: 'File:1843 John Ross Lithograph.jpg',
      alt: 'A colored print portrait of a man in a dark coat.',
      caption: 'John Ross, principal chief of the Cherokee, in an 1843 lithograph.',
      creator: 'Lehman and Duval, lithographers',
      date: '1843',
      source: 'Wikimedia Commons',
    }),
    record('bank-monster', 1400, 952, {
      title: 'File:General Jackson Slaying the Many Headed Monster.jpg',
      alt: 'A cartoon of a man raising a cane against a snake with many human heads.',
      caption: 'Jackson fights the bank, drawn as a snake whose heads stand for Biddle and the states.',
      creator: 'Published by H. R. Robinson',
      date: '1830s',
      source: 'Library of Congress',
    }),
    record('biddle', 575, 692, {
      title: 'File:Appletons\' Biddle Nicholas financier.jpg',
      alt: 'An engraved portrait of a man with wavy hair.',
      caption: 'Nicholas Biddle, who ran the Second Bank.',
      creator: 'Jacques Reich',
      date: '1900',
      source: 'Appletons’ Cyclopaedia',
    }),
    record('log-cabin', 1400, 1073, {
      title: 'File:Harrison at cabin on North Bend of Ohio - 1840 lithograph.jpg',
      alt: 'A print of a man greeting a visitor outside a log cabin near a river.',
      caption: 'A Whig print of Harrison greeting a wounded veteran before a log cabin.',
      creator: 'Thomas Sinclair',
      date: '1840',
      source: 'Library of Congress',
    }),
    record('van-buren-cartoon', 1400, 970, {
      title: 'File:The times panic 1837.jpg',
      alt: 'A crowded cartoon of a city street with closed shops and poor people.',
      caption: 'The Times, a cartoon by Edward Clay about the panic of 1837.',
      creator: 'Edward Williams Clay',
      date: '1837',
      source: 'Library of Congress',
    }),
    record('forten-portrait', 569, 800, {
      title: 'File:James Forten.jpg',
      alt: 'A small watercolor portrait of a Black man in a dark coat.',
      caption: 'James Forten of Philadelphia, probably painted by Robert Douglass Jr.',
      creator: 'Probably Robert Douglass Jr.',
      date: 'Before 1842',
      source: 'Historical Society of Pennsylvania',
    }),
    record('tocqueville', 1031, 1382, {
      title: 'File:Alexis de tocqueville.jpg',
      alt: 'A painted portrait of a young man with dark hair in a black coat.',
      caption: 'Alexis de Tocqueville, painted by Théodore Chassériau.',
      creator: 'Théodore Chassériau',
      date: '1850',
      source: 'Wikimedia Commons',
    }),
  ].map((r) => [r.id, r]),
);
