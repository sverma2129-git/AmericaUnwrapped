/**
 * The Progressive Era test review: every term a class test is likely to ask
 * about, in time order, with the president each law belongs to. Facts come from
 * the sources listed in REVIEW_SOURCES (OpenStax U.S. History chapter 21, The
 * American Yawp chapters 16–18 and 20, Britannica and the House history office).
 */

export type ReviewKind = 'person' | 'law' | 'book' | 'group' | 'event' | 'idea' | 'amendment' | 'case';
export type ReviewPresident = 'Roosevelt' | 'Taft' | 'Wilson';

export interface ReviewEntry {
  term: string;
  kind: ReviewKind;
  /** The year or years to remember. */
  year?: string;
  /** The president a law or program belongs to. */
  president?: ReviewPresident;
  /** For a book: who wrote it. */
  author?: string;
  /** One or two plain sentences: what it was and why it mattered. */
  line: string;
}

export interface ReviewPeriod {
  id: string;
  title: string;
  years: string;
  /** The big picture for this stretch of time, in two or three sentences. */
  intro: string;
  entries: ReviewEntry[];
}

export const REVIEW_PERIODS: ReviewPeriod[] = [
  {
    id: 'problems',
    title: 'The problems Progressives wanted to fix',
    years: '1870s–1900',
    intro:
      'A few huge companies, called trusts, came to control oil, steel, meat and the railroads. They used rebates and price-fixing to crush smaller rivals. Workers put in 12-hour days, children worked in mills, immigrants crowded into city slums, and party bosses ran many city governments.',
    entries: [
      { term: 'Laissez-faire', kind: 'idea', line: 'The belief that government should leave business alone, a hands-off policy. Business leaders used it to fight regulation. Progressives rejected it.' },
      { term: 'Social Darwinism', kind: 'idea', line: 'Herbert Spencer applied survival of the fittest to society. Defenders of the rich used it to argue that helping the poor went against nature.' },
      { term: 'Trust', kind: 'idea', line: 'A combination of companies that controls a whole industry, like Rockefeller’s Standard Oil. Breaking them up earned Roosevelt the nickname trust buster.' },
      { term: 'Interstate Commerce Act and the ICC', kind: 'law', year: '1887', line: 'Created the Interstate Commerce Commission to regulate railroads. It was weak until the Elkins, Hepburn and Mann-Elkins Acts gave it more power.' },
      { term: 'Sherman Antitrust Act', kind: 'law', year: '1890', line: 'Banned trusts that restrained trade. Its wording was vague, and courts often used it against labor unions instead of big business.' },
      { term: 'A Century of Dishonor', kind: 'book', author: 'Helen Hunt Jackson', year: '1881', line: 'A history of how the United States broke its promises to Native Americans. Her novel Ramona (1884) carried the same message.' },
      { term: 'How the Other Half Lives', kind: 'book', author: 'Jacob Riis', year: '1890', line: 'Photographs and reporting on New York City tenements. Riis used the camera to show how the poor lived.' },
      { term: 'Wealth Against Commonwealth', kind: 'book', author: 'Henry Demarest Lloyd', year: '1894', line: 'An attack on Standard Oil and monopoly. It came before Ida Tarbell’s articles and was a model for muckraking.' },
    ],
  },
  {
    id: 'movement',
    title: 'Who the Progressives were and what they wanted',
    years: 'About 1890–1920',
    intro:
      'Progressives were mostly middle-class, educated city people: reformers, social workers, ministers, writers, professionals and many women. They believed government, with the help of experts, should fix the problems of industrial life. Their goals were to end corruption, control big business, protect workers and consumers, and give voters more power.',
    entries: [
      { term: 'Progressive movement', kind: 'idea', year: 'About 1890–1920', line: 'A wide reform movement that worked at the city, state and national levels. Its leaders included Roosevelt, Taft, Wilson and Robert La Follette.' },
      { term: 'Muckrakers', kind: 'group', year: 'Named 1906', line: 'Journalists who exposed corruption and abuse in business and politics. Roosevelt gave them the name, after a character who only looks down at the muck.' },
      { term: 'Ida Tarbell', kind: 'person', line: 'Muckraker who exposed how Rockefeller built Standard Oil. The best-known woman muckraker.' },
      { term: 'The Shame of the Cities', kind: 'book', author: 'Lincoln Steffens', year: '1904', line: 'Exposed corruption and political machines in city governments.' },
      { term: 'The Octopus', kind: 'book', author: 'Frank Norris', year: '1901', line: 'A novel about California wheat farmers fighting the railroad that controlled their lives.' },
      { term: 'The Jungle', kind: 'book', author: 'Upton Sinclair', year: '1906', line: 'A novel about Chicago meatpacking. Readers were sickened by the filthy plants, and Congress passed the 1906 food laws.' },
      { term: 'Hull House', kind: 'group', year: '1889', line: 'Jane Addams and Ellen Gates Starr opened this settlement house in Chicago. It helped immigrant families with classes, child care and services.' },
      { term: 'Jane Addams', kind: 'person', line: 'Founder of Hull House and the best-known settlement house leader.' },
      { term: 'Social gospel', kind: 'idea', line: 'A Protestant movement that said Christians must fix the problems of society, like poverty and slums, not just save souls.' },
      { term: 'Walter Rauschenbusch', kind: 'person', line: 'Baptist minister in New York’s Hell’s Kitchen and a leading voice of the social gospel.' },
      { term: 'In His Steps', kind: 'book', author: 'Charles Sheldon', year: '1896', line: 'A best-selling social gospel novel in which a minister and his town ask what Jesus would do about the poor.' },
      { term: 'John A. Ryan', kind: 'person', line: 'Catholic priest who argued for social justice, including a living wage for workers.' },
      { term: 'The Theory of the Leisure Class', kind: 'book', author: 'Thorstein Veblen', year: '1899', line: 'Veblen was an economist who mocked the rich for conspicuous consumption, spending money to show off.' },
      { term: 'Women and Economics', kind: 'book', author: 'Charlotte Perkins Gilman', year: '1898', line: 'Argued that women needed economic independence and that the old roles for women were outdated.' },
      { term: 'The Promise of American Life', kind: 'book', author: 'Herbert Croly', year: '1909', line: 'Argued for a strong national government to control the trusts. It shaped Roosevelt’s New Nationalism. Croly later founded The New Republic magazine.' },
      { term: 'Drift and Mastery', kind: 'book', author: 'Walter Lippmann', year: '1914', line: 'Lippmann, a young journalist, argued that planning and science could master the problems of modern life.' },
      { term: 'An Economic Interpretation of the Constitution', kind: 'book', author: 'Charles Beard', year: '1913', line: 'Beard, a historian, argued that the framers wrote the Constitution partly to protect their own money and property.' },
      { term: 'The Uprooted', kind: 'book', author: 'Oscar Handlin', year: '1951', line: 'A later history of how immigrants adjusted to life in America. It won a Pulitzer Prize. Handlin was a historian, not a muckraker.' },
    ],
  },
  {
    id: 'cities-states',
    title: 'Reform in cities and states',
    years: '1890s–1910s',
    intro:
      'Progressives started close to home. They took power away from party bosses, gave voters new tools to make laws themselves, and passed state laws to protect workers.',
    entries: [
      { term: 'Commission government', kind: 'idea', year: '1900', line: 'After a hurricane wrecked Galveston, Texas, the city was run by a small group of elected experts instead of a mayor and a machine.' },
      { term: 'City manager', kind: 'idea', year: '1908', line: 'Voters elect a council, which hires a trained manager to run the city day to day. Staunton, Virginia, was first.' },
      { term: 'Secret (Australian) ballot', kind: 'idea', line: 'Voting in private on a government-printed ballot, so bosses could not see or buy your vote.' },
      { term: 'Direct primary', kind: 'idea', year: '1904', line: 'Voters, not party bosses, choose the party’s candidates. Wisconsin led the way under La Follette.' },
      { term: 'Initiative', kind: 'idea', line: 'Citizens sign a petition to put a proposed law on the ballot when the legislature won’t act.' },
      { term: 'Referendum', kind: 'idea', year: '1898', line: 'Voters accept or reject a law at the ballot box. South Dakota was first to adopt the initiative and referendum.' },
      { term: 'Recall', kind: 'idea', line: 'Voters sign a petition and hold a special vote to remove an official from office before the term ends.' },
      { term: 'Robert La Follette', kind: 'person', year: 'Governor 1901–1906', line: 'Fighting Bob, the reform governor of Wisconsin and later a senator. His Wisconsin Idea used university experts to write laws.' },
      { term: 'Triangle Shirtwaist fire', kind: 'event', year: '1911', line: '146 garment workers, mostly young immigrant women, died in a New York factory with locked doors. New York then passed factory safety laws.' },
      { term: 'Muller v. Oregon', kind: 'case', year: '1908', line: 'The Supreme Court upheld an Oregon law limiting women’s work hours. Louis Brandeis argued the case with facts about workers’ health.' },
      { term: 'Louis Brandeis', kind: 'person', line: 'Reform lawyer who attacked big business and helped shape Wilson’s New Freedom. In 1916 he became the first Jewish Supreme Court justice.' },
    ],
  },
  {
    id: 'groups',
    title: 'Women, workers and Black Americans organize',
    years: '1874–1920',
    intro:
      'Groups left out of power built their own organizations. Women pushed for temperance and the vote, workers built unions, and Black leaders fought segregation.',
    entries: [
      { term: 'Woman’s Christian Temperance Union (WCTU)', kind: 'group', year: '1874', line: 'Women fighting drunkenness and the harm it did to families. Under Frances Willard (1879–1898) it became the largest women’s group in the country and also backed suffrage.' },
      { term: 'Anti-Saloon League', kind: 'group', year: '1893', line: 'A group with one goal: close saloons by law. It led the push for the 18th Amendment.' },
      { term: 'National American Woman Suffrage Association (NAWSA)', kind: 'group', year: '1890', line: 'The largest suffrage group. It worked state by state and later for a national amendment.' },
      { term: 'Anna Howard Shaw', kind: 'person', line: 'Minister and doctor who served as NAWSA president from 1904 to 1915.' },
      { term: 'Carrie Chapman Catt', kind: 'person', line: 'NAWSA leader who made the vote the group’s top goal and used careful, organized campaigns to win it.' },
      { term: 'Alice Paul', kind: 'person', line: 'Led the more militant National Woman’s Party. Her Silent Sentinels picketed the White House, and when jailed, went on hunger strike.' },
      { term: 'Where women voted first', kind: 'idea', line: 'In the West. By 1900, Wyoming, Colorado, Utah and Idaho let women vote.' },
      { term: 'Women’s Trade Union League', kind: 'group', year: '1903', line: 'Working women and wealthier reformers together. It organized women workers and campaigned for the vote.' },
      { term: 'IWW (the Wobblies)', kind: 'group', year: '1905', line: 'The Industrial Workers of the World, a radical union for all workers, skilled or not. It backed the general strike.' },
      { term: 'Big Bill Haywood', kind: 'person', line: 'William Haywood, a labor leader known as Big Bill, helped found the IWW.' },
      { term: 'Eugene Debs', kind: 'person', line: 'Leader of the Socialist Party of America. He ran for president five times and won about 900,000 votes in 1912.' },
      { term: 'W. E. B. Du Bois', kind: 'person', line: 'Wrote The Souls of Black Folk (1903), led the Niagara Movement (1905) and helped found the NAACP (1909). He demanded full rights now.' },
      { term: 'National Urban League', kind: 'group', year: '1911', line: 'Helped Black Americans moving from the South to Northern cities find jobs and housing.' },
    ],
  },
  {
    id: 'roosevelt',
    title: 'Theodore Roosevelt’s Square Deal',
    years: '1901–1909',
    intro:
      'Roosevelt became president when McKinley was shot in 1901. He had been assistant secretary of the Navy, governor of New York and vice president. He called his program the Square Deal: fair treatment for business, workers and consumers. He went after bad trusts, refereed a giant strike, and protected land.',
    entries: [
      { term: 'Square Deal', kind: 'idea', president: 'Roosevelt', line: 'Roosevelt’s program. Remember the three Cs: control of corporations, consumer protection and conservation.' },
      { term: 'Anthracite coal strike', kind: 'event', year: '1902', president: 'Roosevelt', line: 'Coal miners led by John Mitchell struck. Roosevelt brought both sides to the White House, the first president to step in on the workers’ side, and they got higher pay and shorter hours.' },
      { term: 'Northern Securities case', kind: 'case', year: '1904', president: 'Roosevelt', line: 'Roosevelt sued J. P. Morgan’s railroad trust under the Sherman Act. The Supreme Court ordered it broken up. This made him the trust buster.' },
      { term: 'Elkins Act', kind: 'law', year: '1903', president: 'Roosevelt', line: 'Made railroad rebates illegal.' },
      { term: 'Hepburn Act', kind: 'law', year: '1906', president: 'Roosevelt', line: 'Let the ICC set reasonable railroad rates.' },
      { term: 'Meat Inspection Act', kind: 'law', year: '1906', president: 'Roosevelt', line: 'Federal inspectors checked meat. Passed after The Jungle.' },
      { term: 'Pure Food and Drug Act', kind: 'law', year: '1906', president: 'Roosevelt', line: 'Banned unsafe and falsely labeled food and medicine.' },
      { term: 'Newlands Reclamation Act', kind: 'law', year: '1902', president: 'Roosevelt', line: 'Paid for dams and irrigation in the dry West. Water users repaid the costs.' },
      { term: 'Conservation', kind: 'idea', president: 'Roosevelt', line: 'Using natural resources wisely. Roosevelt and Gifford Pinchot, head of the new Forest Service, protected about 230 million acres.' },
    ],
  },
  {
    id: 'taft',
    title: 'Taft’s troubled term',
    years: '1909–1913',
    intro:
      'Taft was Roosevelt’s chosen successor. He brought more antitrust suits than Roosevelt and backed key reforms, but a tariff fight and a quarrel over public land split the Republicans.',
    entries: [
      { term: 'Payne-Aldrich Tariff', kind: 'law', year: '1909', president: 'Taft', line: 'Was supposed to cut tariffs but ended up raising many of them. Progressive Republicans were furious.' },
      { term: 'Ballinger-Pinchot controversy', kind: 'event', year: '1909–1910', president: 'Taft', line: 'Interior Secretary Richard Ballinger opened public land to private companies. Pinchot protested, and Taft fired him. Roosevelt took Pinchot’s side.' },
      { term: 'Uncle Joe Cannon', kind: 'person', year: 'Speaker 1903–1911', line: 'Joseph Cannon, the powerful conservative Republican Speaker of the House. In 1910 Democrats and insurgent Republicans voted to strip much of his power.' },
      { term: 'Mann-Elkins Act', kind: 'law', year: '1910', president: 'Taft', line: 'Gave the ICC power over telephones and telegraphs too.' },
      { term: 'Midterm elections of 1910', kind: 'event', year: '1910', president: 'Taft', line: 'Democrats won control of the House for the first time since the 1890s, a sign of the Republican split.' },
      { term: 'Children’s Bureau', kind: 'law', year: '1912', president: 'Taft', line: 'A federal office to study and fight child labor.' },
      { term: 'Department of Labor', kind: 'law', year: '1913', president: 'Taft', line: 'A new cabinet department for workers. Taft signed it on his last day in office.' },
      { term: '16th Amendment', kind: 'amendment', year: 'Ratified 1913', president: 'Taft', line: 'Allowed a federal income tax. Congress sent it to the states under Taft.' },
    ],
  },
  {
    id: 'election-1912',
    title: 'The election of 1912',
    years: '1910–1912',
    intro:
      'Roosevelt turned on Taft and ran as a third-party candidate. Four men ran: Wilson, Roosevelt, Taft and Debs. The Republican split let Wilson win.',
    entries: [
      { term: 'New Nationalism', kind: 'idea', year: '1910', line: 'Roosevelt’s plan: accept big business but control it with a strong federal government. It also backed income and inheritance taxes, workers’ compensation, and protection for women and children at work.' },
      { term: 'Bull Moose Party', kind: 'group', year: '1912', line: 'Roosevelt’s Progressive Party. He was shot in Milwaukee and gave his speech anyway, saying it took more than a bullet to kill a bull moose.' },
      { term: 'New Freedom', kind: 'idea', year: '1912', line: 'Wilson’s plan: break up monopolies so small businesses could compete, and lower tariffs. Brandeis helped shape it.' },
    ],
  },
  {
    id: 'wilson',
    title: 'Wilson’s New Freedom in action',
    years: '1913–1921',
    intro:
      'Wilson attacked what he called the triple wall of privilege: the tariff, the banks and the trusts. Once in office he moved closer to Roosevelt’s idea of strong federal regulation.',
    entries: [
      { term: 'Underwood-Simmons Tariff', kind: 'law', year: '1913', president: 'Wilson', line: 'Cut tariffs by about 15 percent and added a graduated income tax to make up the money.' },
      { term: 'Federal Reserve Act', kind: 'law', year: '1913', president: 'Wilson', line: 'Created 12 regional reserve banks under a Federal Reserve Board. It took control of interest rates away from private bankers.' },
      { term: 'Clayton Antitrust Act', kind: 'law', year: '1914', president: 'Wilson', line: 'Strengthened the Sherman Act and said unions were not trusts. Samuel Gompers called it labor’s Magna Carta.' },
      { term: 'Federal Trade Commission (FTC)', kind: 'law', year: '1914', president: 'Wilson', line: 'A federal agency to investigate unfair business practices and enforce the antitrust laws.' },
      { term: 'Federal Farm Loan Act', kind: 'law', year: '1916', president: 'Wilson', line: 'Created 12 farm loan banks to give farmers cheaper credit.' },
      { term: 'Keating-Owen Act', kind: 'law', year: '1916', president: 'Wilson', line: 'Banned shipping goods made by child labor across state lines. The Supreme Court struck it down in 1918.' },
      { term: 'Adamson Act', kind: 'law', year: '1916', president: 'Wilson', line: 'Gave railroad workers an eight-hour day.' },
      { term: 'Segregation of federal offices', kind: 'event', year: '1913', president: 'Wilson', line: 'Wilson let his cabinet segregate federal offices. Progressive reform mostly left Black Americans out.' },
    ],
  },
  {
    id: 'amendments',
    title: 'The four Progressive amendments',
    years: '1913–1920',
    intro: 'Know the number, what it did and the year. They come in order: money, Senate, alcohol, women.',
    entries: [
      { term: '16th Amendment', kind: 'amendment', year: '1913', line: 'Federal income tax.' },
      { term: '17th Amendment', kind: 'amendment', year: '1913', line: 'Voters elect U.S. senators directly. Before, state legislatures chose them.' },
      { term: '18th Amendment', kind: 'amendment', year: '1919', line: 'Prohibition: banned making and selling alcohol. The 21st Amendment repealed it in 1933.' },
      { term: '19th Amendment', kind: 'amendment', year: '1920', line: 'Women won the right to vote.' },
    ],
  },
];

