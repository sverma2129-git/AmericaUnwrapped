import { ChapterCitation, SourceRegistryEntry } from '@/types/vietnam';
import { c, q, quote } from './helpers';

// The Gilded Age, Chapters 5 and 6.

const PLESSY = 'https://www.law.cornell.edu/supremecourt/text/163/537';
const PLESSYNARA = 'https://www.archives.gov/milestone-documents/plessy-v-ferguson';
const PLUNKITT = 'https://www.gutenberg.org/cache/epub/2810/pg2810.txt';
const RIIS = 'https://www.gutenberg.org/cache/epub/45502/pg45502.txt';
const WASHINGTON = 'https://sourcebooks.fordham.edu/halsall/mod/1895washington-atlanta.asp';
const YAWP18 = 'https://www.americanyawp.com/text/18-industrial-america';

export const sources: SourceRegistryEntry[] = [
  quote('GA06', 5, {
    text: 'one half of the world does not know how the other half lives',
    source: 'How the Other Half Lives',
    who: 'Jacob A. Riis',
    institution: 'Project Gutenberg',
    date: '1890',
    url: RIIS,
    locator: 'Introduction',
    claim: 'A reformer’s claim that comfortable New Yorkers did not know how tenement families lived.',
    limits: 'Riis was a reporter with a message, and he used the stereotypes of his day.',
  }),
  quote('GA07', 5, {
    text: 'I seen my opportunities and I took ’em.',
    source: 'Plunkitt of Tammany Hall',
    who: 'George Washington Plunkitt',
    institution: 'Project Gutenberg',
    date: '1905',
    url: PLUNKITT,
    locator: 'Chapter 1',
    claim: 'A machine politician’s own defense of what he called honest graft.',
    limits: 'Plunkitt was defending himself. His account was recorded by a reporter.',
  }),
  quote('GA08', 6, {
    text: 'In all things that are purely social we can be as separate as the fingers, yet one as the hand in all things essential to mutual progress.',
    source: 'Speech at the Atlanta Exposition',
    who: 'Booker T. Washington',
    institution: 'Fordham University, Internet Modern History Sourcebook',
    date: 'September 18, 1895',
    url: WASHINGTON,
    locator: 'Closing passage',
    claim: 'Washington offered white Southerners a bargain: social separation in return for economic cooperation.',
    limits: 'Other Black leaders, including W. E. B. Du Bois, later criticized this bargain.',
  }),
  quote('GA09', 6, {
    text: 'Our constitution is color-blind, and neither knows nor tolerates classes among citizens.',
    source: 'Plessy v. Ferguson, dissent',
    who: 'Justice John Marshall Harlan',
    institution: 'Legal Information Institute',
    date: 'May 18, 1896',
    url: PLESSY,
    locator: 'Dissenting opinion',
    claim: 'The lone dissent in the case that allowed segregation under the law.',
    limits: 'It was a dissent. It did not become law until the Court changed course decades later.',
  }),
  quote('GA10', 6, {
    text: 'equal but separate accommodations for the white and colored races',
    source: 'Louisiana Separate Car Act, quoted in Plessy v. Ferguson',
    who: 'State of Louisiana',
    institution: 'National Archives',
    date: '1890',
    url: PLESSYNARA,
    locator: 'Introduction',
    claim: 'The Louisiana law the Court upheld in 1896.',
    limits: 'The law said accommodations were equal. In practice they were not.',
  }),
];

export const citations: Record<string, ChapterCitation> = {
  GA06: q('GA06', 1, sources[0]),
  GA07: q('GA07', 2, sources[1]),
  GA08: q('GA08', 1, sources[2]),
  GA09: q('GA09', 2, sources[3]),
  GA10: q('GA10', 3, sources[4]),
  'ga5-1': c('ga5-1', 3, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'The urban population grew sevenfold in the half century after the Civil War, and by 1920 a majority of Americans lived in cities. Chicago grew to 1.7 million people by 1900.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-2': c('ga5-2', 4, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'New York’s Tammany Hall machine helped immigrants with jobs, bail and housing. Under Boss Tweed it was also corrupt, and its building projects also paid for roads, parks, schools and the Brooklyn Bridge.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-3': c('ga5-3', 5, 'Project Gutenberg. How the Other Half Lives.', 'How the Other Half Lives', 'Jacob A. Riis', 'Project Gutenberg', 'In 1890 Riis described crowded New York tenements. He argued that comfortable readers did not know, or care, how the poor lived.', 'The book is a reformer’s account.', RIIS),
  'ga6-1': c('ga6-1', 4, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1886 the editor Henry Grady said in New York that the South of slavery and secession was dead. White Southern leaders promoted industry, but they also passed laws that took away Black voting rights and segregated public life.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-2': c('ga6-2', 5, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'White mobs killed about 5,000 Black Americans by lynching between the 1880s and the 1950s. At the height, in the late 1890s, two to three people were lynched each week.', 'A college textbook summary. This is a rough count.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-3': c('ga6-3', 6, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Ida B. Wells lost three friends to a Memphis lynch mob in 1892. That year she published Southern Horrors, which documented lynching and challenged the excuses for it.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-4': c('ga6-4', 7, 'National Archives. Plessy v. Ferguson.', 'Plessy v. Ferguson', 'National Archives', 'National Archives, Milestone Documents', 'In 1896 the Supreme Court upheld a Louisiana law requiring separate railway cars. Only Justice Harlan dissented. The ruling came after the Civil Rights Act of 1875 had been struck down.', 'An archive summary.', PLESSYNARA),
  'ga6-5': c('ga6-5', 8, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1898 in Wilmington, North Carolina, armed Red Shirts attacked the Black neighborhood, killing dozens, and forced the elected city leaders to resign at gunpoint.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-6': c('ga6-6', 9, 'Fordham University. Speech at the Atlanta Exposition.', 'Speech at the Atlanta Exposition', 'Fordham University, Internet Modern History Sourcebook', 'Internet Modern History Sourcebook', 'In 1895 Booker T. Washington was the only African American invited to speak at the Cotton States Exposition in Atlanta. The speech is often called the Atlanta Compromise, and historians disagree about it.', 'The editor’s note introducing a source.', WASHINGTON),
};
