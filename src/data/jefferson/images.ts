// Images for this unit. Files live in public/images/jefferson; the site registry in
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
    record('road-travel', 1400, 823, {
      title: 'File:Conestoga Wagon 1883.jpg',
      alt: 'A painting of a wagon and travellers on a rough country road.',
      caption: 'Travel on American roads in the early 1800s.',
      creator: 'Wikimedia Commons',
      date: 'Early 1800s',
      source: 'Wikimedia Commons',
    }),
    record('steamboat-clermont', 825, 551, {
      title: 'File:Clermont illustration - Robert Fulton - Project Gutenberg eText 15161.jpg',
      alt: 'A drawing of people on a riverbank watching an early steamboat send out smoke.',
      caption: 'A later picture of people watching Fulton’s steamboat.',
      creator: 'G. F. and E. B. Bensell',
      date: '1870',
      source: 'Wikimedia Commons',
    }),
    record('cotton-gin', 1400, 1087, {
      title: 'File:The First cotton-gin - drawn by William L. Sheppard. LCCN91784966.jpg',
      alt: 'An engraving of people gathered around a small machine in a shed, turning a crank to clean cotton.',
      caption: 'A magazine artist’s later picture of the first cotton gin, from 1869.',
      creator: 'William L. Sheppard',
      date: '1869',
      source: 'Harper’s Weekly',
    }),
    record('camp-meeting', 1400, 942, {
      title: 'File:Camp meeting of the Methodists in N. America J. Milbert del M. Dubourg sculp (cropped).jpg',
      alt: 'An engraving of a crowd outdoors around a preacher on a platform, with tents behind.',
      caption: 'A Methodist camp meeting, a later picture of the revivals.',
      creator: 'Unknown artist',
      date: '1800s',
      source: 'Library of Congress',
    }),
    record('jefferson-stuart', 1400, 1706, {
      title: 'File:Gilbert Stuart, Thomas Jefferson, c. 1821, NGA 69391.jpg',
      alt: 'A painted portrait of a man with gray hair in a dark coat.',
      caption: 'Thomas Jefferson by Gilbert Stuart.',
      creator: 'Gilbert Stuart',
      date: 'About 1821',
      source: 'National Gallery of Art',
      rights: 'CC0',
    }),
    record('louisiana-map', 1400, 1742, {
      title: 'File:Map of \u0022Louisiana\u0022 by Samuel Lewis, from New and Elegant General Atlas, Philadelphia, 1804.jpg',
      alt: 'An old map of North America showing a large territory west of the Mississippi River.',
      caption: 'Samuel Lewis’s map of Louisiana, printed in Philadelphia in 1804.',
      creator: 'Samuel Lewis',
      date: '1804',
      source: 'Wikimedia Commons',
    }),
    record('lewis-clark-map', 1400, 608, {
      title: 'File:Map of Lewis and Clark\'s Track, Across the Western Portion of North America, published 1814.jpg',
      alt: 'A large printed map of the western part of North America with rivers and mountains.',
      caption: 'The map published in 1814 from the Lewis and Clark expedition.',
      creator: 'Samuel Lewis after William Clark',
      date: '1814',
      source: 'Library of Congress',
    }),
    record('lewis-portrait', 1229, 2000, {
      title: 'File:\u0022(Meriwether) Lewis in Indian Dress (Shoshone).\u0022.jpg',
      alt: 'A printed picture of a man standing in a fur cape and holding a long gun.',
      caption: 'Meriwether Lewis in Native clothing, after a drawing by Saint-Mémin.',
      creator: 'After Charles B. J. F. de Saint-Mémin',
      date: '1816',
      source: 'Wikimedia Commons',
    }),
    record('embargo-ograbme', 1000, 789, {
      title: 'File:Ograbme.jpg',
      alt: 'A printed cartoon of a large turtle biting a man who is carrying a barrel.',
      caption: 'An 1807 cartoon mocking the embargo, called the Ograbme.',
      creator: 'Alexander Anderson',
      date: '1807',
      source: 'Wikimedia Commons',
    }),
    record('harrison-peale', 1400, 1706, {
      title: 'File:William Henry Harrison by Rembrandt Peale.jpg',
      alt: 'A painted portrait of a man in a military uniform.',
      caption: 'William Henry Harrison, painted by Rembrandt Peale.',
      creator: 'Rembrandt Peale',
      date: 'About 1813',
      source: 'National Portrait Gallery',
    }),
    record('tenskwatawa', 1400, 1979, {
      title: 'File:Tens-kwau-ta-waw, the prophet.jpg',
      alt: 'A colored lithograph portrait of a Shawnee man wearing ornaments.',
      caption: 'Tenskwatawa, the Shawnee Prophet, in a lithograph made after an earlier painting.',
      creator: 'Unknown lithographer',
      date: '1830s or 1840s',
      source: 'Wikimedia Commons',
    }),
    record('burning-washington', 1400, 954, {
      title: 'File:\u0022Capture of the City of Washington,\u0022 August 1814, 1814 - NARA - 531090.jpg',
      alt: 'An engraving of a city with buildings in flames and soldiers in the streets.',
      caption: 'A print from 1814 showing the capture of Washington.',
      creator: 'Unknown engraver',
      date: '1814',
      source: 'Library of Congress',
    }),
    record('fort-mchenry', 1004, 735, {
      title: 'File:Ft. Henry bombardement 1814.jpg',
      alt: 'A print of ships firing on a fort by the water with bursts of light in the sky.',
      caption: 'The bombardment of Fort McHenry.',
      creator: 'John Bower',
      date: '1816',
      source: 'Wikimedia Commons',
    }),
    record('new-orleans-battle', 1400, 1035, {
      title: 'File:Battle of New Orleans.jpg',
      alt: 'A print of soldiers fighting behind earthworks with smoke and a mounted officer.',
      caption: 'A later view of the Battle of New Orleans, painted by Edward Percy Moran.',
      creator: 'Edward Percy Moran',
      date: '1910',
      source: 'Library of Congress',
    }),
    record('john-marshall', 1059, 1312, {
      title: 'File:John Marshall by Henry Inman, 1832.jpg',
      alt: 'A painted portrait of an older man seated in a dark coat.',
      caption: 'Chief Justice John Marshall, painted by Henry Inman in 1832.',
      creator: 'Henry Inman',
      date: '1832',
      source: 'Wikimedia Commons',
    }),
    record('erie-canal', 1400, 1178, {
      title: 'File:Lockport, Erie Canal - Bartlett, American Scenery, vol. I, 1840.jpg',
      alt: 'A print of boats moving through a canal lined with buildings and locks.',
      caption: 'The Erie Canal at Lockport.',
      creator: 'W. H. Bartlett',
      date: '1839',
      source: 'Wikimedia Commons',
    }),
    record('missouri-map', 1400, 1013, {
      title: 'File:Map of the Missouri Compromise, 1820.jpg',
      alt: 'A map of the United States marking free states, slave states and territories.',
      caption: 'A map drawn in 1919 to show the Missouri Compromise of 1820.',
      creator: 'Unknown mapmaker',
      date: '1919',
      source: 'Wikimedia Commons',
    }),
    record('jq-adams', 1255, 2000, {
      title: 'File:Portrait of John Quincy Adams by Gilbert Stuart and Thomas Sully (Harvard University Collection H187).jpg',
      alt: 'A painted portrait of a bald man in a dark coat.',
      caption: 'John Quincy Adams, by Gilbert Stuart and Thomas Sully.',
      creator: 'Gilbert Stuart and Thomas Sully',
      date: '1826',
      source: 'Wikimedia Commons',
    }),
  ].map((r) => [r.id, r]),
);
