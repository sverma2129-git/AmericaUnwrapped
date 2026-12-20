// Images for this unit. Files live in public/images/new-republic; the site registry in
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
    record('shays-shattuck-1787', 1122, 786, {
      title: 'File:Daniel Shays and Job Shattuck.jpg',
      alt: 'A woodcut of two men in military uniforms standing side by side, one holding a sword.',
      caption: 'Daniel Shays and Job Shattuck as shown on the cover of a Boston almanac of 1787.',
      creator: 'Unknown printmaker',
      date: '1787',
      source: 'Bickerstaff’s Boston Almanack',
    }),
    record('seven-ranges-plat', 1400, 1991, {
      title: 'File:Plat of the seven ranges of townships being part of the territory of the United States, N.W. of the River Ohio LOC 99441743.jpg',
      alt: 'A tall printed survey map ruled into many small squares along a winding river.',
      caption: 'A printed plat of the Seven Ranges, the first townships surveyed northwest of the Ohio River.',
      creator: 'Thomas Hutchins and others',
      date: '1796',
      source: 'Library of Congress',
    }),
    record('constitution-signing-christy', 1400, 902, {
      title: 'File:Scene at the Signing of the Constitution of the United States.jpg',
      alt: 'A large painting of men in eighteenth-century dress gathered in a hall while some sign a document on a desk.',
      caption: 'Howard Chandler Christy’s painting of the signing, made in 1940, long after the event.',
      creator: 'Howard Chandler Christy',
      date: '1940',
      source: 'United States Capitol',
      rights: 'PD_COMMONS',
    }),
    record('constitution-page-one', 1400, 1695, {
      title: 'File:Constitution of the United States - DPLA - 9ca804144bd5965e992ae3528bc3c6a3 (page 1).jpg',
      alt: 'A handwritten page headed We the People in large lettering.',
      caption: 'The first page of the Constitution of 1787.',
      creator: 'The Constitutional Convention',
      date: '1787',
      source: 'National Archives',
    }),
    record('madison-vanderlyn', 1400, 1704, {
      title: 'File:James Madison.jpg',
      alt: 'A painted portrait of a man with powdered hair in a dark coat.',
      caption: 'James Madison, painted by John Vanderlyn in 1816.',
      creator: 'John Vanderlyn',
      date: '1816',
      source: 'Wikimedia Commons',
    }),
    record('federal-hall-1789', 1400, 974, {
      title: 'File:Federal Hall, Wall Street, 1789 (cropped).jpg',
      alt: 'An engraving of a large building with columns on a city street with people passing.',
      caption: 'Federal Hall in New York, where Washington took the oath of office in 1789.',
      creator: 'After Cornelius Tiebout',
      date: '1789',
      source: 'Wikimedia Commons',
    }),
    record('first-bank-birch', 1400, 1122, {
      title: 'File:Bank of the United States in Third Street, Philadelphia (NYPL b12349150-424011).jpg',
      alt: 'An engraving of a stone building with tall columns on a city street with carts and people.',
      caption: 'The Bank of the United States on Third Street in Philadelphia, engraved by Birch in 1799.',
      creator: 'William Birch and Son',
      date: '1799',
      source: 'New York Public Library',
    }),
    record('hamilton-trumbull', 1400, 1659, {
      title: 'File:Alexander Hamilton portrait by John Trumbull 1806.jpg',
      alt: 'A painted portrait of a man with light hair in a dark coat.',
      caption: 'Alexander Hamilton in a portrait by John Trumbull.',
      creator: 'John Trumbull',
      date: 'About 1806',
      source: 'Wikimedia Commons',
    }),
    record('washington-western-army', 1400, 892, {
      title: 'File:Washington Reviewing the Western Army at Fort Cumberland, Maryland - MET 63.201.2.jpg',
      alt: 'A painting of officers on horseback in front of long lines of soldiers, with hills behind.',
      caption: 'Washington reviewing the army at Fort Cumberland in 1794, in a painting attributed to Frederick Kemmelmeyer.',
      creator: 'Attributed to Frederick Kemmelmeyer',
      date: 'After 1795',
      source: 'Metropolitan Museum of Art',
    }),
    record('greenville-treaty', 1400, 1108, {
      title: 'File:Treaty of Greenville.jpg',
      alt: 'A painting of army officers and Native leaders gathered outdoors at a meeting.',
      caption: 'A painting of the talks at Greenville in 1795 by an unknown artist.',
      creator: 'Unknown painter',
      date: '1795',
      source: 'Wikimedia Commons',
    }),
    record('congressional-pugilists', 1400, 1041, {
      title: 'File:Congressional Pugilists MET DP876932.jpg',
      alt: 'A cartoon of two men fighting with a stick and fire tongs on the floor of a meeting hall while others watch.',
      caption: 'A 1798 cartoon of the fight in Congress between Matthew Lyon and Roger Griswold.',
      creator: 'Unknown printmaker',
      date: '1798',
      source: 'Metropolitan Museum of Art',
      rights: 'CC0',
    }),
    record('adams-stuart', 1400, 1700, {
      title: 'File:Gilbert Stuart, John Adams, c. 1800-1815, NGA 42933.jpg',
      alt: 'A painted portrait of an older man with white hair.',
      caption: 'John Adams in a portrait by Gilbert Stuart.',
      creator: 'Gilbert Stuart',
      date: 'About 1800 to 1815',
      source: 'National Gallery of Art',
      rights: 'CC0',
    }),
    record('jefferson-peale', 1400, 1670, {
      title: 'File:Official Presidential portrait of Thomas Jefferson (by Rembrandt Peale, 1800).jpg',
      alt: 'A painted portrait of a man with graying hair in a dark coat with a fur collar.',
      caption: 'Thomas Jefferson, painted by Rembrandt Peale in 1800.',
      creator: 'Rembrandt Peale',
      date: '1800',
      source: 'White House collection',
    }),
    record('capitol-1800-birch', 1400, 1095, {
      title: 'File:A view of the Capitol of Washington before it was burnt down by the British LCCN2004661947.jpg',
      alt: 'A watercolor of a pale stone building on a slope with trees and a few figures.',
      caption: 'The Capitol in Washington about 1800, when only part of it had been built.',
      creator: 'William Russell Birch',
      date: '1800',
      source: 'Library of Congress',
    }),
    record('kentucke-map-1784', 1400, 1583, {
      title: 'File:Map of Kentucke (1784) black-and-white.jpg',
      alt: 'A hand-drawn style printed map of rivers, forts and settlements west of the mountains.',
      caption: 'John Filson’s 1784 map of Kentucky, made as settlers moved west.',
      creator: 'John Filson',
      date: '1784',
      source: 'Wikimedia Commons',
    }),
  ].map((r) => [r.id, r]),
);
