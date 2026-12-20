import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-factory',
  number: 3,
  timeframe: '1790–1850',
  leadImageId: 'lowell-mills',
  title: 'Mills and workers',
  subtitle: 'From craft shops to factories, a strike by young women and new social classes',
  summary: 'Machines and factories changed how goods were made. Young farm women worked in Lowell’s mills and sometimes struck. New social classes formed. Black women faced barriers that kept them from most skilled work.',
  layout: 'layered',
  sideLabels: ['Owners', 'Workers'],
  story: {
    objectives: {
      ah1: ['Explain how work changed', 'Describe mill workers and protest', 'Explain the new class order'],
      apush: [
        'Explain how technology changed work (Topic 4.5)',
        'Explain how society changed (Topic 4.6)',
        'Explain limits faced by groups (Topic 4.6)',
      ],
    },
    beats: [
      {
        id: 'craft',
        kicker: 'Old way',
        headline: 'Made by hand',
        body: [
          'In the colonial period, skilled craft workers made goods by hand. A young person trained as an apprentice, worked as a journeyman and might finally open a shop as a master. A shoemaker, for example, measured each customer and made the whole shoe.[^ab3-1]',
          'Merchants then looked for cheaper ways to produce. Under the putting out system they handed materials to farm families, who each completed one step at home for a set wage.[^ab3-1] The work did not require years of training, so it cost less. This system broke crafts into simple tasks before many machines arrived.',
        ],
        checkId: 'ab3-q1',
      },
      {
        id: 'mills',
        imageId: 'slater-mill',
        kicker: '1790s–1814',
        headline: 'The first mills',
        body: [
          'Textiles led the move into factories. In the 1790s Samuel Slater, who knew English machinery, helped build a successful water powered cotton mill at Pawtucket, Rhode Island.[^ab3-1] His mills were fairly small and often hired whole families.',
          'Francis Cabot Lowell went further. He and a group of Boston investors opened a mill at Waltham in 1814 that turned raw cotton into finished cloth under one roof, using power looms.[^ab3-1] Spinning and weaving no longer had to be sent out to households. The approach required large amounts of money and produced large amounts of cloth, and it soon spread to other rivers in New England.',
        ],
        checkId: 'ab3-q2',
      },
      {
        id: 'lowell',
        imageId: 'lowell-mills',
        kicker: 'Lowell',
        headline: 'Mill girls',
        body: [
          'The investors built a company town at Lowell, Massachusetts, and before long about ten thousand workers labored there. Many were young women from New England farms, who came to earn money for themselves or their families.[^ab3-2] [^ab3-1]',
          'Each worker repeated one task on a machine, which made skill less important. The company controlled both the job and the home, since many women lived in company boarding houses under strict rules about hours and behavior.[^ab3-1] The wages offered a measure of independence, but the days were long, the rooms were noisy and the air was full of cotton dust.',
        ],
        checkId: 'ab3-q3',
      },
      {
        id: 'strike',
        kicker: '1836',
        headline: 'Turning out',
        body: [
          'Conditions worsened as competition grew. Owners cut wages, raised the cost of board and asked workers to tend more machines at higher speeds. Mill women did not accept this quietly. They walked off the job more than once in the 1830s and later organized for a shorter day.[^ab3-3]',
          'One striker said “it was their duty to resist all attempts at cutting down the wages.”[^AB05] The strikes usually failed, since owners could find replacements, especially as immigrants arrived. Still, they were early examples of industrial workers, and women among them, acting together as a group.',
        ],
        visual: { kind: 'quote', citationId: 'AB05' },
        checkId: 'ab3-q4',
      },
      {
        id: 'classes',
        kicker: 'New order',
        headline: 'Social classes',
        body: [
          'The new economy sharpened differences among Americans. Wealthy merchants, bankers and factory owners formed a small elite with great influence. Below them a middle class of shop owners, professionals, clerks and independent artisans worked hard to keep its standing.[^ab3-4]',
          'More and more people depended on wages and owned no farm or shop. A slump could leave them with nothing.[^ab3-4] Middle class families increasingly separated home from work, praising the home as a woman’s proper place. That ideal fit comfortable households far better than working families, in which women and children often had to earn money to get by.',
        ],
        checkId: 'ab3-q5',
      },
      {
        id: 'barriers',
        kicker: 'Race and work',
        headline: 'Doors shut',
        body: [
          'The new opportunities were not open to all. Prejudice kept free Black women from most better paid jobs, including mill work, and many could find work only as servants or laundresses.[^ab3-5] Black men also met exclusion from skilled trades.',
          'Maria Stewart, a free Black woman in Boston, spoke publicly about these barriers at a time when few women of any race addressed mixed audiences. She urged Black Americans to pursue education and said “there are no chains so galling as the chains of ignorance.”[^AB06] She also argued that talent was being wasted because doors stayed shut, whatever a person’s effort.',
        ],
        visual: { kind: 'quote', citationId: 'AB06' },
        checkId: 'ab3-q6',
      },
    ],
    debate: {
      question: 'Did factory work widen or narrow opportunity?',
      agreed: 'Mills offered wages and also tight control.[^ab3-1]',
      positions: [
        {
          label: 'Widened',
          claim: 'Young women earned their own money.',
          evidence: ['Farm women found paid work.[^ab3-2]', 'Some organized and spoke out.[^ab3-3]'],
        },
        {
          label: 'Narrowed',
          claim: 'Skills and freedom shrank.',
          evidence: ['Tasks were repetitive.[^ab3-1]', 'Owners controlled housing.[^ab3-1]'],
        },
      ],
    },
    evidence: ['AB05', 'AB06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Slater’s mill begins', date: '1790s' },
            { label: 'A mill opens at Waltham', date: '1814' },
            { label: 'Stewart speaks in Boston', date: '1832' },
            { label: 'Lowell women strike', date: '1836' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did some workers strike?',
          starters: ['The company', 'Workers', 'So'],
          checklist: ['Mentions pay', 'Mentions group action'],
          model: 'The company cut pay and raised costs. Workers felt wronged. So they walked out together.',
        },
        {
          kind: 'explain',
          prompt: 'How did industrial work differ from craft work?',
          starters: ['Craft workers', 'Factory workers', 'This'],
          checklist: ['Mentions skill', 'Mentions repetition'],
          model: 'Craft workers made whole goods with skill. Factory workers repeated one task. This lowered the value of skill.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB05',
          intro: 'Read this memory of a strike, then answer the questions.',
          questions: [
            {
              id: 'ab3-s1',
              question: 'The speaker urged workers to',
              options: ['oppose a cut in wages', 'support higher board costs', 'leave the city for farms', 'join a political party'],
              correctIndex: 0,
              rationale: 'She speaks of resisting cuts.',
            },
            {
              id: 'ab3-s2',
              question: 'Which larger change does this event show?',
              options: ['Wage workers acting together', 'The end of all factory work', 'Southern planters striking', 'Government ownership of mills'],
              correctIndex: 0,
              rationale: 'Workers organized.',
            },
            {
              id: 'ab3-s3',
              question: 'A limit of the source is that',
              options: ['it was written by a mill owner', 'it was recalled decades later', 'it is a court decision', 'it concerns western farming'],
              correctIndex: 1,
              rationale: 'Robinson wrote long afterward.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB06',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Stewart’s point.', model: 'Lack of learning holds people down like chains.' },
            { label: 'b', prompt: 'Briefly explain ONE barrier Black women faced.', model: 'Employers refused to hire them out of prejudice.' },
            { label: 'c', prompt: 'Briefly explain ONE change in work for white women in this era.', model: 'Many took paid jobs in textile mills.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which industrialization changed work in the Northeast from 1790 to 1850.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'Craft shops and farm households.' },
            { label: 'Change', hint: 'Mills, wages, classes.' },
            { label: 'Continuity', hint: 'Many still farmed and made goods at home.' },
            { label: 'Complexity', hint: 'Race and gender shaped who gained.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Mills turned work into wages and tasks.[^ab3-1]', 'The new system created new classes and new protests.[^ab3-3] [^ab3-4]'],
    keyEvents: [
      { date: '1790s', title: 'Slater’s mill', detail: 'Water powers spinning.' },
      { date: '1814', title: 'Waltham', detail: 'All stages under one roof.' },
      { date: '1832', title: 'Stewart', detail: 'A speech on barriers.' },
      { date: '1836', title: 'Strike', detail: 'Mill women walk out.' },
    ],
  },
  washington: {
    keyActors: ['Boston Associates'],
    strategicObjective: 'Make cloth cheaply at scale.',
    underlyingAssumptions: ['Machines and control raise profit.[^ab3-1]'],
    internalDebates: ['Whom to hire.[^ab3-2]'],
    homeFrontConstraints: ['Workers could leave or strike.[^ab3-3]'],
  },
  hanoi: {
    keyActors: ['Mill women'],
    strategicObjective: 'Keep fair pay and dignity.',
    underlyingAssumptions: ['Cuts were unjust.[^ab3-3]'],
    internalDebates: ['Whether to risk their jobs.[^ab3-3]'],
    homeFrontConstraints: ['Owners held the power.[^ab3-1]'],
  },
  causalChain: {
    decision: { actor: 'The company', action: 'It cut wages.', date: '1836' },
    assumption: { premise: 'Workers would accept the change.', blindSpot: 'They would organize and speak in public.' },
    result: { immediate: 'A strike began.', counterAction: 'Mills shut down for a time.' },
    unintendedConsequence: 'Workers learned to act together.',
    nextDecision: 'Would labor gain real power?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Where did the cotton for these mills come from?', framing: 'The mills depended on the slave South.' },
  citations: ['AB05', 'AB06', 'ab3-1', 'ab3-2', 'ab3-3', 'ab3-4', 'ab3-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
