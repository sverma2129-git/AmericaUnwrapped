import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 3.

export const sources: SourceRegistryEntry[] = [
  quote('EM05', 3, {
    text: 'the policy known as imperialism is hostile to liberty and tends toward militarism',
    source: 'Platform of the American Anti-Imperialist League',
    who: 'American Anti-Imperialist League',
    institution: 'Internet History Sourcebooks, Fordham University',
    date: '1899',
    url: 'https://sourcebooks.fordham.edu/mod/1899antiimp.asp',
    locator: 'The first resolution',
    claim: 'The league argued empire threatened liberty.',
    limits: 'Members opposed empire for different reasons, some of them racist.',
  }),
  quote('EM06', 3, {
    text: 'there was nothing left for us to do but to take them all',
    source: 'McKinley on the Philippines',
    who: 'President William McKinley',
    institution: 'The American Yawp Reader',
    date: '1903, recalling 1898',
    url: 'https://www.americanyawp.com/reader/19-american-empire/william-mckinley-on-american-expanionism-1903/',
    locator: 'The account of the choice',
    claim: 'McKinley said he saw no alternative to keeping the islands.',
    limits: 'He explained the choice after the fact to a friendly audience.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  EM05: q('EM05', 1, sources[0]),
  EM06: q('EM06', 2, sources[1]),
  'em3-1': c(
    'em3-1',
    3,
    'OpenStax. U.S. History, 22.2: The Spanish American War and Overseas Empire.',
    'The Spanish American War and Overseas Empire',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'In the Treaty of Paris of December 10, 1898, Spain recognized Cuba’s independence, gave up Puerto Rico and Guam, and yielded the Philippines for 20 million dollars. The Senate ratified it on February 6, 1899. The Anti Imperialist League formed in 1898. Its members had varied reasons, including principle, fear of labor competition and racist views.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/22-2-the-spanish-american-war-and-overseas-empire',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em3-2': c(
    'em3-2',
    4,
    'Platform of the American Anti Imperialist League, 1899.',
    'League platform',
    'Internet History Sourcebooks',
    'Modern History Sourcebook',
    'The platform called imperialism hostile to liberty and said governments rest on consent.',
    'A political platform.',
    'https://sourcebooks.fordham.edu/mod/1899antiimp.asp',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'em3-3': c(
    'em3-3',
    5,
    'William McKinley on American Expansionism, 1903.',
    'McKinley’s account',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'McKinley recalled praying for guidance and concluding the islands could not be returned, sold to rivals or left alone.',
    'An account given later.',
    'https://www.americanyawp.com/reader/19-american-empire/william-mckinley-on-american-expanionism-1903/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
