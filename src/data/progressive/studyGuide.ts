import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'roosevelt-progressive',
    name: 'Theodore Roosevelt (1901–1909)',
    doctrine: 'The Square Deal',
    keyActions: 'Stepped into the 1902 coal strike, sued Northern Securities, signed the 1906 food laws and the Hepburn Act, and protected about 230 million acres of public land.',
    turningPoint: 'The coal strike of 1902.',
    examPitfall: 'Roosevelt preferred regulating big companies to breaking them up. Taft brought more antitrust cases.',
  },
  {
    id: 'taft-progressive',
    name: 'William Howard Taft (1909–1913)',
    doctrine: 'Reform through the courts',
    keyActions: 'Brought 99 antitrust cases, signed the Payne-Aldrich Tariff and fired Gifford Pinchot.',
    turningPoint: 'The Ballinger-Pinchot affair.',
    examPitfall: 'Do not call Taft anti-reform. He broke up more trusts than Roosevelt but lost progressive support.',
  },
  {
    id: 'wilson-progressive',
    name: 'Woodrow Wilson (1913–1921)',
    doctrine: 'The New Freedom',
    keyActions: 'Signed the Underwood tariff with an income tax, the Federal Reserve Act, the Clayton Act and the Adamson Act. Let officials segregate federal offices.',
    turningPoint: 'The Federal Reserve Act of 1913.',
    examPitfall: 'Wilson ran against strong federal regulation but then created the FTC and Federal Reserve.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: '1902', event: 'Coal strike settlement', significance: 'A president steps into a labor fight on the public’s side.', chapterId: 'progressive-roosevelt', presidencyId: 'roosevelt-progressive' },
  { date: '1906', event: 'Food and Drugs Act', significance: 'Federal food safety rules begin.', chapterId: 'progressive-roosevelt', presidencyId: 'roosevelt-progressive' },
  { date: '1910', event: 'Pinchot fired', significance: 'Taft and Roosevelt split.', chapterId: 'progressive-1912', presidencyId: 'taft-progressive' },
  { date: '1912', event: 'Wilson wins a four-way race', significance: 'Two Progressive programs face off.', chapterId: 'progressive-1912', presidencyId: 'taft-progressive', highlight: true },
  { date: '1913', event: '16th and 17th Amendments', significance: 'An income tax and the direct election of senators.', chapterId: 'progressive-wilson', presidencyId: 'wilson-progressive', highlight: true },
  { date: '1913', event: 'Federal Reserve Act', significance: 'A central bank system is created.', chapterId: 'progressive-wilson', presidencyId: 'wilson-progressive' },
  { date: '1920', event: '19th Amendment', significance: 'Women win the vote.', chapterId: 'progressive-women', presidencyId: 'wilson-progressive', highlight: true },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How did muckrakers and reformers start the Progressive movement?',
    chapterId: 'progressive-muckrakers',
    include: ['Muckrakers', 'Social gospel', 'Hull House'],
    sample: 'Muckrakers exposed corruption and poverty, ministers preached the social gospel, and settlement houses like Hull House served the poor. Together they convinced many Americans that reform was needed.',
  },
  {
    question: 'How did women win the right to vote?',
    chapterId: 'progressive-women',
    include: ['Western states', 'Picketing', '19th Amendment'],
    sample: 'Women first won the vote in western states. Then the National Woman’s Party marched and picketed the White House. Wilson backed an amendment, and the 19th Amendment was ratified in 1920.',
  },
  {
    question: 'Compare the views of Booker T. Washington and W. E. B. Du Bois.',
    chapterId: 'progressive-colorline',
    include: ['Tuskegee', 'The Souls of Black Folk', 'NAACP'],
    sample: 'Washington urged Black Americans to build skills and wealth first, as at Tuskegee. Du Bois demanded full rights now and helped lead the Niagara Movement and the NAACP.',
  },
  {
    question: 'Compare the New Nationalism and the New Freedom.',
    chapterId: 'progressive-1912',
    include: ['Regulation', 'Monopoly', 'Small business'],
    sample: 'Roosevelt’s New Nationalism would regulate big companies with strong federal power. Wilson’s New Freedom would break up monopoly so small businesses could compete.',
  },
  {
    question: 'What did Wilson’s reforms change, and what did they leave out?',
    chapterId: 'progressive-wilson',
    include: ['Income tax', 'Federal Reserve', 'Segregation'],
    sample: 'Wilson added an income tax, created the Federal Reserve and limited unfair business practices. But he let his officials segregate federal offices.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Reform and democracy, 1890–1920',
    prompt: 'Evaluate the extent to which Progressive reforms made American government more democratic from 1890 to 1920.',
    thesis: 'Progressives gave voters new powers, from primaries to the 17th and 19th Amendments, but the same era took the vote from most Black Southerners.',
    evidence: ['The direct primary', 'The 17th Amendment', 'The 19th Amendment', 'Southern disfranchisement'],
    commonErrors: ['Leaving out Black Americans', 'Treating all reforms as national', 'Mixing up the 16th and 17th Amendments'],
    documents: [{ citationId: 'PE01' }, { citationId: 'PE06' }, { citationId: 'PE04' }, { imageId: 'suffrage-parade' }, { citationId: 'PE08' }, { citationId: 'PE09' }, { citationId: 'PE15' }],
  },
  {
    number: 2,
    theme: 'Government and business, 1901–1916',
    prompt: 'Evaluate the extent to which the federal government limited the power of big business from 1901 to 1916.',
    thesis: 'Presidents from Roosevelt to Wilson used lawsuits, regulation and new agencies, but they mostly regulated big business rather than breaking it up.',
    evidence: ['Northern Securities', 'The Hepburn Act', 'The Clayton Act', 'The Federal Trade Commission'],
    commonErrors: ['Calling Roosevelt only a trust buster', 'Leaving out Taft', 'Forgetting the Federal Reserve'],
    documents: [{ citationId: 'PE10' }, { citationId: 'PE12' }, { citationId: 'PE13' }, { citationId: 'PE14' }, { imageId: 'standard-oil-octopus' }, { citationId: 'PE03' }, { imageId: 'wilson-congress' }],
  },
  {
    number: 3,
    theme: 'Women and reform, 1874–1920',
    prompt: 'Evaluate the extent to which women shaped the Progressive movement from 1874 to 1920.',
    thesis: 'Women led settlement houses, temperance and suffrage campaigns, and won two constitutional amendments, though race divided their movement.',
    evidence: ['Hull House', 'The WCTU', 'The National Woman’s Party', 'The 19th Amendment'],
    commonErrors: ['Starting with the 19th Amendment only', 'Ignoring Black women’s clubs', 'Leaving out prohibition'],
    documents: [{ citationId: 'PE02' }, { citationId: 'PE05' }, { citationId: 'PE07' }, { citationId: 'PE04' }, { imageId: 'suffrage-parade' }, { imageId: 'triangle-fire' }, { imageId: 'silent-sentinels' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['PE15', 'PE16'],
      intro: 'Read the historian’s argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe ONE goal of the Progressive movement that De Witt names.', model: 'He said progressives wanted to make government easier for ordinary people to control, and to widen what it did to ease hardship.' },
        { label: 'b', prompt: 'Briefly explain ONE reform from 1900 to 1920 that supports his argument.', model: 'The 17th Amendment let voters elect senators, and the direct primary let them pick candidates. Both took power from party bosses.' },
        { label: 'c', prompt: 'Briefly explain ONE way a historian could argue that progressive reform had limits.', model: 'It did little for Black Americans. Wilson segregated federal offices, and Southern states kept Black men from voting.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['PE13'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe Wilson’s view of monopoly.', model: 'He said private monopoly could not be defended and should not be allowed.' },
        { label: 'b', prompt: 'Briefly explain ONE way Roosevelt’s view in 1912 differed.', model: 'Roosevelt’s New Nationalism accepted big companies but wanted strong federal power to regulate them.' },
        { label: 'c', prompt: 'Briefly explain ONE step Wilson took on business after 1913.', model: 'He signed the Clayton Antitrust Act and created the Federal Trade Commission in 1914.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'triangle-fire',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the event shown.', model: 'Fire engines race to the Triangle Shirtwaist fire in New York in 1911, where 146 workers died.' },
        { label: 'b', prompt: 'Briefly explain ONE reason so many workers died.', model: 'Exits were locked or blocked, and most of the workers were young women trapped on the upper floors.' },
        { label: 'c', prompt: 'Briefly explain ONE reform that followed.', model: 'New York passed new factory safety and fire laws.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1877 to 1945, Americans argued over how much the national government should do.',
    prompt: 'Evaluate the extent to which reform movements changed the role of the federal government from 1877 to 1945.',
    reasoning: 'Continuity and change',
    scaffold: [
      { label: 'Thesis', hint: 'Weigh how much the government’s role grew, and when.' },
      { label: 'Before', hint: 'The Gilded Age idea that government should leave business alone.' },
      { label: 'Change', hint: 'Antitrust suits, food safety laws, the Federal Reserve and the income tax.' },
      { label: 'Later change', hint: 'The New Deal of the 1930s.' },
      { label: 'Complexity', hint: 'Show what reform left out, such as Black Americans in the South.' },
    ],
  },
};
