import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'johnson',
    name: 'Andrew Johnson (1865–1869)',
    doctrine: 'Restore the Southern states quickly',
    keyActions: 'Pardoned thousands of former Confederates. Returned land to former owners. Vetoed the civil rights bill. Was impeached in 1868 and kept his office.',
    turningPoint: 'His 1866 veto, which Congress overrode.',
    examPitfall: 'Do not say Johnson was removed. He was impeached, and the Senate fell one vote short.',
  },
  {
    id: 'grant',
    name: 'Ulysses S. Grant (1869–1877)',
    doctrine: 'Keep the peace and enforce the new amendments, within limits',
    keyActions: 'Took office as the 15th Amendment moved to the states. Used the army against the Klan in 1871. Faced scandals and the Panic of 1873. Did not always step in against violence.',
    turningPoint: 'The use of federal power in South Carolina in 1871.',
    examPitfall: 'Do not say Grant ignored the Klan. He acted against it, but enforcement faded later.',
  },
  {
    id: 'hayes',
    name: 'Rutherford B. Hayes (1877–1881)',
    doctrine: 'Reunite the sections and return local rule',
    keyActions: 'Won the disputed 1876 election through a commission. Removed troops that protected two Republican state governments.',
    turningPoint: 'Removing the troops in 1877.',
    examPitfall: 'Do not say Hayes won the popular vote. Tilden had more votes.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: 'December 1865', event: '13th Amendment', significance: 'Slavery ends across the country.', chapterId: 'rc-freedom', presidencyId: 'johnson' },
  { date: '1865–1866', event: 'Black Codes', significance: 'Southern limits on freedom push Congress to act.', chapterId: 'rc-johnson', presidencyId: 'johnson' },
  { date: 'April 1866', event: 'Veto override', significance: 'Congress begins to lead Reconstruction.', chapterId: 'rc-johnson', presidencyId: 'johnson' },
  { date: '1867', event: 'Reconstruction Acts', significance: 'Black men vote across the South.', chapterId: 'rc-congress', presidencyId: 'johnson', highlight: true },
  { date: 'July 1868', event: '14th Amendment', significance: 'Citizenship and equal protection enter the Constitution.', chapterId: 'rc-congress', presidencyId: 'johnson', highlight: true },
  { date: '1870', event: '15th Amendment', significance: 'Race cannot be used to deny the vote.', chapterId: 'rc-voting', presidencyId: 'grant' },
  { date: '1871', event: 'Ku Klux Klan Act', significance: 'Federal power is used against terror.', chapterId: 'rc-violence', presidencyId: 'grant' },
  { date: '1873', event: 'Colfax and the Panic', significance: 'Violence grows as Northern attention fades.', chapterId: 'rc-violence', presidencyId: 'grant' },
  { date: '1876', event: 'Cruikshank and the election', significance: 'Courts narrow protection, and the vote is disputed.', chapterId: 'rc-violence', presidencyId: 'grant' },
  { date: '1877', event: 'Troops removed', significance: 'Reconstruction ends.', chapterId: 'rc-end', presidencyId: 'hayes', highlight: true },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'What did freed people want after slavery?',
    chapterId: 'rc-freedom',
    include: ['Family', 'Education', 'Land or pay'],
    sample: 'Freed people searched for family, went to school and asked for land and fair pay. Jourdon Anderson, for example, asked for back wages and wanted his children educated.',
  },
  {
    question: 'Why did Congress take over Reconstruction?',
    chapterId: 'rc-johnson',
    include: ['Pardons', 'Black Codes', 'The veto'],
    sample: 'Johnson let old leaders return, and their governments passed Black Codes. When he vetoed a civil rights bill, Congress overrode him and then wrote the 14th Amendment.',
  },
  {
    question: 'How did the three amendments change the country?',
    chapterId: 'rc-voting',
    include: ['13th', '14th', '15th'],
    sample: 'The 13th ended slavery. The 14th made people born here citizens with equal protection. The 15th barred denying the vote because of race, though it left out women.',
  },
  {
    question: 'Why did sharecropping spread?',
    chapterId: 'rc-labor',
    include: ['Land stayed with planters', 'Little cash', 'Debt'],
    sample: 'Planters kept the land but had little cash, and freed people refused gang labor. Families farmed for a share of the crop, and borrowing against it often left them in debt.',
  },
  {
    question: 'Why did Reconstruction end?',
    chapterId: 'rc-end',
    include: ['Violence', 'Court rulings', 'The 1876 election'],
    sample: 'Southern opponents used violence, the Supreme Court narrowed new rights and Northern support faded. After the disputed 1876 election, Hayes removed the troops.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Defining freedom, 1865–1866',
    prompt: 'Evaluate the extent to which emancipation changed the lives of African Americans from 1865 to 1866.',
    thesis: 'Emancipation brought family, movement and schooling, but a lack of land and the Black Codes kept many tied to former owners.',
    evidence: ['General Order No. 3', 'Anderson’s letter', 'The Freedmen’s Bureau', 'Mississippi’s Black Code'],
    commonErrors: ['Saying freed people received land', 'Mixing up the 13th and 14th amendments', 'Leaving out freed people’s own actions'],
    documents: [{ citationId: 'RC01' }, { citationId: 'RC02' }, { citationId: 'RC04' }, { citationId: 'RC05' }, { citationId: 'RC07' }, { imageId: 'freedmen-school' }, { citationId: 'RC08' }],
  },
  {
    number: 2,
    theme: 'Federal power, 1865–1871',
    prompt: 'Evaluate the extent to which Reconstruction changed the power of the national government over the states.',
    thesis: 'The amendments and enforcement laws gave the nation new power over rights, but courts soon limited how far it reached.',
    evidence: ['The Civil Rights Act of 1866', 'The 14th Amendment', 'The Reconstruction Acts', 'The Ku Klux Klan Act'],
    commonErrors: ['Saying Johnson supported these laws', 'Ignoring the court rulings', 'Confusing impeachment with removal'],
    documents: [{ citationId: 'RC08' }, { citationId: 'RC09' }, { citationId: 'RC11' }, { imageId: 'impeachment-trial-1868' }, { citationId: 'RC18' }, { citationId: 'RC20' }, { citationId: 'RC21' }],
  },
  {
    number: 3,
    theme: 'The end of Reconstruction, 1873–1877',
    prompt: 'Evaluate the relative importance of causes of the end of Reconstruction.',
    thesis: 'Southern violence did the most damage, because it could succeed once courts and Northern voters stopped backing federal protection.',
    evidence: ['The Panic of 1873', 'The Colfax Massacre', 'United States v. Cruikshank', 'The election of 1876'],
    commonErrors: ['Blaming only the 1876 election', 'Saying the amendments were repealed', 'Leaving out Southern resistance'],
    documents: [{ imageId: 'klan-nast-1874' }, { imageId: 'black-congressmen-1872' }, { citationId: 'RC19' }, { citationId: 'RC20' }, { citationId: 'RC21' }, { imageId: 'electoral-commission-1877' }, { imageId: 'hayes-inauguration-1877' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['RC24'],
      intro: 'Read the historian’s argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe ONE claim Du Bois makes about the Reconstruction governments.', model: 'He argued that they gave the South democratic government, free public schools and new social laws.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence that supports his argument.', model: 'Reconstruction legislatures with Black members created public school systems across the South and dropped property rules for voting.' },
        { label: 'c', prompt: 'Briefly explain ONE reason many historians of his time disagreed.', model: 'Historians of the Dunning school called Reconstruction a corrupt failure. Their view helped justify segregation and taking the vote from Black men.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['RC05'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the rule in this 1865 law.', model: 'A worker who quit before the contract ended lost the wages for that year.' },
        { label: 'b', prompt: 'Briefly explain ONE way laws like this limited freedom after 1865.', model: 'Black Codes tied freedpeople to plantation work and let them be arrested for leaving, much as slavery had.' },
        { label: 'c', prompt: 'Briefly explain ONE way Congress responded to laws like this.', model: 'Congress passed the Civil Rights Act of 1866 and the 14th Amendment, which promised equal protection of the laws.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'klan-nast-1874',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the cartoonist’s point of view.', model: 'Nast argued that Klan violence made life for Black Southerners worse than slavery.' },
        { label: 'b', prompt: 'Briefly explain ONE goal of groups like the Klan.', model: 'They used terror to stop Black men from voting and to put white Democrats back in power.' },
        { label: 'c', prompt: 'Briefly explain ONE way the federal government responded in the 1870s.', model: 'Congress passed the Enforcement Acts of 1870 and 1871, and Grant sent troops to South Carolina. The Court later weakened these laws.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'Between 1844 and 1900, Americans argued over who counted as a full citizen.',
    prompt: 'Evaluate the extent to which the rights of African Americans changed from 1844 to 1900.',
    reasoning: 'Continuity and change',
    scaffold: [
      { label: 'Thesis', hint: 'Weigh what changed against what stayed the same.' },
      { label: 'Before', hint: 'Slavery, the Fugitive Slave Act and the Dred Scott ruling.' },
      { label: 'Change', hint: 'The 13th, 14th and 15th Amendments, and Black voters and officeholders.' },
      { label: 'Continuity', hint: 'Black Codes, sharecropping, Klan violence and Plessy v. Ferguson.' },
      { label: 'Complexity', hint: 'Show how rights won in law were lost in practice after 1877.' },
    ],
  },
};
