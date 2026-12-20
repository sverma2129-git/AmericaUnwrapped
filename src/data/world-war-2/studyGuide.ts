import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

/** The study guide groups this unit by era. */
export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'ww-era-neutral',
    name: 'Neutrality (1921–1938)',
    doctrine: 'Stay out',
    keyActions: 'Arms limits and neutrality laws aimed to avoid another war.',
    turningPoint: 'The first Neutrality Act passes in 1935.',
    examPitfall: 'The country still traded and talked with others.',
  },
  {
    id: 'ww-era-entry',
    name: 'Road to war (1939–1941)',
    doctrine: 'Aid without war',
    keyActions: 'Help to Britain grew until Japan attacked.',
    turningPoint: 'Japan strikes Pearl Harbor in December 1941.',
    examPitfall: 'War was not declared before the attack.',
  },
  {
    id: 'ww-era-home',
    name: 'Home front (1941–1945)',
    doctrine: 'Mobilize everyone',
    keyActions: 'Industry, rationing and new workers fed the war while rights were uneven.',
    turningPoint: 'Executive Order 9066 is signed in 1942.',
    examPitfall: 'Unity did not mean equal treatment.',
  },
  {
    id: 'ww-era-victory',
    name: 'Victory (1942–1945)',
    doctrine: 'Defeat the Axis',
    keyActions: 'Allied forces advanced in Europe and across the Pacific.',
    turningPoint: 'Germany and Japan surrender in 1945.',
    examPitfall: 'The alliance did not stay friendly.',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: '1931',
    event: 'Manchuria',
    significance: 'Japan seizes northern China.',
    chapterId: 'ww2-isolation',
    presidencyId: 'ww-era-neutral',
    highlight: true,
  },
  {
    date: '1935',
    event: 'Neutrality',
    significance: 'Arms sales are banned.',
    chapterId: 'ww2-isolation',
    presidencyId: 'ww-era-neutral',
    highlight: true,
  },
  {
    date: '1939',
    event: 'Poland invaded',
    significance: 'War starts in Europe.',
    chapterId: 'ww2-entry',
    presidencyId: 'ww-era-entry',
    highlight: true,
  },
  {
    date: '1941',
    event: 'Lend-Lease',
    significance: 'War goods flow to allies.',
    chapterId: 'ww2-entry',
    presidencyId: 'ww-era-entry',
    highlight: true,
  },
  {
    date: '1941',
    event: 'Fair jobs order',
    significance: 'Bias is banned in war work.',
    chapterId: 'ww2-rights',
    presidencyId: 'ww-era-home',
    highlight: true,
  },
  {
    date: '1941',
    event: 'Pearl Harbor',
    significance: 'The country enters the war.',
    chapterId: 'ww2-entry',
    presidencyId: 'ww-era-entry',
    highlight: true,
  },
  {
    date: '1942',
    event: 'Order 9066',
    significance: 'Removal is allowed.',
    chapterId: 'ww2-incarceration',
    presidencyId: 'ww-era-home',
    highlight: true,
  },
  {
    date: '1942',
    event: 'Midway',
    significance: 'The Pacific tide turns.',
    chapterId: 'ww2-pacific',
    presidencyId: 'ww-era-victory',
    highlight: true,
  },
  {
    date: '1944',
    event: 'D-Day',
    significance: 'Allies land in France.',
    chapterId: 'ww2-europe',
    presidencyId: 'ww-era-victory',
    highlight: true,
  },
  {
    date: '1944',
    event: 'Korematsu',
    significance: 'The Court upholds removal.',
    chapterId: 'ww2-incarceration',
    presidencyId: 'ww-era-home',
  },
  {
    date: '1945',
    event: 'Germany surrenders',
    significance: 'War in Europe ends.',
    chapterId: 'ww2-europe',
    presidencyId: 'ww-era-victory',
    highlight: true,
  },
  {
    date: '1945',
    event: 'Atomic bombs',
    significance: 'Japan surrenders soon after.',
    chapterId: 'ww2-pacific',
    presidencyId: 'ww-era-victory',
    highlight: true,
  },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'Why did the country try to stay out of war?',
    chapterId: 'ww2-isolation',
    include: ['Last war', 'Laws', 'Mood'],
    sample: 'Regret over 1917 and hard times at home shaped neutrality.',
  },
  {
    question: 'How did the country move from aid to war?',
    chapterId: 'ww2-entry',
    include: ['Lend-Lease', 'Charter', 'Attack'],
    sample: 'Aid grew step by step until the attack decided it.',
  },
  {
    question: 'How did the home front change?',
    chapterId: 'ww2-home-front',
    include: ['Factories', 'Rations', 'Women'],
    sample: 'War demand ended mass joblessness and moved people.',
  },
  {
    question: 'Who gained and who did not?',
    chapterId: 'ww2-rights',
    include: ['Order', 'Service', 'Riots'],
    sample: 'Some doors opened while segregation stayed.',
  },
  {
    question: 'What does incarceration show about rights in war?',
    chapterId: 'ww2-incarceration',
    include: ['Order', 'Camps', 'Court'],
    sample: 'Fear and prejudice overrode citizenship.',
  },
  {
    question: 'How did the Allies win in Europe?',
    chapterId: 'ww2-europe',
    include: ['Fronts', 'D-Day', 'Camps'],
    sample: 'Two fronts and vast supplies wore Germany down.',
  },
  {
    question: 'Why is the bomb still debated?',
    chapterId: 'ww2-pacific',
    include: ['Invasion', 'Civilians', 'Soviets'],
    sample: 'Lives saved are weighed against lives lost.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'War and isolation',
    prompt: 'Evaluate the extent to which American foreign policy changed from 1935 to 1945.',
    thesis: 'Policy moved from staying out to leading a global alliance, though the change came in steps.',
    evidence: ['Neutrality', 'Aid', 'Attack', 'War aims'],
    commonErrors: ['Starting at Pearl Harbor', 'Ignoring Asia', 'Treating opinion as united'],
    documents: [
      { citationId: 'WW01' },
      { citationId: 'WW02' },
      { citationId: 'WW03' },
      { citationId: 'WW04' },
      { citationId: 'WW06' },
      { imageId: 'nye-protest' },
      { imageId: 'charter-meeting' },
    ],
  },
  {
    number: 2,
    theme: 'Rights at war',
    prompt: 'Evaluate the extent to which World War II expanded civil rights at home.',
    thesis: 'The war opened some doors for activists and workers, but removal and segregation show sharp limits.',
    evidence: ['Jobs', 'Service', 'Removal', 'Courts'],
    commonErrors: ['Calling all groups alike', 'Skipping limits', 'Listing without argument'],
    documents: [
      { citationId: 'WW07' },
      { citationId: 'WW08' },
      { citationId: 'WW09' },
      { citationId: 'WW10' },
      { citationId: 'WW16' },
      { imageId: 'tuskegee' },
      { imageId: 'manzanar' },
    ],
  },
  {
    number: 3,
    theme: 'Mobilization',
    prompt: 'Evaluate the extent to which mobilization changed American society.',
    thesis: 'Government, industry and families reorganized around war, with lasting effects for women and cities.',
    evidence: ['Industry', 'Finance', 'Women', 'Migration'],
    commonErrors: ['Ignoring government role', 'Assuming all gains stayed', 'Forgetting rationing'],
    documents: [
      { citationId: 'WW05' },
      { citationId: 'WW07' },
      { citationId: 'WW15' },
      { citationId: 'WW08' },
      { imageId: 'bomber-plant' },
      { imageId: 'war-bonds' },
      { imageId: 'rosie' },
    ],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['WW05'],
      intro: 'Use the historians’ claim and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly explain the claim.', model: 'War jobs opened work once held by men.' },
        { label: 'b', prompt: 'Briefly explain ONE piece of evidence for it.', model: 'Women became most of the aircraft workers by 1943.' },
        { label: 'c', prompt: 'Briefly explain ONE limit of the change.', model: 'Many lost such jobs when men came home.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['WW10'],
      intro: 'Use the opinion and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe the objection.', model: 'The ruling gave legal cover to racism.' },
        { label: 'b', prompt: 'Briefly explain ONE cause of removal.', model: 'Fear after Pearl Harbor and long prejudice.' },
        { label: 'c', prompt: 'Briefly explain ONE later response.', model: 'Apology and payments decades later.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'rosie',
      intro: 'Use the poster and your knowledge.',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the image shows.', model: 'A woman worker showing strength.' },
        { label: 'b', prompt: 'Briefly explain ONE reason for such images.', model: 'To draw women into war factories.' },
        { label: 'c', prompt: 'Briefly explain ONE effect of war work.', model: 'New pay and skills for many women.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1941 to 1945, war reshaped American life.',
    prompt: 'Evaluate the extent to which World War II marked a turning point for the United States.',
    reasoning: 'Change and continuity',
    scaffold: [
      { label: 'Thesis', hint: 'Say how sharp the turn was.' },
      { label: 'Context', hint: 'Depression and neutrality.' },
      { label: 'Change', hint: 'Global power and a war economy.' },
      { label: 'Continuity', hint: 'Segregation and inequality.' },
      { label: 'Complexity', hint: 'Compare home and abroad.' },
    ],
  },
};
