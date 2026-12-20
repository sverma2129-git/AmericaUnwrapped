// Images for the American Revolution unit. Files live in public/images/revolution;
// the site registry in src/data/site/images.ts adds the folder.
import type { ImageRecord } from '@/data/vietnam/images';

const commons = (title: string) => `https://commons.wikimedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`;

const record = (
  id: string,
  width: number,
  height: number,
  fields: Pick<ImageRecord, 'alt' | 'caption' | 'creator' | 'date' | 'source'> & { title: string },
): ImageRecord => {
  const { title, ...rest } = fields;
  return { id, file: `${id}.jpg`, width, height, ...rest, archiveId: 'Wikimedia Commons file', sourceUrl: commons(title), rights: 'PD_EXPIRED' };
};

export const IMAGE_REGISTRY: Record<string, ImageRecord> = Object.fromEntries(
  [
    record('proclamation-map-1763', 2000, 1628, {
      title: 'File:A new map of the British Dominions in North America; with the limits of the governments annexed thereto by the late Treaty of Peace, and settled by Proclamation, October 7th 1763. LOC 75696331.jpg',
      alt: 'A printed map of eastern North America with colony borders, rivers, lakes and mountains marked, and a title cartouche.',
      caption: 'A map of British North America engraved by Thomas Kitchin in 1763, showing the limits set by the peace treaty and the Proclamation of October 7, 1763.',
      creator: 'Thomas Kitchin',
      date: '1763',
      source: 'Library of Congress',
    }),
    record('stamp-repeal-1766', 1090, 642, {
      title: 'File:The repeal or the funeral of Miss Ame=Stamp LCCN93504548.jpg',
      alt: 'A printed cartoon of men in a funeral procession along a riverbank, carrying a small coffin past warehouses and ships, with skulls on poles at the left.',
      caption: 'A British print of 1766 showing a funeral for the Stamp Act beside the River Thames, with George Grenville carrying the coffin.',
      creator: 'Unknown British printmaker',
      date: '1766',
      source: 'Library of Congress',
    }),
    record('bloody-massacre-1770', 1400, 1631, {
      title: 'File:The bloody massacre perpetrated in King Street Boston on March 5th 1770 by a party of the 29th Regt. LCCN2008661777.jpg',
      alt: 'A colored engraving of a line of red-coated soldiers firing into a crowd in a street, with fallen people in front and buildings behind.',
      caption: 'Paul Revere’s engraving of the shooting in King Street on March 5, 1770. It spread anger, but it did not show the event as it happened.',
      creator: 'Paul Revere, engraver',
      date: '1770',
      source: 'Library of Congress',
    }),
    record('excise-man-1774', 1400, 1940, {
      title: 'File:The Bostonians Paying the Excise-Man, or Tarring & Feathering MET DP827933.jpg',
      alt: 'A print of several men forcing drink from a pot on a man covered in tar and feathers, under a tree with a hanging noose, with a ship behind.',
      caption: 'A British print of 1774, attributed to Philip Dawe, that shows Bostonians as brutes attacking a customs officer with tar and feathers.',
      creator: 'Attributed to Philip Dawe',
      date: '1774',
      source: 'The Metropolitan Museum of Art',
    }),
    record('lexington-doolittle', 1400, 1089, {
      title: 'File:Battle of Lexington, by Ralph Earl and Amos Doolittle, 1775, from the New York Public Library - 510d47d9-7e71-a3d9-e040-e00a18064a99.jpg',
      alt: 'A colored engraving of rows of red-coated troops firing across a village green as men scatter, with a meetinghouse behind.',
      caption: 'The fighting at Lexington on April 19, 1775, from an engraving made that year by Amos Doolittle and Ralph Earl.',
      creator: 'Amos Doolittle and Ralph Earl',
      date: '1775',
      source: 'New York Public Library',
    }),
    record('common-sense-1776', 851, 1536, {
      title: 'File:Common sense; addressed to the inhabitants of America, on the following interesting subjects LCCN2006681076.jpg',
      alt: 'The printed title page of a pamphlet headed Common Sense, addressed to the inhabitants of America.',
      caption: 'The title page of Common Sense, the pamphlet Thomas Paine published in 1776.',
      creator: 'Thomas Paine',
      date: '1776',
      source: 'Library of Congress',
    }),
    record('declaration-trumbull', 1400, 919, {
      title: 'File:Declaration of Independence (1819), by John Trumbull.jpg',
      alt: 'A painting of five men standing before a seated official at a table, presenting a paper, while delegates watch from chairs around the room.',
      caption: 'John Trumbull’s painting of the drafting committee presenting the Declaration to Congress, painted about forty years after the event.',
      creator: 'John Trumbull',
      date: '1819',
      source: 'United States Capitol',
    }),
    record('washington-delaware', 1400, 897, {
      title: 'File:Washington Crossing the Delaware by Emanuel Leutze, MMA-NYC, 1851.jpg',
      alt: 'A painting of George Washington standing in a small boat among rowers, crossing a river full of ice under a pale sky.',
      caption: 'Emanuel Leutze painted Washington crossing the Delaware in 1851, many decades after 1776. It shows how later Americans pictured the night.',
      creator: 'Emanuel Leutze',
      date: '1851',
      source: 'The Metropolitan Museum of Art',
    }),
    record('burgoyne-surrender', 1400, 928, {
      title: 'File:Surrender of General Burgoyne.jpg',
      alt: 'A painting of British officers in red coats before an American general in blue, who gestures toward a white tent, with soldiers, a cannon and a flag around them.',
      caption: 'John Trumbull’s painting of General Burgoyne’s surrender at Saratoga in October 1777, finished in 1821.',
      creator: 'John Trumbull',
      date: '1821',
      source: 'United States Capitol',
    }),
    record('cornwallis-surrender', 1400, 923, {
      title: 'File:Surrender of Lord Cornwallis.jpg',
      alt: 'A painting of mounted and standing officers in two facing lines, with French and American flags and a rider on a white horse in the middle.',
      caption: 'John Trumbull’s painting of the British surrender at Yorktown in 1781, finished in 1820. Cornwallis did not attend and sent another general.',
      creator: 'John Trumbull',
      date: '1820',
      source: 'United States Capitol',
    }),
    record('deverger-soldiers', 1400, 854, {
      title: 'File:Soldiers at the siege of Yorktown (1781), by Jean-Baptiste-Antoine DeVerger.png',
      alt: 'A watercolor of four soldiers in different uniforms standing in a row. The one on the left is Black.',
      caption: 'Soldiers at the siege of Yorktown in 1781, in a watercolor by Jean-Baptiste-Antoine de Verger. The man on the left is a Black soldier of the First Rhode Island Regiment.',
      creator: 'Jean-Baptiste-Antoine de Verger',
      date: '1781',
      source: 'World Digital Library',
    }),
    record('edenton-ladies', 1112, 1536, {
      title: 'File:A society of patriotic ladies, at Edenton in North Carolina LCCN96511606.jpg',
      alt: 'A satirical print of women crowded around a table where one signs a paper, with a child and a dog on the floor.',
      caption: 'A British print of 1775 that mocks the women of Edenton, North Carolina, who pledged to boycott English tea.',
      creator: 'Attributed to Philip Dawe',
      date: '1775',
      source: 'Library of Congress',
    }),
    record('brant-stuart', 1400, 1700, {
      title: 'File:Joseph Brant by Gilbert Stuart 1786.jpg',
      alt: 'A portrait of Joseph Brant wearing a headdress of red feathers, a dark coat, a blue neckcloth and silver ornaments.',
      caption: 'Joseph Brant, the Mohawk leader who fought for Britain, painted by Gilbert Stuart in 1786.',
      creator: 'Gilbert Stuart',
      date: '1786',
      source: 'Wikimedia Commons',
    }),
  ].map((r) => [r.id, r]),
);
