import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-home-front',
  number: 3,
  timeframe: '1941–1945',
  leadImageId: 'bomber-plant',
  title: 'Arsenal at home',
  subtitle: 'Factories, a huge army, ration books, war bonds and women at work',
  summary: 'Industry turned to war goods. Millions joined the armed forces. Families used ration books and bought bonds. Many women took factory jobs.',
  layout: 'layered',
  sideLabels: ['Sacrifice', 'Opportunity'],
  story: {
    objectives: {
      ah1: ['Explain mobilization', 'Explain rationing and finance', 'Explain women’s war work'],
      apush: ['Explain mobilization for war (Topic 7.13)', 'Explain effects on the economy (Topic 7.13)', 'Explain changes for women (Topic 7.13)'],
    },
    beats: [
      {
        id: 'industry',
        imageId: 'bomber-plant',
        kicker: 'Production',
        headline: 'Factories turn to war',
        body: [
          'Winning the war depended on making more weapons than the enemy. To get there, business needed a reason to change what it made.',
          'The government paid the costs of developing new products and promised firms a profit, so that they would build arms.[^ww3-1] Car plants turned out tanks and planes. Shipyards launched ships at a speed once thought impossible. Large companies won most of the contracts. This flood of orders ended the Depression and put people back to work.',
        ],
        checkId: 'ww3-q1',
      },
      {
        id: 'army',
        kicker: '1940 on',
        headline: 'A large army',
        body: [
          'Congress had already passed a peacetime draft in 1940, the first in the nation’s history.[^ww3-1] After Pearl Harbor the ranks swelled with draftees and volunteers.',
          'Millions served in the war.[^ww3-1] They came from every region and class, and many left their home towns for the first time. About 350,000 women joined the military in support, medical and flying roles.[^ww3-1]',
        ],
        checkId: 'ww3-q2',
      },
      {
        id: 'ration',
        imageId: 'ration-book',
        kicker: 'Sharing goods',
        headline: 'Ration books',
        body: [
          'Making war goods meant making fewer goods for homes. To share scarce supplies fairly, the government set up rationing. Authors note that “Civilians were issued ration booklets” for meat, coffee, sugar and more.[^WW15] [^ww3-1]',
          'Gasoline and tires were limited too. Families planted victory gardens and saved scrap metal, rubber and fat. Rationing touched daily life and made people feel part of the war. Some traded on the illegal black market. Because wages were up and goods were short, many families saved money that they would spend after the war.',
        ],
        visual: { kind: 'quote', citationId: 'WW15' },
        checkId: 'ww3-q3',
      },
      {
        id: 'money',
        imageId: 'war-bonds',
        kicker: 'Paying for it',
        headline: 'Bonds and taxes',
        body: [
          'The war cost far more than any earlier effort. The government borrowed by selling war bonds, which raised over 185 billion dollars.[^ww3-1]',
          'It also widened the income tax to reach most workers and began to take taxes out of each pay check.[^ww3-1] A federal office, the Office of Price Administration, set price ceilings to stop costs from racing upward.[^ww3-1] These steps paid for the war and held down inflation better than in the last one. They also left a much larger federal government.',
        ],
        checkId: 'ww3-q4',
      },
      {
        id: 'women',
        imageId: 'rosie',
        kicker: 'Rosie',
        headline: 'Women at work',
        body: [
          'With so many men in uniform, employers turned to women. Factory jobs gave women “unprecedented opportunities” in work once held by men.[^WW05] [^ww3-1] By 1943 women made up most of the workers building aircraft.[^ww3-1]',
          'The image of Rosie the Riveter celebrated them. Many women had worked before and now moved to better paid jobs. They still often earned less than men. When the war ended, many were laid off or urged to go home. Others stayed at work, and expectations had begun to shift.',
        ],
        visual: { kind: 'quote', citationId: 'WW05' },
        checkId: 'ww3-q5',
      },
      {
        id: 'move',
        kicker: 'On the move',
        headline: 'Boom towns',
        body: [
          'War work set Americans in motion. Workers poured into cities with shipyards and aircraft plants, above all on the West Coast. Richmond, California, grew fivefold, from 20,000 to 100,000 people.[^ww3-1]',
          'Many Black Southerners joined this movement, in a second great migration. Housing, schools and buses were badly strained. Newcomers and older residents sometimes clashed, and a serious riot broke out in Detroit in 1943. The shift of people and federal money helped build the South and West after the war.',
        ],
        checkId: 'ww3-q6',
      },
    ],
    debate: {
      question: 'Did the war mainly demand sacrifice or create opportunity?',
      agreed: 'It did both.[^ww3-1]',
      positions: [
        {
          label: 'Sacrifice',
          claim: 'People gave up goods and safety.',
          evidence: ['Rationing limited food.[^ww3-1]', 'Millions served.[^ww3-1]'],
        },
        {
          label: 'Opportunity',
          claim: 'New jobs and places opened.',
          evidence: ['Women entered new work.[^ww3-1]', 'Western cities grew.[^ww3-1]'],
        },
      ],
    },
    evidence: ['WW05', 'WW15'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The draft begins', date: '1940' },
            { label: 'The price office is formed', date: '1941' },
            { label: 'Women fill aircraft plants', date: '1943' },
            { label: 'The war ends', date: '1945' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did civilians help the war effort?',
          starters: ['They', 'They also', 'So'],
          checklist: ['Mentions bonds or rations', 'Mentions gardens or scrap'],
          model: 'They bought war bonds. They also saved scrap and grew food. So supplies reached the troops.',
        },
        {
          kind: 'explain',
          prompt: 'Why did women’s work matter?',
          starters: ['Many', 'They', 'This'],
          checklist: ['Mentions jobs', 'Mentions men serving'],
          model: 'Many men left to fight. Women took factory jobs. This kept arms flowing.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW05',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'ww3-s1',
              question: 'The authors stress',
              options: [
                'new kinds of work for women',
                'the end of all paid work for women',
                'a ban on women joining the armed forces',
                'the growth of farm work for children',
              ],
              correctIndex: 0,
              rationale: 'New jobs.',
            },
            {
              id: 'ww3-s2',
              question: 'A symbol used to recruit them was',
              options: [
                'a riveting worker named Rosie',
                'a pointing figure in a top hat',
                'a soldier with a bayonet on a poster',
                'a girl in a red hood with a basket',
              ],
              correctIndex: 0,
              rationale: 'Rosie.',
            },
            {
              id: 'ww3-s3',
              question: 'After the war many of these women',
              options: [
                'ran most of the large companies',
                'were pushed out of such jobs',
                'were drafted into the combat forces',
                'moved to work in mines in Europe',
              ],
              correctIndex: 1,
              rationale: 'Jobs returned to men.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW15',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what rationing did.', model: 'Limited how much of scarce goods each person could buy.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE other way civilians paid for or supported the war.',
              model: 'Bonds, taxes, scrap drives or victory gardens.',
            },
            { label: 'c', prompt: 'Briefly explain ONE social change the war brought.', model: 'Women in new jobs or migration west.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which mobilization changed American society.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'The Depression.' },
            { label: 'Economy', hint: 'Production and spending.' },
            { label: 'Society', hint: 'Women and migration.' },
            { label: 'Complexity', hint: 'What reverted after.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Factories, taxes and bonds fed a vast war effort.[^ww3-1]', 'The demand for workers moved people and opened jobs.[^ww3-1]'],
    keyEvents: [
      { date: '1940', title: 'Draft', detail: 'Peacetime draft.' },
      { date: '1941', title: 'OPA', detail: 'Price controls.' },
      { date: '1943', title: 'Women', detail: 'Most aircraft workers.' },
      { date: '1945', title: 'Victory', detail: 'War ends.' },
    ],
  },
  washington: {
    keyActors: ['War managers'],
    strategicObjective: 'Produce arms fast.',
    underlyingAssumptions: ['Firms need profits to act.[^ww3-1]'],
    internalDebates: ['How to set terms.[^ww3-1]'],
    homeFrontConstraints: ['Scarce materials.[^ww3-1]'],
  },
  hanoi: {
    keyActors: ['Women workers'],
    strategicObjective: 'Earn and serve.',
    underlyingAssumptions: ['The nation needs us.[^ww3-1]'],
    internalDebates: ['Whether to take the job.[^ww3-1]'],
    homeFrontConstraints: ['Child care was scarce.[^ww3-1]'],
  },
  causalChain: {
    decision: { actor: 'The government', action: 'It bought war goods.', date: '1941–1945' },
    assumption: { premise: 'Unemployment would persist.', blindSpot: 'Jobs would surge.' },
    result: { immediate: 'Factories hired.', counterAction: 'Workers moved.' },
    unintendedConsequence: 'Cities grew.',
    nextDecision: 'Who was still treated unequally?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Did everyone share in the gains?', framing: 'Many faced discrimination while serving.' },
  citations: ['WW05', 'WW15', 'ww3-1'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
