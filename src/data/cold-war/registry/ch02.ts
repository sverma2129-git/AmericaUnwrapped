import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 2.

export const sources: SourceRegistryEntry[] = [
  quote('KW03', 2, {
    text: 'imposes on us, in our own interests, the responsibility of world leadership',
    source: 'NSC-68',
    who: 'National Security Council staff',
    institution: 'The American Yawp Reader',
    date: '1950',
    url: 'https://www.americanyawp.com/reader/25-the-cold-war/nsc-68-1950/',
    locator: 'On the world scene',
    claim: 'The planners called the nation to lead.',
    limits: 'The paper was secret at the time.',
  }),
  quote('KW04', 2, {
    text: 'we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex',
    source: 'Farewell address',
    who: 'President Dwight D. Eisenhower',
    institution: 'National Archives',
    date: 'January 17, 1961',
    url: 'https://www.archives.gov/milestone-documents/president-dwight-d-eisenhowers-farewell-address',
    locator: 'The warning',
    claim: 'Eisenhower warned of the power of arms makers and the military.',
    limits: 'He also backed a strong defense.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  KW03: q('KW03', 1, sources[0]),
  KW04: q('KW04', 2, sources[1]),
  'kw2-1': c(
    'kw2-1',
    3,
    'The American Yawp. The Cold War.',
    'The Cold War',
    'The American Yawp',
    'Stanford University Press, open textbook',
    'North Korea attacked in 1950 and Seoul fell. UN forces under Douglas MacArthur landed at Inchon and drove north. Chinese troops pushed them back, the war stalled, and Truman dismissed MacArthur in April 1951.',
    'A college textbook chapter written by historians.',
    'https://www.americanyawp.com/text/25-the-cold-war/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw2-2': c(
    'kw2-2',
    4,
    'OpenStax. U.S. History, 28.3: The American Dream.',
    'The American Dream',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Eisenhower leaned on nuclear weapons and a plan of massive retaliation. Schools showed children how to take cover. The Soviets launched Sputnik in 1957, and in 1958 Congress passed the National Defense Education Act.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/28-3-the-american-dream',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw2-3': c(
    'kw2-3',
    5,
    'NSC-68, 1950.',
    'NSC-68',
    'The American Yawp Reader',
    'The American Yawp Reader',
    'The paper urged a large buildup and world leadership.',
    'A secret planning paper.',
    'https://www.americanyawp.com/reader/25-the-cold-war/nsc-68-1950/',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'kw2-4': c(
    'kw2-4',
    6,
    'Dwight D. Eisenhower, farewell address, January 17, 1961.',
    'Farewell',
    'National Archives',
    'National Archives',
    'Eisenhower warned of a military and industrial complex.',
    'A presidential speech.',
    'https://www.archives.gov/milestone-documents/president-dwight-d-eisenhowers-farewell-address',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
