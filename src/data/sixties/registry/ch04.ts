import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// Chapter 4.

export const sources: SourceRegistryEntry[] = [
  quote('SX06', 4, {
    text: 'every defendant stands equal before the law',
    source: 'Gideon v. Wainwright',
    who: 'The Supreme Court',
    institution: 'Legal Information Institute, Cornell Law School',
    date: '1963',
    url: 'https://www.law.cornell.edu/supremecourt/text/372/335',
    locator: 'Opinion of the Court',
    claim: 'The Court linked fair trials to lawyers for the poor.',
    limits: 'It concerned felony trials.',
  }),
  quote('SX10', 4, {
    text: 'Extremism in the defense of liberty is no vice',
    source: 'Acceptance speech',
    who: 'Senator Barry Goldwater',
    institution: 'The American Yawp Reader',
    date: '1964',
    url: 'https://www.americanyawp.com/reader/27-the-sixties/barry-goldwater-republican-nomination-acceptance-speech-1964/',
    locator: 'On liberty',
    claim: 'Goldwater defended strong conservative views.',
    limits: 'He lost the election.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  SX06: q('SX06', 1, sources[0]),
  SX10: q('SX10', 2, sources[1]),
  'sx4-1': c(
    'sx4-1',
    3,
    'OpenStax. U.S. History, 29.2: Lyndon Johnson and the Great Society.',
    'Lyndon Johnson and the Great Society',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'The war on poverty included the Economic Opportunity Act of 1964 and job programs. The 1965 school act gave federal money to schools. Medicare paid medical costs for people over 65. The 1965 immigration act ended quotas favoring northern Europe.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/29-2-lyndon-johnson-and-the-great-society',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx4-2': c(
    'sx4-2',
    4,
    'OpenStax. U.S. History, 30.2: Coming Apart, Coming Together.',
    'Coming Apart, Coming Together',
    'OpenStax, Rice University',
    'U.S. History, open textbook',
    'Goldwater lost in 1964, yet his rejection of New Deal programs and support for states’ rights proved popular in the Deep South.',
    'A college textbook summary.',
    'https://openstax.org/books/us-history/pages/30-2-coming-apart-coming-together',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx4-3': c(
    'sx4-3',
    5,
    'Gideon v. Wainwright, 372 U.S. 335, 1963.',
    'Gideon',
    'Legal Information Institute',
    'Legal Information Institute, Cornell Law School',
    'The Court held that poor defendants in serious cases need lawyers.',
    'A court ruling.',
    'https://www.law.cornell.edu/supremecourt/text/372/335',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
  'sx4-4': c(
    'sx4-4',
    6,
    'Miranda v. Arizona, 1966.',
    'Miranda',
    'Legal Information Institute',
    'Legal Information Institute, Cornell Law School',
    'The Court required warnings before police questioning.',
    'A court ruling.',
    'https://www.law.cornell.edu/supremecourt/text/384/436',
    'SCHOLARLY_SECONDARY_SOURCE',
  ),
};
