import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-turning-point',
  number: 6,
  timeframe: '1862–1863',
  leadImageId: 'draft-riot-1863',
  title: 'Gettysburg, Vicksburg and the home front',
  subtitle: 'Two Union victories, a draft that set off riots and a short speech',
  summary:
    'In July 1863, the Union won at Gettysburg and took Vicksburg on the Mississippi River. At home, the war changed daily life. A draft set off deadly riots in New York. Women took on new work, including care for the wounded. That November, Lincoln spoke at Gettysburg about what the war meant.',
  layout: 'layered',
  sideLabels: ['The battlefield', 'The home front'],
  story: {
    objectives: {
      ah1: [
        'Explain why Gettysburg and Vicksburg mattered',
        'Describe how the war affected people at home',
        'Explain the main idea of the Gettysburg Address',
      ],
      apush: [
        'Explain the factors that contributed to Union success (Topic 5.8)',
        'Explain how wartime policy affected society and the economy (Topic 5.9)',
        'Explain how Lincoln used founding ideals to define the war (Skill 4.A)',
      ],
    },
    beats: [
      {
        id: 'gettysburg',
        imageId: 'gettysburg-dead-1863',
        kicker: 'July 1–3, 1863',
        headline: 'Gettysburg',
        body: [
          'Lee marched north again, into Pennsylvania. The armies met at the town of Gettysburg. On the third day, a huge Confederate charge failed. Lee had to turn back.[^cw6-1]',
          'The cost was terrible. “With more than 50,000 estimated casualties, the three-day engagement was the bloodiest single battle of the conflict.”[^CW26]',
        ],
        checkId: 'cw6-q1',
      },
      {
        id: 'vicksburg',
        kicker: 'July 4, 1863',
        headline: 'Vicksburg falls',
        body: [
          'Far to the west, Ulysses S. Grant had surrounded Vicksburg for 47 days. The city gave up on July 4.[^cw6-1]',
          'The river was the prize. “The Confederate surrender there ensured Union control of the Mississippi River and cleaved the South in two.”[^CW27] Cleaved means split.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw6-q2',
      },
      {
        id: 'draft',
        imageId: 'draft-riot-1863',
        kicker: 'July 1863',
        headline: 'The draft and the riots',
        body: [
          'The army needed more men. A new law set up a draft, which means men could be called to serve. A man could pay $300 for someone else to go in his place.[^cw6-2] Poor men could not afford that.',
          'In New York City, anger turned into days of riots. Mobs attacked Black New Yorkers. They burned a home for Black orphans. Federal troops came to stop the violence.[^cw6-3]',
        ],
        checkId: 'cw6-q3',
      },
      {
        id: 'home',
        imageId: 'fredericksburg-wounded-1864',
        kicker: '1862–1865',
        headline: 'Life at home',
        body: [
          'With so many men away, women ran farms and shops. Many worked in factories or as nurses. Clara Barton took supplies to the field and cared for the wounded. She later led the American Red Cross.[^cw6-4]',
          'The government grew too. In 1862, Congress offered western land to settlers and backed a railroad to the Pacific. These laws would shape the country for years.',
        ],
        checkId: 'cw6-q4',
      },
      {
        id: 'address',
        kicker: 'November 19, 1863',
        headline: 'The Gettysburg Address',
        body: [
          'Lincoln went to Gettysburg to help open a cemetery. His speech was very short. He began with 1776, and “a new nation, conceived in liberty and dedicated to the proposition that all men are created equal”.[^CW28]',
          'He ended with a hope that “government of the people, by the people, for the people shall not perish from the earth.”[^CW29] Perish means die.',
        ],
        visual: { kind: 'quote', citationId: 'CW28' },
        checkId: 'cw6-q5',
      },
    ],
    debate: {
      question: 'Was July 1863 the turning point of the war?',
      agreed: 'The Union won at Gettysburg and Vicksburg within days of each other.[^cw6-1] People disagree about how decisive that was.',
      positions: [
        {
          label: 'Yes, the tide turned',
          claim: 'Lee was pushed back and the South was split, and it never got the upper hand again.',
          evidence: ['Gettysburg ended Lee’s invasion of the North.[^cw6-1]', 'Vicksburg gave the Union the Mississippi.[^CW27]'],
        },
        {
          label: 'No, the war was still open',
          claim: 'Nearly two more years of fighting followed, and Northern voters could still have given up.',
          evidence: ['The New York riots showed deep anger at the war effort.[^cw6-3]', 'Gettysburg’s losses showed how costly victory was.[^CW26]'],
        },
      ],
    },
    evidence: ['CW26', 'CW27', 'CW28', 'CW29'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Congress passes the Homestead Act', date: 'May 1862' },
            { label: 'The Battle of Gettysburg begins', date: 'July 1, 1863' },
            { label: 'Vicksburg surrenders', date: 'July 4, 1863' },
            { label: 'Riots break out in New York', date: 'mid-July 1863' },
            { label: 'Lincoln speaks at Gettysburg', date: 'November 1863' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the draft make some people angry?',
          starters: ['The draft meant', 'Some men could', 'This seemed unfair because'],
          checklist: ['Mentions being called to serve', 'Mentions the $300 choice'],
          model: 'The draft meant men could be called to fight. Some men could pay $300 for someone to go instead. This seemed unfair because poor men could not pay.',
        },
        {
          kind: 'explain',
          prompt: 'What did Lincoln say the war was about at Gettysburg?',
          starters: ['Lincoln began with', 'He said the war tested', 'He hoped'],
          checklist: ['Mentions equality or liberty', 'Mentions government by the people'],
          model: 'Lincoln began with the founding idea that all men are created equal. He said the war tested whether such a nation could last. He hoped government by the people would survive.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW28',
          intro: 'Read this part of the Gettysburg Address, then answer the questions.',
          questions: [
            { id: 'cw6-s1', question: 'Which document is the speaker drawing on?', options: ['The Declaration of Independence', 'The Articles of Confederation', 'The Monroe Doctrine', 'The Fugitive Slave Act'], correctIndex: 0, rationale: 'The words on equality come from 1776.' },
            { id: 'cw6-s2', question: 'What is the speaker’s purpose?', options: ['To announce the end of the war', 'To defend the New York draft', 'To give the war a larger meaning', 'To ask for new western land'], correctIndex: 2, rationale: 'He ties the fighting to liberty and equality.' },
            { id: 'cw6-s3', question: 'Which later change most directly built on this idea?', options: ['The Embargo Act', 'The 14th Amendment', 'The Chinese Exclusion Act', 'The Alien and Sedition Acts'], correctIndex: 1, rationale: 'It promised equal protection of the laws.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW27',
          intro: 'Answer (a), (b), and (c) using the battle summary.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the result named in the excerpt.', model: 'The Union gained control of the Mississippi and split the South.' },
            { label: 'b', prompt: 'Briefly explain ONE other reason for Union success.', model: 'The Union had more people and industry to replace losses.' },
            { label: 'c', prompt: 'Briefly explain ONE challenge the Union faced at home.', model: 'The draft caused anger and riots in New York.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Civil War changed the role of the federal government.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much federal power grew.' },
            { label: 'Context', hint: 'A smaller government before 1861.' },
            { label: 'Change', hint: 'The draft, the Homestead Act, the railroad and emancipation.' },
            { label: 'Continuity', hint: 'States still held many powers.' },
            { label: 'Complexity', hint: 'Separate wartime measures from lasting ones.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The Union won at Gettysburg and Vicksburg in July 1863.[^cw6-1]',
      'The draft set off riots, and Lincoln defined the war’s meaning in November.[^cw6-3][^CW28]',
    ],
    keyEvents: [
      { date: 'Jul 1–3, 1863', title: 'Gettysburg', detail: 'Lee’s invasion of the North fails.' },
      { date: 'Jul 4, 1863', title: 'Vicksburg', detail: 'The Union takes the city on the Mississippi.' },
      { date: 'Jul 1863', title: 'Draft riots', detail: 'Days of violence in New York City.' },
      { date: 'Nov 19, 1863', title: 'Gettysburg Address', detail: 'Lincoln speaks of liberty and equality.' },
    ],
  },
  washington: {
    keyActors: ['Ulysses S. Grant', 'George Meade', 'Abraham Lincoln'],
    strategicObjective: 'Break the Confederacy’s armies and split its land.',
    underlyingAssumptions: ['Control of the river would weaken the South.[^CW27]'],
    internalDebates: ['How to press the war after the victories.[^cw6-1]'],
    homeFrontConstraints: ['The army needed more men.[^cw6-2]'],
  },
  hanoi: {
    keyActors: ['Women at work', 'Clara Barton', 'Black New Yorkers'],
    strategicObjective: 'Get through the war.',
    underlyingAssumptions: ['The war reached far past the battlefield.[^cw6-4]'],
    internalDebates: ['Whether the draft was fair.[^cw6-2]'],
    homeFrontConstraints: ['Mobs turned on Black residents.[^cw6-3]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It set up a draft with a paid way out.', date: '1863' },
    assumption: { premise: 'It would fill the army.', blindSpot: 'Many saw it as unfair.' },
    result: { immediate: 'Riots in New York.', counterAction: 'Federal troops restored order.' },
    unintendedConsequence: 'Black residents bore much of the violence.',
    nextDecision: 'Could the Union finish the war?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did the war finally end?',
    framing: 'Grant took charge of all Union armies in 1864. Chapter 7 follows the last year.',
  },
  citations: ['CW26', 'CW27', 'CW28', 'CW29', 'cw6-1', 'cw6-2', 'cw6-3', 'cw6-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
