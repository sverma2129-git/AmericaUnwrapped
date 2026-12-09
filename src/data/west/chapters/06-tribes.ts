import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-tribes',
  number: 6,
  timeframe: '1864–1890',
  leadImageId: 'chief-joseph',
  title: 'War, reservations and the Dawes Act',
  subtitle: 'Broken treaties, boarding schools and Wounded Knee',
  summary: 'The army fought Native nations across the West. The bison were nearly wiped out. Treaties were broken. In 1887 the Dawes Act broke up reservation land into small plots, and schools tried to erase Native ways. In 1890 soldiers killed more than 250 Lakotas at Wounded Knee.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Federal policy', 'Native resistance'],
  story: {
    objectives: {
      ah1: [
        'Describe how war and the loss of bison hurt Plains nations',
        'Explain what the Dawes Act and boarding schools tried to do',
        'Describe what happened at Wounded Knee',
      ],
      apush: [
        'Explain how the government broke treaties and answered resistance with force (Topic 6.3)',
        'Explain how many American Indians kept their cultures despite assimilation policy (Topic 6.3)',
        'Explain the significance of a source’s point of view (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'war',
        imageId: 'bison-skulls',
        kicker: '1864–1876',
        headline: 'War on the Plains',
        body: [
          'In 1864, Colorado volunteers massacred at least 150 Cheyennes and Arapahos at Sand Creek. Most were women, children and older people.[^we6-1] War spread across the Plains.',
          'The railroad also made it possible to slaughter the bison. Herds of tens of millions were nearly wiped out.[^we6-2]',
        ],
        checkId: 'we6-q1',
      },
      {
        id: 'bighorn',
        kicker: '1874–1877',
        headline: 'The Black Hills',
        body: [
          'Gold was confirmed in the Black Hills in 1874, and miners poured in. This broke the treaty.[^we6-3]',
          'In June 1876, Lakota and Cheyenne warriors destroyed Custer’s force at the Little Bighorn. The army struck back and forced most onto the reservation.[^we6-3]',
        ],
        checkId: 'we6-q2',
      },
      {
        id: 'joseph',
        imageId: 'chief-joseph',
        kicker: '1877',
        headline: 'Chief Joseph',
        body: [
          'The Nez Perce had been forced from their valley. In 1877, they left their reservation and tried to reach Canada.[^we6-4]',
          'Their leader, known as Chief Joseph, surrendered with these words: “From where the sun now stands I will fight no more forever.”[^WE11]',
        ],
        visual: { kind: 'quote', citationId: 'WE11' },
        checkId: 'we6-q3',
      },
      {
        id: 'dawes',
        imageId: 'carlisle-students',
        kicker: '1887–1892',
        headline: 'Break up the land',
        body: [
          'The Dawes Act of 1887 split land that tribes held together into plots for single owners.[^we6-5] Leftover land was sold.[^we6-6]',
          'Boarding schools banned Native languages and religions.[^we6-6] A school founder, Richard Pratt, stated his goal: “Kill the Indian in him, and save the man.”[^WE12]',
        ],
        visual: { kind: 'quote', citationId: 'WE12' },
        checkId: 'we6-q4',
      },
      {
        id: 'knee',
        kicker: '1890',
        headline: 'Wounded Knee',
        body: [
          'A new faith, the Ghost Dance, promised a better world. Officials feared it, and troops were sent.[^we6-7]',
          'On December 29, 1890, soldiers killed more than 250 Lakotas, many of them women and children.[^we6-7] Native peoples still worked to keep their cultures alive.[^we6-6]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we6-q5',
      },
    ],
    debate: {
      question: 'Was the Dawes Act meant to help?',
      agreed: 'The law broke up shared land into individual plots.[^we6-5]',
      positions: [
        {
          label: 'Reformers thought so',
          claim: 'Supporters believed that owning a farm would help Native people enter American life.',
          evidence: ['They hoped plot owners would take up farming.[^we6-5]', 'Pratt spoke of saving the man.[^WE12]'],
        },
        {
          label: 'It did great harm',
          claim: 'Whatever the aim, it took land and attacked ways of life.',
          evidence: ['Leftover land was sold off.[^we6-6]', 'Schools banned languages and religions.[^we6-6]'],
        },
      ],
    },
    evidence: ['WE11', 'WE12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Soldiers massacre villagers at Sand Creek', date: '1864' },
            { label: 'Lakota and Cheyenne defeat Custer', date: '1876' },
            { label: 'Chief Joseph surrenders', date: '1877' },
            { label: 'Congress passes the Dawes Act', date: '1887' },
            { label: 'Soldiers kill Lakotas at Wounded Knee', date: '1890' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did war break out over the Black Hills?',
          starters: ['The treaty', 'In 1874', 'So'],
          checklist: ['Mentions the 1868 treaty', 'Mentions gold and miners'],
          model: 'The treaty had set the land aside for the Sioux. In 1874 gold was confirmed and miners came. So many Lakotas resisted, and war followed.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Dawes Act change Native life?',
          starters: ['Before', 'The law', 'As a result'],
          checklist: ['Mentions shared land becoming plots', 'Mentions land loss or pressure to change'],
          model: 'Before, tribes held land together. The law cut it into single plots. As a result, much land was sold and tribal life was under attack.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE12',
          intro: 'Read this line from Richard Pratt, then answer the questions.',
          questions: [
            {
              id: 'we6-s1',
              question: 'What was Pratt’s goal?',
              options: [
                'To protect Native languages in school',
                'To end Native identity through schooling',
                'To return the Black Hills',
                'To keep tribes apart from white society forever',
              ],
              correctIndex: 1,
              rationale: 'He wanted students to give up Native ways.',
            },
            {
              id: 'we6-s2',
              question: 'Which policy shared this goal?',
              options: ['The Dawes Act', 'The Fort Laramie treaty', 'The Chinese Exclusion Act', 'The Pacific Railway Act'],
              correctIndex: 0,
              rationale: 'Both aimed at assimilation.',
            },
            {
              id: 'we6-s3',
              question: 'How did many Native people respond over time?',
              options: [
                'They all forgot their languages at once',
                'They moved to Europe',
                'They worked to keep their cultures',
                'They passed the Homestead Act',
              ],
              correctIndex: 2,
              rationale: 'Cultures and identities survived.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE11',
          intro: 'Answer (a), (b), and (c) using Chief Joseph’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the words express.', model: 'Joseph says he is giving up the fight for good.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of the Nez Perce conflict.',
              model: 'The Nez Perce had been forced from their homeland and left the reservation.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE later federal policy toward American Indians.',
              model: 'The Dawes Act of 1887 broke tribal land into individual plots.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which federal policy toward American Indians changed from 1865 to 1890.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say what changed and what did not.' },
            { label: 'Context', hint: 'Treaties and reservations before 1865.' },
            { label: 'Evidence one', hint: 'From war to allotment and schools.' },
            { label: 'Evidence two', hint: 'The steady taking of land.' },
            { label: 'Complexity', hint: 'Include Native choices and survival.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A surrender',
    dateline: '1877',
    location: 'Montana Territory',
    quote: CITATION_REGISTRY.WE11.exactQuotation!,
    quoteCitationId: 'WE11',
    quoteSpeaker: 'Chief Joseph',
    quoteContext: 'The words reported at the end of the Nez Perce flight',
  },
  whatHappened: {
    narrative: [
      'War, the loss of the bison and broken treaties forced nations onto reservations.[^we6-2][^we6-3]',
      'The Dawes Act and boarding schools then attacked tribal life.[^we6-5][^we6-6]',
    ],
    keyEvents: [
      { date: '1864', title: 'Sand Creek', detail: 'Volunteers massacre a village.' },
      { date: '1876', title: 'Little Bighorn', detail: 'Custer’s force is destroyed.' },
      { date: '1887', title: 'Dawes Act', detail: 'Tribal land is divided.' },
      { date: '1890', title: 'Wounded Knee', detail: 'Soldiers kill more than 250 Lakotas.' },
    ],
  },
  washington: {
    keyActors: ['The Army', 'Congress', 'Reformers'],
    strategicObjective: 'Open land and make Native people live like white farmers.',
    underlyingAssumptions: ['Single farms would end tribal life.[^we6-5]'],
    internalDebates: ['Whether to use force or schooling.[^WE12]'],
    homeFrontConstraints: ['Some officials acted out of fear.[^we6-7]'],
  },
  hanoi: {
    keyActors: ['Lakota and Cheyenne', 'Nez Perce', 'Native families'],
    strategicObjective: 'Keep land, food and ways of life.',
    underlyingAssumptions: ['Treaties should be kept.[^we6-3]'],
    internalDebates: ['Whether to fight, flee or adapt.[^we6-4]'],
    homeFrontConstraints: ['The bison were disappearing.[^we6-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It divided tribal land into individual plots.', date: '1887' },
    assumption: { premise: 'Owning plots would turn people into farmers like their neighbors.', blindSpot: 'Land and culture were tied to the community.' },
    result: { immediate: 'Leftover land was sold.', counterAction: 'Native people adapted and held on to their identities.' },
    unintendedConsequence: 'A great loss of Native land.',
    nextDecision: 'What did newcomers find on that land?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could the Plains be farmed?',
    framing: 'Settlers broke the sod and soon met drought, debt and falling prices. Chapter 7 follows them.',
  },
  citations: ['WE11', 'WE12', 'we6-1', 'we6-2', 'we6-3', 'we6-4', 'we6-5', 'we6-6', 'we6-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
