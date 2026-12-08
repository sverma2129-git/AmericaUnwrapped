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
  },
  {
    number: 2,
    theme: 'Causes of secession, 1850–1861',
    prompt: 'Evaluate the relative importance of causes of Southern secession.',
    thesis: 'States’ rights arguments were made in defense of slavery, which the seceding states named as their central concern.',
    evidence: ['South Carolina’s declaration', 'Mississippi’s declaration', 'The Cornerstone Speech', 'Lincoln’s first inaugural'],
    commonErrors: ['Saying Lincoln promised to end slavery in 1860', 'Ignoring the states’ own words', 'Confusing secession with the first shots'],
  },
  {
    number: 3,
    theme: 'War and freedom, 1861–1865',
    prompt: 'Evaluate the extent to which the Civil War changed the status of African Americans.',
    thesis: 'The war ended slavery and brought Black men into the army, but equal rights were still unsettled in 1865.',
    evidence: ['Fortress Monroe', 'The Emancipation Proclamation', 'Black soldiers and unequal pay', 'The 13th Amendment'],
    commonErrors: ['Saying the proclamation ended all slavery', 'Leaving out Black people’s own actions', 'Claiming equal rights were won in 1865'],
  },
];