/** Pairs students mix up, and how to tell them apart. */
export const MIX_UPS: { pair: string; tell: string }[] = [
  { pair: 'New Nationalism or New Freedom?', tell: 'Roosevelt’s New Nationalism regulates big business. Wilson’s New Freedom breaks it up so small business can compete.' },
  { pair: 'Square Deal or New Nationalism?', tell: 'Both are Roosevelt. The Square Deal is his program as president (1901–1909). New Nationalism is his 1910–1912 platform.' },
  { pair: 'Initiative, referendum or recall?', tell: 'Initiative: voters propose a law. Referendum: voters approve or reject a law. Recall: voters remove an official.' },
  { pair: 'Sherman or Clayton?', tell: 'Sherman (1890) banned trusts but was used against unions. Clayton (1914, Wilson) strengthened it and protected unions.' },
  { pair: 'Elkins, Hepburn or Mann-Elkins?', tell: 'Elkins (1903) banned rebates. Hepburn (1906) let the ICC set rates. Mann-Elkins (1910, Taft) added telephones and telegraphs. The first two are Roosevelt.' },
  { pair: 'Conservation or preservation?', tell: 'Conservation (Pinchot) uses resources wisely. Preservation (John Muir) keeps wild places untouched.' },
  { pair: 'Catt or Paul?', tell: 'Carrie Chapman Catt led NAWSA with steady, organized campaigns. Alice Paul led the National Woman’s Party with marches, pickets and hunger strikes.' },
  { pair: 'WCTU or Anti-Saloon League?', tell: 'The WCTU (1874) was a women’s group with many causes. The Anti-Saloon League (1893) had one goal: ban saloons by law.' },
  { pair: 'Du Bois or Booker T. Washington?', tell: 'Washington said build skills and wealth first. Du Bois demanded full rights now.' },
  { pair: 'Steffens, Tarbell or Sinclair?', tell: 'Steffens: city corruption. Tarbell: Standard Oil. Sinclair: meatpacking.' },
];

