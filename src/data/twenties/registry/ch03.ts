import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('TW05', 3, {
    text: 'Now at last we can begin.',
    source: 'Now We Can Begin',
    who: 'Crystal Eastman',
    institution: 'The American Yawp Reader',
    date: '1920',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/crystal-eastman-now-we-can-begin-1920/',
    locator: 'Opening',
    claim: 'Eastman said the vote was a start and not an end.',
    limits: 'She spoke as a socialist and feminist, not for all women.',
  }),
  quote('TW06', 3, {
    text: 'I wear bobbed hair, the badge of flapperhood.',
    source: 'A Flapper’s Appeal to Parents',
    who: 'Ellen Welles Page',
    institution: 'The American Yawp Reader',
    date: '1922',
    url: 'https://www.americanyawp.com/reader/22-the-new-era/ellen-welles-page-a-flappers-appeal-to-parents-1922/',
    locator: 'Opening',
    claim: 'Page described herself by the style of the flapper.',
    limits: 'She called herself only a semi-flapper.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  TW05: q('TW05', 1, sources[0]),
  TW06: q('TW06', 2, sources[1]),
  'tw3-1': c(
    'tw3-1',
    3,
    'OpenStax. U.S. History, 24.3: A New Generation.',
    'A New Generation',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Flappers wore shorter skirts and bobbed hair, and many drank and smoked. Margaret Sanger campaigned for birth control. The Sheppard-Towner Act of 1921 funded baby clinics, and Alice Paul proposed an Equal Rights Amendment in 1923. More women worked for pay but usually earned less. Writers such as Fitzgerald, Hemingway and Sinclair Lewis were called the Lost Generation.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/24-3-a-new-generation',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw3-2': c(
    'tw3-2',
    4,
    'Crystal Eastman, Now We Can Begin, 1920.',
    'Now We Can Begin',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Eastman said women wanted freedom, including work of their choosing and reward for home work.',
    'An essay.',
    'https://www.americanyawp.com/reader/22-the-new-era/crystal-eastman-now-we-can-begin-1920/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'tw3-3': c(
    'tw3-3',
    5,
    'Ellen Welles Page, A Flapper’s Appeal to Parents, 1922.',
    'A flapper’s appeal',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'Page asked the older generation to see the good in young people.',
    'A magazine article.',
    'https://www.americanyawp.com/reader/22-the-new-era/ellen-welles-page-a-flappers-appeal-to-parents-1922/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
