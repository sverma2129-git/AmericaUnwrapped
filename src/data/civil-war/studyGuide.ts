import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'polk',
    name: 'James K. Polk (1845–1849)',
    doctrine: 'Expand the country to the Pacific',
    keyActions: 'Sent troops into disputed land. Led the war with Mexico. Gained California and much of the Southwest by treaty.',
    turningPoint: 'The 1848 treaty, which added land and reopened the fight over slavery.',
    examPitfall: 'Do not say Polk annexed Texas by himself. Congress passed the measure just before he took office.',
  },
  {
    id: 'crisis',
    name: 'Taylor to Buchanan (1849–1861)',
    doctrine: 'Four presidents who could not settle the fight over slavery',
    keyActions: 'Zachary Taylor, Millard Fillmore, Franklin Pierce and James Buchanan served. Their years saw the Compromise of 1850, the Kansas-Nebraska Act, the Dred Scott ruling and the first secessions.',
    turningPoint: 'The Kansas-Nebraska Act, which reopened land to slavery and led to a new party.',
    examPitfall: 'Keep the order straight: 1850, then 1854, then 1857.',
  },
  {
    id: 'lincoln',
    name: 'Abraham Lincoln (1861–1865)',
    doctrine: 'Save the Union, and in time end slavery',
    keyActions: 'Called for troops after Fort Sumter. Issued the Emancipation Proclamation. Gave the Gettysburg Address. Won again in 1864. Was killed in April 1865.',
    turningPoint: 'The Emancipation Proclamation, which made freedom a war aim.',
    examPitfall: 'Do not say the Emancipation Proclamation freed every enslaved person. The 13th Amendment ended slavery everywhere.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  { date: 'February 1848', event: 'Treaty of Guadalupe Hidalgo', significance: 'New land reopens the question of slavery in the West.', chapterId: 'cw-expansion', presidencyId: 'polk', highlight: true },
  { date: '1850', event: 'Compromise of 1850', significance: 'A strict fugitive slave law brings slavery into free states.', chapterId: 'cw-slavery-west', presidencyId: 'crisis' },
  { date: '1854', event: 'Kansas-Nebraska Act', significance: 'Violence follows and the Republican Party forms.', chapterId: 'cw-slavery-west', presidencyId: 'crisis' },
  { date: '1857', event: 'Dred Scott', significance: 'The Court says Congress cannot ban slavery in territories.', chapterId: 'cw-slavery-west', presidencyId: 'crisis' },
  { date: 'November 1860', event: 'Lincoln’s election', significance: 'Southern states begin to leave the Union.', chapterId: 'cw-secession', presidencyId: 'crisis', highlight: true },
  { date: 'April 1861', event: 'Fort Sumter', significance: 'The war begins.', chapterId: 'cw-war-begins', presidencyId: 'lincoln' },
  { date: 'September 1862', event: 'Antietam', significance: 'Lee turns back, and Lincoln moves on emancipation.', chapterId: 'cw-war-begins', presidencyId: 'lincoln' },
  { date: 'January 1, 1863', event: 'Emancipation Proclamation', significance: 'The war becomes a fight over freedom.', chapterId: 'cw-emancipation', presidencyId: 'lincoln', highlight: true },
  { date: 'July 1863', event: 'Gettysburg and Vicksburg', significance: 'Lee is pushed back and the South is split.', chapterId: 'cw-turning-point', presidencyId: 'lincoln' },
  { date: 'April 1865', event: 'Appomattox', significance: 'Lee’s surrender leads to the end of the war.', chapterId: 'cw-victory', presidencyId: 'lincoln' },
  { date: 'December 1865', event: '13th Amendment', significance: 'Slavery ends across the country.', chapterId: 'cw-victory', presidencyId: 'lincoln' },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did the war with Mexico divide Americans at home?',
    chapterId: 'cw-expansion',
    include: ['The disputed border', 'The Wilmot Proviso', 'Slavery in new land'],
    sample: 'Some doubted that Mexico had started the fighting on land both sides claimed. After the war, North and South argued over slavery in the new land, as the fight over the Wilmot Proviso showed.',
  },
  {
    question: 'Why did compromise fail in the 1850s?',
    chapterId: 'cw-slavery-west',
    include: ['The Fugitive Slave Act', 'Bleeding Kansas', 'Dred Scott'],
    sample: 'Each deal angered one side. The Fugitive Slave Act upset many Northerners, the Kansas law led to violence, and the Dred Scott ruling said Congress could not ban slavery in territories.',
  },
  {
    question: 'Why did the Southern states secede?',
    chapterId: 'cw-secession',
    include: ['Lincoln’s election', 'A state’s declaration', 'Slavery'],
    sample: 'States left after Lincoln, who opposed the spread of slavery, won in 1860. Their declarations, such as Mississippi’s, tied their cause to slavery.',
  },
  {
    question: 'How did emancipation change the war?',
    chapterId: 'cw-emancipation',
    include: ['Escapes to Union lines', 'The proclamation', 'Black soldiers'],
    sample: 'Enslaved people had already been fleeing to Union lines. The 1863 proclamation made freedom a war aim and opened the army to Black men, who served in large numbers.',
  },
  {
    question: 'Why did the Union win?',
    chapterId: 'cw-victory',
    include: ['Resources', 'Black soldiers', 'Grant and Sherman'],
    sample: 'The Union had more people and industry. Black soldiers added strength, and Grant and Sherman attacked armies and supplies at the same time until the South could not go on.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Expansion and sectional conflict, 1844–1857',
    prompt: 'Evaluate the extent to which westward expansion caused conflict between North and South from 1844 to 1857.',
    thesis: 'Slavery already divided the country, but each new territory turned that division into a fight over national power.',
    evidence: ['The Wilmot Proviso', 'The Compromise of 1850', 'The Kansas-Nebraska Act', 'The Dred Scott ruling'],
    commonErrors: ['Treating expansion as the only cause', 'Mixing up the order of 1850 and 1854', 'Leaving slavery out'],
    documents: [{ citationId: 'CW01' }, { citationId: 'CW03' }, { citationId: 'CW05' }, { citationId: 'CW08' }, { citationId: 'CW09' }, { imageId: 'buena-vista-1847' }, { imageId: 'sumner-caning-1856' }],
  },
  {
    number: 2,
    theme: 'Causes of secession, 1850–1861',
    prompt: 'Evaluate the relative importance of causes of Southern secession.',
    thesis: 'States’ rights arguments were made in defense of slavery, which the seceding states named as their central concern.',
    evidence: ['South Carolina’s declaration', 'Mississippi’s declaration', 'The Cornerstone Speech', 'Lincoln’s first inaugural'],
    commonErrors: ['Saying Lincoln promised to end slavery in 1860', 'Ignoring the states’ own words', 'Confusing secession with the first shots'],
    documents: [{ citationId: 'CW10' }, { citationId: 'CW11' }, { citationId: 'CW13' }, { citationId: 'CW14' }, { citationId: 'CW15' }, { citationId: 'CW12' }, { imageId: 'lincoln-inauguration-1861' }],
  },
  {
    number: 3,
    theme: 'War and freedom, 1861–1865',
    prompt: 'Evaluate the extent to which the Civil War changed the status of African Americans.',
    thesis: 'The war ended slavery and brought Black men into the army, but equal rights were still unsettled in 1865.',
    evidence: ['Fortress Monroe', 'The Emancipation Proclamation', 'Black soldiers and unequal pay', 'The 13th Amendment'],
    commonErrors: ['Saying the proclamation ended all slavery', 'Leaving out Black people’s own actions', 'Claiming equal rights were won in 1865'],
    documents: [{ citationId: 'CW20' }, { citationId: 'CW22' }, { citationId: 'CW24' }, { imageId: 'freedom-seekers-1862' }, { citationId: 'CW28' }, { imageId: 'draft-riot-1863' }, { citationId: 'CW34' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['CW35'],
      intro: 'Read the historian’s argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe Rhodes’s argument about the cause of the Civil War.', model: 'He argued that slavery was the one cause of the war.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence from 1850 to 1861 that supports his argument.', model: 'Mississippi’s 1861 secession declaration said its position was tied to slavery, and South Carolina named Northern hostility to slavery.' },
        { label: 'c', prompt: 'Briefly explain ONE way another historian could challenge or add to his argument.', model: 'A historian could point out that the North first fought to save the Union, not to end slavery, as Lincoln wrote to Horace Greeley in 1862.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['CW20'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe Lincoln’s main goal in the war in August 1862.', model: 'He said his main goal was to save the Union, whether or not that ended slavery.' },
        { label: 'b', prompt: 'Briefly explain ONE reason Lincoln took this position in 1862.', model: 'He needed to keep the border slave states and Northern Democrats loyal, and many of them would not fight to end slavery.' },
        { label: 'c', prompt: 'Briefly explain ONE way the war’s goals changed after 1862.', model: 'The Emancipation Proclamation of January 1863 made freedom a war aim, and Black men joined the Union army.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'freedom-seekers-1862',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the people in the picture had done.', model: 'They had escaped slavery and reached the Union army in Virginia.' },
        { label: 'b', prompt: 'Briefly explain ONE way the Union army’s treatment of people like these changed in 1861 or 1862.', model: 'In 1861 General Benjamin Butler refused to send escaped people back, calling them contraband of war. Congress then barred the army from returning them.' },
        { label: 'c', prompt: 'Briefly explain ONE way actions like theirs shaped the war.', model: 'Thousands of escapes weakened the Southern economy and pushed Lincoln and Congress toward emancipation.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1800 to 1877, the United States grew much larger, and the fight over slavery grew with it.',
    prompt: 'Evaluate the extent to which territorial expansion caused conflict over slavery from 1800 to 1861.',
    reasoning: 'Causation',
    scaffold: [
      { label: 'Thesis', hint: 'Say how much expansion drove the conflict, and name one other cause.' },
      { label: 'Context', hint: 'The Missouri Compromise of 1820 and the debate over Texas.' },
      { label: 'Evidence', hint: 'The war with Mexico, the Wilmot Proviso, the Compromise of 1850 and the Kansas-Nebraska Act.' },
      { label: 'Other causes', hint: 'Abolitionists, the Fugitive Slave Act and the Dred Scott ruling.' },
      { label: 'Complexity', hint: 'Show how each new territory turned an old moral fight into a fight over power in Congress.' },
    ],
  },
};