/** Places a study sheet may give a different date or name than the textbooks. */
export const CHECK_THESE: string[] = [
  'The Hepburn Act (1906) was signed by Roosevelt. Mann-Elkins (1910) was Taft.',
  'The WCTU was founded in 1874. Frances Willard led it from 1879 to 1898.',
  'Wealth Against Commonwealth came out in 1894.',
  'Wilson was president from 1913 to 1921. He was elected in 1912.',
  'The Uprooted (1951) is a later history book, not a Progressive Era muckraking book.',
  'The referendum lets voters approve or reject laws. It is not how Prohibition ended. The 21st Amendment did that in 1933.',
];

export const REVIEW_SOURCES: { title: string; url: string }[] = [
  { title: 'OpenStax, U.S. History, 21.1 The Origins of the Progressive Spirit in America', url: 'https://openstax.org/books/us-history/pages/21-1-the-origins-of-the-progressive-spirit-in-america' },
  { title: 'OpenStax, U.S. History, 21.2 Progressivism at the Grassroots Level', url: 'https://openstax.org/books/us-history/pages/21-2-progressivism-at-the-grassroots-level' },
  { title: 'OpenStax, U.S. History, 21.3 New Voices for Women and African Americans', url: 'https://openstax.org/books/us-history/pages/21-3-new-voices-for-women-and-african-americans' },
  { title: 'OpenStax, U.S. History, 21.4 Progressivism in the White House', url: 'https://openstax.org/books/us-history/pages/21-4-progressivism-in-the-white-house' },
  { title: 'The American Yawp, chapter 20, The Progressive Era', url: 'https://www.americanyawp.com/text/20-the-progressive-era/' },
  { title: 'The American Yawp, chapter 16, Capital and Labor', url: 'https://www.americanyawp.com/text/16-capital-and-labor/' },
  { title: 'The American Yawp, chapter 17, Conquering the West', url: 'https://www.americanyawp.com/text/17-conquering-the-west/' },
  { title: 'The American Yawp, chapter 18, Industrial America', url: 'https://www.americanyawp.com/text/18-industrial-america/' },
  { title: 'Britannica, Joseph Gurney Cannon', url: 'https://www.britannica.com/biography/Joseph-Gurney-Cannon' },
  { title: 'Britannica, Charles A. Beard', url: 'https://www.britannica.com/biography/Charles-A-Beard' },
  { title: 'Britannica, Thorstein Veblen', url: 'https://www.britannica.com/biography/Thorstein-Veblen' },
  { title: 'Britannica, Walter Lippmann', url: 'https://www.britannica.com/biography/Walter-Lippmann' },
  { title: 'Britannica, Charlotte Perkins Gilman', url: 'https://www.britannica.com/biography/Charlotte-Perkins-Gilman' },
  { title: 'Britannica, Anna Howard Shaw', url: 'https://www.britannica.com/biography/Anna-Howard-Shaw' },
  { title: 'Britannica, Frank Norris', url: 'https://www.britannica.com/biography/Frank-Norris' },
  { title: 'Britannica, Helen Hunt Jackson', url: 'https://www.britannica.com/biography/Helen-Hunt-Jackson' },
  { title: 'Britannica, Henry Demarest Lloyd', url: 'https://www.britannica.com/biography/Henry-Demarest-Lloyd' },
  { title: 'Britannica, Oscar Handlin', url: 'https://www.britannica.com/biography/Oscar-Handlin' },
  { title: 'Britannica, National Urban League', url: 'https://www.britannica.com/topic/National-Urban-League' },
  { title: 'Bureau of Reclamation, A brief history', url: 'https://www.usbr.gov/history/borhist.html' },
  { title: 'U.S. House of Representatives, Party divisions of the House', url: 'https://history.house.gov/Institution/Party-Divisions/Party-Divisions/' },
];
