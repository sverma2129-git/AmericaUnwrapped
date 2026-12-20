import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 7.

export const sources: SourceRegistryEntry[] = [
  quote('GW15', 7, {
    text: 'It was sure pitiful to see them die.',
    source: 'Letter to a school friend',
    who: 'Lutiant Van Wert, a volunteer nurse',
    institution: 'The American Yawp Reader',
    date: '1918',
    url: 'https://www.americanyawp.com/reader/21-world-war-i/lutiant-van-wert-describes-the-1918-flu-pandemic-1918/',
    locator: 'Middle of the letter',
    claim: 'A young Native American nurse described soldiers dying of flu.',
    limits: 'It is one person’s experience in one place.',
  }),
  quote('GW16', 7, {
    text: 'We are returning from war!',
    source: 'Returning Soldiers',
    who: 'W. E. B. Du Bois',
    institution: 'The American Yawp Reader',
    date: 'May 1919',
    url: 'https://www.americanyawp.com/reader/21-world-war-i/w-e-b-dubois-returning-soldiers-may-1919/',
    locator: 'Opening line',
    claim: 'Du Bois urged Black veterans to carry the fight for democracy home.',
    limits: 'An editorial meant to rouse its readers.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GW15: q('GW15', 1, sources[0]),
  GW16: q('GW16', 2, sources[1]),
  'gw7-1': c(
    'gw7-1',
    3,
    'OpenStax. U.S. History, 23.5: Demobilization and Its Difficult Aftermath.',
    'Demobilization and Its Difficult Aftermath',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'About 675,000 Americans died of influenza. Prices nearly doubled from 1916 to the end of 1919, and more than four million workers struck in 1919. In the Red Summer, riots killed over 250 people, including in Chicago. Bombings fed a Red Scare, and Palmer raids in late 1919 and after arrested thousands. In 1920 Warren Harding promised a return to normalcy and won.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/23-5-demobilization-and-its-difficult-aftermath',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw7-2': c(
    'gw7-2',
    4,
    'Lutiant Van Wert describes the 1918 flu pandemic.',
    'Van Wert’s letter',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Van Wert nursed sick soldiers in twelve-hour shifts and watched several die.',
    'A personal letter.',
    'https://www.americanyawp.com/reader/21-world-war-i/lutiant-van-wert-describes-the-1918-flu-pandemic-1918/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'gw7-3': c(
    'gw7-3',
    5,
    'W. E. B. Du Bois, Returning Soldiers, May 1919.',
    'Returning Soldiers',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Du Bois said Black soldiers had fought for democracy and must now fight lynching and loss of the vote at home.',
    'An editorial.',
    'https://www.americanyawp.com/reader/21-world-war-i/w-e-b-dubois-returning-soldiers-may-1919/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
