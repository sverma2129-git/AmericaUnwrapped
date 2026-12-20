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
    claim: 'A machine politician’s own defense of what he called honest graft. He said he did not take dishonest graft, such as blackmailing gamblers and saloonkeepers. His example of honest graft: when tipped off that the city would lay out a new park, he bought the land first and later sold it at a profit.',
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
  'ga5-2': c('ga5-2', 4, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'A 1903 account of a day in the life of Tammany ward boss George Washington Plunkitt: woken at 2 a.m. to bail out a saloonkeeper, at 6 a.m. for a fire, after which he found lodging for the families burned out, then court to free constituents, jobs for four unemployed men, an Italian funeral, a church social and a Jewish wedding, home at midnight. Machine public works included water, sewer and gas lines, schools, hospitals, police and fire departments, Central Park and the Brooklyn Bridge. Many immigrants were still trapped in crowded slums. New York’s Tammany Hall machine helped immigrants with jobs, bail and housing. Under Boss Tweed it was also corrupt, and its building projects also paid for roads, parks, schools and the Brooklyn Bridge.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-3': c('ga5-3', 5, 'Project Gutenberg. How the Other Half Lives.', 'How the Other Half Lives', 'Jacob A. Riis', 'Project Gutenberg', 'In 1890 Riis described crowded New York tenements. He argued that comfortable readers did not know, or care, how the poor lived.', 'The book is a reformer’s account.', RIIS),
  'ga5-4': c('ga5-4', 6, 'OpenStax. U.S. History, 18.3: Building Industrial America on the Backs of Labor.', 'Building Industrial America on the Backs of Labor', 'OpenStax, Rice University', 'U.S. History, open textbook', 'Besides factory work, women worked in clerical jobs as bookkeepers and secretaries, and as salesclerks. Women were paid less than men.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/18-3-building-industrial-america-on-the-backs-of-labor', 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-5': c('ga5-5', 7, 'OpenStax. U.S. History, 18.4: A New American Consumer Culture.', 'A New American Consumer Culture', 'OpenStax, Rice University', 'U.S. History, open textbook', 'Shoppers could take a train to department stores such as Macy’s in New York, Gimbel’s in Philadelphia and Marshall Field’s in Chicago. Chain stores such as A&P and Woolworth’s opened in the 1870s. Montgomery Ward started the first big mail-order business in 1872, and Sears followed in 1886; Sears sent out over 300,000 catalogs a year by 1897. By 1900 businesses spent almost $100 million a year on advertising. A middle class slowly emerged by the end of the century, and buying on credit let more people shop, though it led many into debt.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/18-4-a-new-american-consumer-culture', 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-6': c('ga5-6', 8, 'OpenStax. U.S. History, 19.3: Relief from the Chaos of Urban Life.', 'Relief from the Chaos of Urban Life', 'OpenStax, Rice University', 'U.S. History, open textbook', 'The first of Coney Island’s amusement parks opened in 1895. Vaudeville shows offered singing, dancing, comedy, animals and magic, and the first nickelodeon opened in Pittsburgh in 1905. The Cincinnati Red Stockings became the first professional baseball team in 1869, the National League formed in 1876, and a day at a game could cost less than a dollar.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/19-3-relief-from-the-chaos-of-urban-life', 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-7': c('ga5-7', 9, 'National Archives. Morrill Act (1862).', 'Morrill Act', 'National Archives', 'National Archives, Milestone Documents', 'The Morrill Act of July 2, 1862, let states start public colleges paid for with federal land grants, and over 10 million acres of those grants were taken from tribal lands. The colleges opened higher education to thousands of farmers and working people. The Second Morrill Act of 1890 required states to open separate land-grant schools for Black students or admit students without regard to race, and it led to several historically Black colleges, including Alabama A&M, Prairie View A&M and Tuskegee.', 'An archive summary.', 'https://www.archives.gov/milestone-documents/morrill-act'),
  'ga5-8': c('ga5-8', 10, 'Encyclopaedia Britannica. Vassar College.', 'Vassar College', 'Encyclopaedia Britannica', 'britannica.com', 'Vassar was founded in 1861 and opened in 1865 as a college for women, to give them an education that had been open only to men.', 'A reference entry.', 'https://www.britannica.com/topic/Vassar-College', 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga5-9': c('ga5-9', 11, 'OpenStax. U.S. History, 19.1: Urbanization and Its Challenges.', 'Urbanization and Its Challenges', 'OpenStax, Rice University', 'U.S. History, open textbook', 'Electric lights let factories run day and night, and workers on twelve-hour shifts had to live close to them. Frank Sprague invented the electric trolley in 1887; New York had elevated trains from 1868, and Boston opened a subway in 1897. The ten-story Home Insurance Building in Chicago, finished in 1885, was the first skyscraper, and the first electric elevator was installed in 1889. Working-class families lived in crowded tenements with poor air, plumbing and sanitation; typhoid and cholera were common. A family of six had at best a two-bedroom tenement, Manhattan had nearly 50,000 tenement houses by one 1900 estimate, and parts of the Lower East Side held as many as 800 people per acre. Jacob Riis, a Danish immigrant and police reporter, photographed the slums using explosive flash chemicals; he blamed landlords and weak laws, and his work led to new state laws on tenements. In the 1890s Jane Addams in Chicago and Lillian Wald in New York led the settlement house movement, offering child care, evening classes and libraries to working-class women.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/19-1-urbanization-and-its-challenges', 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-1': c('ga6-1', 4, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'In 1886 the editor Henry Grady said in New York that the South of slavery and secession was dead. White Southern leaders promoted industry, but they also passed laws that took away Black voting rights and segregated public life.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-2': c('ga6-2', 5, 'Equal Justice Initiative. Lynching in America.', 'Lynching in America: Confronting the Legacy of Racial Terror', 'Equal Justice Initiative', 'eji.org', 'Researchers documented more than 4,400 racial terror lynchings of Black Americans between Reconstruction and World War II, including 4,075 in twelve Southern states from 1877 to 1950.', 'A research report. It counts only lynchings it could document, so the true number is likely higher.', 'https://eji.org/reports/lynching-in-america/', 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-3': c('ga6-3', 6, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Ida B. Wells lost three friends to a Memphis lynch mob in 1892. That year she published Southern Horrors, which documented lynching and challenged the excuses for it.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-4': c('ga6-4', 7, 'National Archives. Plessy v. Ferguson.', 'Plessy v. Ferguson', 'National Archives', 'National Archives, Milestone Documents', 'In 1896 the Supreme Court upheld a Louisiana law requiring separate railway cars. Only Justice Harlan dissented. The ruling came after the Civil Rights Act of 1875 had been struck down.', 'An archive summary.', PLESSYNARA),
  'ga6-5': c('ga6-5', 8, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'In North Carolina, Populists and Republicans joined forces, called Fusion, and won big in 1896. White Democrats formed Red Shirt groups and ran a white supremacy campaign in 1898 that took back the state government. In Wilmington, where Fusionists ran the city, 457 white Democrats signed a White Declaration of Independence and ordered the editor of the Black daily paper to leave; a mob burned the newspaper office, destroyed homes and businesses, and hundreds of Black residents fled. Leading Fusionists were put on trains out of the state, and the mob swore in its own replacements, a full coup. In 1898 in Wilmington, North Carolina, armed Red Shirts attacked the Black neighborhood, killing dozens, and forced the elected city leaders to resign at gunpoint.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-6': c('ga6-6', 9, 'Fordham University. Speech at the Atlanta Exposition.', 'Speech at the Atlanta Exposition', 'Fordham University, Internet Modern History Sourcebook', 'Internet Modern History Sourcebook', 'In 1895 Booker T. Washington was the only African American invited to speak at the Cotton States Exposition in Atlanta. The speech is often called the Atlanta Compromise, and historians disagree about it.', 'The editor’s note introducing a source.', WASHINGTON),
  'ga6-7': c('ga6-7', 10, 'The American Yawp. Life in Industrial America.', 'Life in Industrial America', 'The American Yawp', 'Stanford University Press, open textbook', 'Grady imagined an alliance of northern money and southern labor, with industry and more varied farming. The war had destroyed property and political power, and four million enslaved people had become free. White mobs murdered roughly five thousand African Americans between the 1880s and the 1950s. Lynchings could become public spectacles: in 1899 special trains brought about four thousand people from Atlanta to Newnan, Georgia, to watch a mob torture and burn Sam Hose. Lynchings were most frequent in the Cotton Belt, where most Black southerners worked as tenant farmers and field hands; Mississippi mobs killed over five hundred people from 1880 to 1930 and Georgia mobs more than four hundred. The Tuskegee Institute and the NAACP kept lists of lynchings; the Dyer anti-lynching bill of 1918 never passed. Separate coach laws began in Tennessee in the 1880s, and soon schools, stores, theaters, restaurants and bathrooms were segregated. From about 1890 to 1908 southern states passed literacy tests, which could be judged unfairly, and poll taxes, which hit poor white and Black voters, denying Black men the vote the Fifteenth Amendment promised. The Lost Cause glorified the Confederacy, claimed secession had little to do with slavery, and led to Confederate monuments across the South. Henry Grady edited the Atlanta Constitution. New South boosters wanted industry, railroads and northern investment, but economically and socially the New South stayed much like the old. After Reconstruction, white Southerners took back state governments and used that power to take away Black voting rights and pass Jim Crow laws segregating schools, transportation, jobs and public places. Lynching was murder by a mob outside the law; at its height in the late 1890s, two to three Black Americans were lynched every week, sometimes before thousands of spectators. Ida B. Wells, born in the last years of slavery, exposed the myth used to excuse lynching.', 'A college textbook summary.', YAWP18, 'SCHOLARLY_SECONDARY_SOURCE'),
  'ga6-8': c('ga6-8', 11, 'National Archives. Plessy v. Ferguson (1896).', 'Plessy v. Ferguson (1896)', 'National Archives', 'Milestone Documents', 'Louisiana passed its Separate Car Law in 1890 over protests from the Black community of New Orleans and despite 16 Black legislators. Systematic segregation under state law did not end until Brown v. Board of Education and the civil rights acts of the 1950s and 1960s. In 1891 young Black men in New Orleans formed a citizens’ committee to test Louisiana’s Separate Car Law. On June 7, 1892, Homer Plessy sat in a white car, was challenged by the conductor and was arrested. Justice Henry Brown’s majority opinion held that separation did not mark Black Americans as inferior.', 'An archival summary.', PLESSYNARA),
  'ga5-10': c('ga5-10', 12, 'OpenStax. U.S. History, 19.4: Change Reflected in Thought and Writing.', 'Change Reflected in Thought and Writing', 'OpenStax, Rice University', 'U.S. History, open textbook', 'Writers and artists embraced realism. George Bellows, Edward Hopper and Robert Henri formed the Ashcan School, which painted working-class city life, slums, tenements and working-class leisure. Stephen Crane wrote stark stories of slum life. Mark Twain mocked the rags-to-riches stories of Horatio Alger. Edward Bellamy’s 1888 novel Looking Backward, 2000-1887 pictured a peaceful America in 2000 that had moved from capitalism to socialism. Among late nineteenth-century books, only Uncle Tom’s Cabin and Ben-Hur sold more, and Eugene Debs later said it influenced him to adopt socialism.', 'A college textbook summary.', 'https://openstax.org/books/us-history/pages/19-4-change-reflected-in-thought-and-writing', 'SCHOLARLY_SECONDARY_SOURCE'),
};
