import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'hayes-gilded',
    name: 'Rutherford B. Hayes (1877–1881)',
    doctrine: 'Restore order after Reconstruction',
    keyActions: 'Sent federal troops to end the Great Railroad Strike of 1877.',
    turningPoint: 'The 1877 strike.',
    examPitfall: 'Do not say the government stayed neutral in labor fights. Troops broke the 1877 strike.',
  },
  {
    id: 'arthur-gilded',
    name: 'Chester A. Arthur (1881–1885)',
    doctrine: 'Begin civil service reform',
    keyActions: 'Took office after Garfield was killed and signed the Pendleton Act in 1883.',
    turningPoint: 'The Pendleton Act.',
    examPitfall: 'The Pendleton Act covered only about 10 percent of federal jobs at first.',
  },
  {
    id: 'cleveland-gilded',
    name: 'Grover Cleveland (1885–1889, 1893–1897)',
    doctrine: 'Limited government and sound money',
    keyActions: 'Signed the Interstate Commerce Act in 1887. In his second term faced the Panic of 1893 and sent troops against the Pullman strike.',
    turningPoint: 'The Pullman strike of 1894.',
    examPitfall: 'Cleveland served two terms that were not back to back.',
  },
  {
    id: 'harrison-gilded',
    name: 'Benjamin Harrison (1889–1893)',
    doctrine: 'Protect business with high tariffs',
    keyActions: 'Signed the Sherman Antitrust Act in 1890.',
    turningPoint: 'The Sherman Act.',
    examPitfall: 'Do not say the Sherman Act broke up trusts right away. Courts weakened it at first.',
  },
  {
    id: 'mckinley-gilded',
    name: 'William McKinley (1897–1901)',
    doctrine: 'Sound money and business growth',
    keyActions: 'Defeated Bryan in 1896. The Gold Standard Act passed in 1900.',
    turningPoint: 'The election of 1896.',
    examPitfall: 'Do not mix up the parties: McKinley was a Republican for gold, Bryan a Democrat for silver.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: '1877', event: 'Great Railroad Strike', significance: 'Labor conflict goes national.', chapterId: 'gilded-labor', presidencyId: 'hayes-gilded' },
  { date: '1883', event: 'Pendleton Act', significance: 'Some federal jobs go by merit.', chapterId: 'gilded-populists', presidencyId: 'arthur-gilded' },
  { date: '1887', event: 'Interstate Commerce Act', significance: 'The first federal regulatory commission.', chapterId: 'gilded-populists', presidencyId: 'cleveland-gilded' },
  { date: '1890', event: 'Sherman Antitrust Act', significance: 'The first federal law against trusts.', chapterId: 'gilded-business', presidencyId: 'harrison-gilded', highlight: true },
  { date: '1894', event: 'Pullman strike', significance: 'Troops and courts side with owners.', chapterId: 'gilded-labor', presidencyId: 'cleveland-gilded' },
  { date: '1896', event: 'Plessy v. Ferguson', significance: 'Segregation becomes legal.', chapterId: 'gilded-south', presidencyId: 'cleveland-gilded', highlight: true },
  { date: '1896', event: 'McKinley defeats Bryan', significance: 'The gold standard and business win.', chapterId: 'gilded-populists', presidencyId: 'mckinley-gilded', highlight: true },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How did railroads change the American economy?',
    chapterId: 'gilded-industry',
    include: ['National market', 'Government aid', 'Giant firms'],
    sample: 'Railroads, built with government land and money, linked the country into one market. Firms could sell everywhere, so they grew into giant companies.',
  },
  {
    question: 'Compare social Darwinism and the Gospel of Wealth.',
    chapterId: 'gilded-business',
    include: ['Survival of the fittest', 'Carnegie', 'Giving'],
    sample: 'Both defended great fortunes. Social Darwinism said the rich had won a natural contest. Carnegie added that the rich must use their wealth for the public good.',
  },
  {
    question: 'Why did the great strikes of the era fail?',
    chapterId: 'gilded-labor',
    include: ['Troops and militias', 'Court orders', 'Haymarket'],
    sample: 'Governments sent militias and troops, and courts issued orders against strikers. After Haymarket, many people linked unions with violence.',
  },
  {
    question: 'How did Black Southerners respond to Jim Crow?',
    chapterId: 'gilded-south',
    include: ['Ida B. Wells', 'Booker T. Washington', 'Plessy'],
    sample: 'Ida B. Wells exposed lynching. Booker T. Washington urged economic progress first. After Plessy made segregation legal, the debate over strategy grew sharper.',
  },
  {
    question: 'What did the Populists want, and what happened to them?',
    chapterId: 'gilded-populists',
    include: ['Omaha Platform', 'Free silver', '1896'],
    sample: 'The Populists wanted government action for farmers, including more money and railroad control. They backed Bryan in 1896, lost, and faded, but many ideas became law later.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Industry and inequality, 1865–1900',
    prompt: 'Evaluate the extent to which industrialization changed the lives of American workers from 1865 to 1900.',
    thesis: 'Industry brought cheaper goods and new jobs, but long hours, low pay and violent strike defeats left most workers with little power.',
    evidence: ['Henry George, Progress and Poverty', 'The Great Railroad Strike', 'The Knights of Labor and the AFL', 'The Pullman strike'],
    commonErrors: ['Describing only inventions', 'Leaving out government force', 'Mixing up the Knights and the AFL'],
    documents: [{ citationId: 'GA01' }, { citationId: 'GA02' }, { citationId: 'GA04' }, { imageId: 'homestead-1892' }, { citationId: 'GA06' }, { imageId: 'steel-mill' }, { imageId: 'railroad-strike-1877' }],
  },
  {
    number: 2,
    theme: 'Government and business, 1877–1900',
    prompt: 'Evaluate the extent to which the federal government regulated business from 1877 to 1900.',
    thesis: 'Congress passed the first laws on railroads and trusts, but weak wording and narrow court rulings limited them.',
    evidence: ['The Interstate Commerce Act', 'The Sherman Antitrust Act', 'United States v. E. C. Knight', 'The Pullman injunction'],
    commonErrors: ['Saying trusts were broken up in the 1890s', 'Ignoring the courts', 'Leaving out the Populists'],
    documents: [{ citationId: 'GA03' }, { citationId: 'WE13' }, { imageId: 'bosses-senate' }, { citationId: 'GA11' }, { citationId: 'GA12' }, { citationId: 'GA02' }, { imageId: 'pullman-troops' }],
  },
  {
    number: 3,
    theme: 'Who belonged, 1877–1898',
    prompt: 'Evaluate the extent to which immigrants and African Americans gained a place in American life from 1877 to 1898.',
    thesis: 'Immigrants built strong communities in growing cities, while Black Southerners lost rights under Jim Crow, though both found ways to resist.',
    evidence: ['The New Colossus', 'Ethnic neighborhoods', 'Plessy v. Ferguson', 'Ida B. Wells'],
    commonErrors: ['Treating all immigrants as one group', 'Forgetting the New South promise', 'Leaving out resistance'],
    documents: [{ citationId: 'GA05' }, { citationId: 'WE03' }, { citationId: 'GA08' }, { citationId: 'GA09' }, { citationId: 'GA10' }, { imageId: 'immigrant-family' }, { imageId: 'ida-wells' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['GA13'],
      intro: 'Read the historian’s argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe Beard’s argument about the years after the Civil War.', model: 'He argued that business wealth grew far faster than farm wealth and gained power over politics.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence that supports his argument.', model: 'In 1895 the Supreme Court left the sugar trust alone in the E. C. Knight case, so the Sherman Act did little at first.' },
        { label: 'c', prompt: 'Briefly explain ONE way a group pushed back against this power.', model: 'Farmers formed the Grange and the People’s Party, whose 1892 Omaha Platform called for railroad regulation and an income tax.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['GA02'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the problem Carnegie names.', model: 'He worried that the gap between rich and poor would break the bonds between them.' },
        { label: 'b', prompt: 'Briefly explain ONE answer Carnegie offered.', model: 'He said the rich should give away their fortunes for the public good, such as libraries.' },
        { label: 'c', prompt: 'Briefly explain ONE way workers at the time saw the problem differently.', model: 'Workers wanted higher pay and shorter hours, not charity. Steelworkers at Carnegie’s own Homestead mill struck in 1892.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'bosses-senate',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the cartoonist’s point of view.', model: 'He believed that the trusts controlled the Senate.' },
        { label: 'b', prompt: 'Briefly explain ONE development that led to views like this.', model: 'Huge trusts such as Standard Oil formed in the 1880s, and state legislatures that business could sway chose senators.' },
        { label: 'c', prompt: 'Briefly explain ONE reform that later answered this concern.', model: 'The 17th Amendment of 1913 let voters elect senators directly.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'Between 1865 and 1920, factories and cities changed how Americans worked and lived.',
    prompt: 'Evaluate the extent to which industrialization changed the lives of American workers from 1865 to 1920.',
    reasoning: 'Continuity and change',
    scaffold: [
      { label: 'Thesis', hint: 'Weigh what changed for workers against what stayed the same.' },
      { label: 'Before', hint: 'Farms and small shops before the Civil War.' },
      { label: 'Change', hint: 'Factories, long hours, immigrant labor and crowded cities.' },
      { label: 'Responses', hint: 'The Knights of Labor, the AFL, the 1877 and Pullman strikes, and Progressive laws.' },
      { label: 'Complexity', hint: 'Compare skilled and unskilled workers, or men, women and children.' },
    ],
  },
};
