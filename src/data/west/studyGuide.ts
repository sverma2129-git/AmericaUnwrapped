import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'lincoln',
    name: 'Abraham Lincoln (1861–1865)',
    doctrine: 'Open the West to free farmers and railroads',
    keyActions: 'Signed the Homestead Act and the Pacific Railway Act in 1862, during the Civil War.',
    turningPoint: 'The two laws of 1862.',
    examPitfall: 'Do not date the Homestead Act after the Civil War. It passed during it.',
  },
  {
    id: 'grant',
    name: 'Ulysses S. Grant (1869–1877)',
    doctrine: 'Settle the West with railroads and reservations',
    keyActions: 'Served as the first railroad across the country opened. The army fought on the Plains. Miners poured into the Black Hills.',
    turningPoint: 'The war of 1876 over the Black Hills.',
    examPitfall: 'Do not say the government kept the 1868 treaty. Miners broke into the Black Hills and the army backed them.',
  },
  {
    id: 'hayes',
    name: 'Rutherford B. Hayes (1877–1881)',
    doctrine: 'Keep order while western tensions rose',
    keyActions: 'Took office the year Chief Joseph surrendered. Vetoed an 1879 bill to limit Chinese arrivals because it broke a treaty.',
    turningPoint: 'The 1879 veto.',
    examPitfall: 'Do not say Hayes signed the Chinese Exclusion Act. Arthur signed it in 1882.',
  },
  {
    id: 'arthur',
    name: 'Chester A. Arthur (1881–1885)',
    doctrine: 'Accept limits on Chinese immigration',
    keyActions: 'Signed the Chinese Exclusion Act in 1882.',
    turningPoint: 'The first major law limiting immigration.',
    examPitfall: 'Exclusion was aimed at laborers, and it was later extended and made permanent.',
  },
  {
    id: 'cleveland',
    name: 'Grover Cleveland (1885–1889)',
    doctrine: 'Turn Native people into individual farmers',
    keyActions: 'Signed the Dawes Act in 1887.',
    turningPoint: 'Allotment of tribal land.',
    examPitfall: 'Do not call the Dawes Act a return of land. It led to large losses.',
  },
  {
    id: 'harrison',
    name: 'Benjamin Harrison (1889–1893)',
    doctrine: 'Use the army against feared unrest',
    keyActions: 'Sent troops to the Lakota reservations in 1890, before the killings at Wounded Knee.',
    turningPoint: 'Wounded Knee.',
    examPitfall: 'Do not call Wounded Knee a fair battle. Most historians call it a massacre.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: '1862', event: 'Homestead and railway laws', significance: 'Federal aid speeds settlement.', chapterId: 'west-moving', presidencyId: 'lincoln' },
  { date: '1869', event: 'Transcontinental railroad', significance: 'The West joins national markets.', chapterId: 'west-moving', presidencyId: 'grant', highlight: true },
  { date: '1876', event: 'Little Bighorn', significance: 'A Native victory brings a harsh response.', chapterId: 'west-tribes', presidencyId: 'grant' },
  { date: '1877', event: 'Munn v. Illinois', significance: 'States may regulate some businesses.', chapterId: 'west-farming', presidencyId: 'hayes' },
  { date: '1882', event: 'Chinese Exclusion Act', significance: 'Immigration is limited by nationality.', chapterId: 'west-chinese', presidencyId: 'arthur', highlight: true },
  { date: '1887', event: 'Dawes Act', significance: 'Tribal land is broken up.', chapterId: 'west-tribes', presidencyId: 'cleveland', highlight: true },
  { date: '1890', event: 'Wounded Knee', significance: 'The Plains wars end in a massacre.', chapterId: 'west-tribes', presidencyId: 'harrison' },
  { date: '1893', event: 'Frontier thesis', significance: 'Turner says the frontier has closed.', chapterId: 'west-myth', presidencyId: 'harrison' },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How did the federal government shape the West?',
    chapterId: 'west-moving',
    include: ['Land laws', 'Railroad aid', 'The army'],
    sample: 'The government offered homesteads and gave railroads land and bonds. Its army also forced Native nations onto reservations. Both opened land to newcomers.',
  },
  {
    question: 'Why did Congress pass the Chinese Exclusion Act?',
    chapterId: 'west-chinese',
    include: ['Wage rivalry', 'Prejudice', 'The 1882 law'],
    sample: 'Many white workers blamed Chinese laborers for low pay, and prejudice ran deep. In 1882 Congress barred Chinese laborers, calling them a danger to good order.',
  },
  {
    question: 'What did the Dawes Act try to do, and what did it do?',
    chapterId: 'west-tribes',
    include: ['Individual plots', 'Assimilation', 'Land loss'],
    sample: 'The law tried to make Native people into individual farmers who lived like their white neighbors. It broke up shared land, and much of the rest was sold.',
  },
  {
    question: 'Why did the open range end?',
    chapterId: 'west-cattle',
    include: ['Barbed wire', 'The winter of 1886–1887', 'Large ranches'],
    sample: 'Barbed wire closed off land and water. A harsh winter then ruined many herds. Large fenced ranches replaced much of the old system.',
  },
  {
    question: 'Why did western farmers organize?',
    chapterId: 'west-farming',
    include: ['Falling prices', 'Debt', 'Alliances'],
    sample: 'Crop prices fell while debts remained. Farmers joined Alliances so they could act together and seek laws to protect themselves.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Conflict over land, 1848–1890',
    prompt: 'Evaluate the extent to which westward settlement changed the lives of people already living in the West from 1848 to 1890.',
    thesis: 'Settlement brought deep loss of land and new limits on Native and Mexican American communities, though many kept their cultures and fought back.',
    evidence: ['The Treaty of Guadalupe Hidalgo', 'The Fort Laramie treaty', 'The Dawes Act', 'Hispano protest meetings'],
    commonErrors: ['Treating the West as empty', 'Leaving out Native resistance and survival', 'Mixing up the 1868 treaty and the Dawes Act'],
  },
  {
    number: 2,
    theme: 'Government and the economy, 1862–1890',
    prompt: 'Evaluate the extent to which the federal government drove the economic development of the West.',
    thesis: 'Federal land, money and force opened the West, while private companies and markets decided who profited.',
    evidence: ['The Homestead Act', 'The Pacific Railway Act', 'The Comstock mines', 'The cattle drives'],
    commonErrors: ['Saying settlers did it all alone', 'Ignoring large companies', 'Leaving out the army'],
  },
  {
    number: 3,
    theme: 'Image and reality, 1872–1893',
    prompt: 'Evaluate the extent to which popular ideas about the West matched the experience of people there.',
    thesis: 'The legend caught the drama of movement but hid much of the work, conflict and loss.',
    evidence: ['Turner’s frontier paper', 'The Wild West show', 'Chinese exclusion', 'Farm debt and falling prices'],
    commonErrors: ['Treating Turner as plain fact', 'Describing only cowboys', 'Forgetting Chinese and Black Westerners'],
  },
];
