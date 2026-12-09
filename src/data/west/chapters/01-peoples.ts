import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-peoples',
  number: 1,
  timeframe: '1848–1890',
  leadImageId: 'plains-village',
  title: 'Peoples of the West',
  subtitle: 'Native nations, Hispanos in New Mexico and the Californios',
  summary: 'The West was not empty. On the Great Plains, some Native nations hunted bison on horseback. Others farmed and traded. People who had been Mexican citizens lived in New Mexico, California and Texas. A treaty promised to protect their property. Many still lost land as newcomers arrived from the East.',
  layout: 'layered',
  sideLabels: ['Promises made', 'Land lost'],
  story: {
    objectives: {
      ah1: [
        'Describe who lived in the West before the great rush',
        'Explain what the 1848 and 1868 treaties promised',
        'Explain how Californios and Hispanos lost ground',
      ],
      apush: [
        'Explain how competition for land increased conflict in the West (Topic 6.3)',
        'Explain how treaties with American Indians were broken (Topic 6.3)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'nations',
        imageId: 'plains-village',
        kicker: 'Before 1865',
        headline: 'Many nations',
        body: [
          'The West was home to many Native peoples. On the Great Plains, some hunted bison on horseback. Others farmed and traded.[^we1-1]',
          'In the 1850s, many groups signed treaties. They gave up land and kept small reservations.[^we1-1]',
        ],
        checkId: 'we1-q1',
      },
      {
        id: 'treaty',
        kicker: '1848',
        headline: 'New borders',
        body: [
          'A war with Mexico moved the border. The peace treaty said Mexicans who stayed and became citizens “shall be maintained and protected in the free enjoyment of their liberty and property”.[^WE01]',
          'Thousands of people now lived in a new country without having moved at all.',
        ],
        visual: { kind: 'quote', citationId: 'WE01' },
        checkId: 'we1-q2',
      },
      {
        id: 'californios',
        kicker: '1850s–1870s',
        headline: 'The Californios',
        body: [
          'Californios were the Spanish-speaking people of California. Their old Mexican land grants were often hard to prove in American courts. Miners and squatters moved onto their land.[^we1-2]',
          'Court fees and taxes ruined many families. The Peralta family lost all but 700 of its 49,000 acres.[^we1-2]',
        ],
        checkId: 'we1-q3',
      },
      {
        id: 'hispanos',
        imageId: 'taos-pueblo',
        kicker: '1850–1900',
        headline: 'New Mexico holds on',
        body: [
          'In New Mexico, Hispanos stayed the majority.[^we1-3] They still faced pressure from newcomers.',
          'They held large protest meetings. Some were meant to keep land that villages owned together.[^we1-3]',
        ],
        checkId: 'we1-q4',
      },
      {
        id: 'laramie',
        kicker: '1868',
        headline: 'A promise at Fort Laramie',
        body: [
          'In 1868, the Sioux and the government made a new treaty. A large area, with the Black Hills, was “set apart for the absolute and undisturbed use and occupation of the Indians herein named”.[^WE02]',
          'The promise would not last ten years. Chapter 6 tells what happened.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we1-q5',
      },
    ],
    debate: {
      question: 'Did the treaties protect anyone?',
      agreed: 'Both treaties promised land rights in writing.[^WE01][^WE02]',
      positions: [
        {
          label: 'They gave a legal claim',
          claim: 'Written promises gave people something to argue from in court and in protest.',
          evidence: ['The 1848 treaty named liberty and property.[^WE01]', 'Hispanos organized to keep shared land.[^we1-3]'],
        },
        {
          label: 'They failed in practice',
          claim: 'Promises meant little when settlers, courts and costs worked against the owners.',
          evidence: [
            'Californios lost large amounts of land.[^we1-2]',
            'Many Plains groups were pushed onto reservations.[^we1-1]',
          ],
        },
      ],
    },
    evidence: ['WE01', 'WE02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The treaty ending the war with Mexico is signed', date: '1848' },
            { label: 'Many Plains groups give up land by treaty', date: '1850s' },
            { label: 'The government and the Sioux sign at Fort Laramie', date: '1868' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Californios lose land?',
          starters: ['Their land grants', 'Newcomers', 'Finally'],
          checklist: ['Mentions proof of ownership', 'Mentions squatters, fees or taxes'],
          model: 'Their land grants were hard to prove. Newcomers moved onto the land. Finally, legal fees and taxes forced many families to give it up.',
        },
        {
          kind: 'explain',
          prompt: 'Why is it wrong to call the West empty?',
          starters: ['Native nations', 'Spanish-speaking people', 'This shows'],
          checklist: ['Mentions Native peoples', 'Mentions Californios or Hispanos'],
          model: 'Native nations already lived there. Spanish-speaking people had towns and farms in the Southwest. This shows that settlers moved into places that others called home.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE01',
          intro: 'Read this part of the 1848 treaty, then answer the questions.',
          questions: [
            {
              id: 'we1-s1',
              question: 'Whom does this promise concern?',
              options: [
                'Chinese workers in mining camps',
                'Mexicans who stayed in the ceded lands',
                'Settlers from New England',
                'Soldiers who fought in the war',
              ],
              correctIndex: 1,
              rationale: 'It follows from the change of border.',
            },
            {
              id: 'we1-s2',
              question: 'What does the excerpt promise to protect?',
              options: [
                'Liberty and property',
                'Free railroad tickets',
                'A seat in the Senate',
                'The right to keep hunting bison anywhere',
              ],
              correctIndex: 0,
              rationale: 'It names both.',
            },
            {
              id: 'we1-s3',
              question: 'Which later development most challenges the promise?',
              options: [
                'The building of public schools',
                'The end of slavery',
                'Loss of Californio land',
                'The first long-distance telephone',
              ],
              correctIndex: 2,
              rationale: 'Many owners lost land despite the treaty.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE02',
          intro: 'Answer (a), (b), and (c) using the Fort Laramie treaty.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the promise in the excerpt.',
              model: 'The land was reserved for the sole use of the named Native nations.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason the promise was broken.',
              model: 'Gold was found in the Black Hills, and miners moved in.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE similarity to the experience of Californios.',
              model: 'Californios also had written protection but lost land to newcomers.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which U.S. expansion changed life for people already living in the West from 1848 to 1890.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'The war with Mexico.' },
            { label: 'Evidence one', hint: 'Land loss and reservations.' },
            { label: 'Evidence two', hint: 'Communities and cultures that lasted.' },
            { label: 'Complexity', hint: 'Compare two groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Native nations and Spanish-speaking communities lived in the West before the great rush.[^we1-1][^we1-3]',
      'Treaties promised land rights, but many people lost land.[^WE01][^we1-2]',
    ],
    keyEvents: [
      { date: '1848', title: 'Treaty of Guadalupe Hidalgo', detail: 'Mexico gives up a large territory.' },
      { date: '1850', title: 'Foreign miners’ tax', detail: 'California targets Latin American miners.' },
      { date: '1868', title: 'Treaty of Fort Laramie', detail: 'Land is set aside for the Sioux.' },
    ],
  },
  washington: {
    keyActors: ['Native nations', 'Californios', 'Hispanos of New Mexico'],
    strategicObjective: 'Keep their land, rights and ways of life.',
    underlyingAssumptions: ['Written promises would be honored.[^WE01]'],
    internalDebates: ['Whether to go to court, protest or resist.[^we1-3]'],
    homeFrontConstraints: ['Costs and outside power worked against them.[^we1-2]'],
  },
  hanoi: {
    keyActors: ['Congress', 'Miners', 'Settlers'],
    strategicObjective: 'Open western land to newcomers.',
    underlyingAssumptions: ['Open land was there for the taking.[^we1-2]'],
    internalDebates: ['How to treat earlier land claims.[^we1-2]'],
    homeFrontConstraints: ['Treaties limited what was legal.[^WE02]'],
  },
  causalChain: {
    decision: { actor: 'The United States', action: 'It took in land from Mexico and promised to protect the people there.', date: '1848' },
    assumption: { premise: 'The treaty would protect property.', blindSpot: 'Proving old claims was slow and costly.' },
    result: { immediate: 'Newcomers claimed land.', counterAction: 'Owners went to court and held protests.' },
    unintendedConsequence: 'Many families lost land they had held for generations.',
    nextDecision: 'Who else would the newcomers push aside?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who built the new West?',
    framing: 'Workers from China helped lay the first railroad across the mountains. Chapter 2 follows them.',
  },
  citations: ['WE01', 'WE02', 'we1-1', 'we1-2', 'we1-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
