import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-incarceration',
  number: 5,
  timeframe: '1942–1945',
  leadImageId: 'manzanar',
  title: 'Behind barbed wire',
  subtitle: 'Executive Order 9066, the camps and the Korematsu case',
  summary: 'The government forced about 120,000 people of Japanese descent from their homes. Most were citizens. The Supreme Court allowed it, and some justices objected.',
  layout: 'layered',
  sideLabels: ['Security', 'Rights'],
  story: {
    objectives: {
      ah1: ['Explain the order', 'Explain life under removal', 'Explain the court case'],
      apush: [
        'Explain civil liberties in wartime (Topic 7.13)',
        'Explain causes of incarceration (Topic 7.13)',
        'Analyze a court decision (Topic 7.13)',
      ],
    },
    beats: [
      {
        id: 'order',
        imageId: 'eviction-notice',
        kicker: 'February 1942',
        headline: 'An army power',
        body: [
          'After Pearl Harbor, fear spread along the West Coast. Rumors claimed that people of Japanese descent would aid an invasion. Old prejudice and business rivalry added to the pressure.',
          'On February 19, 1942, Roosevelt signed Executive Order 9066. It let the army remove people from military areas.[^ww5-1] The order did not name any group, but it was used above all against Japanese Americans. A government study had already found little danger of disloyalty.[^ww5-1] The finding did not stop the policy.',
        ],
        checkId: 'ww5-q1',
      },
      {
        id: 'removal',
        imageId: 'removal',
        kicker: '1942',
        headline: 'Forced to move',
        body: [
          'The army moved about 120,000 people of Japanese ancestry from the Pacific coast to camps inland. Two in three had been born in the United States and were citizens.[^ww5-1]',
          'Families often had only days to leave. They sold homes, farms and shops for little or lost them. In the camps they lived in crude barracks behind barbed wire and under guard. No one was given a trial. People were held because of their ancestry, not because of anything they had done.',
        ],
        checkId: 'ww5-q2',
      },
      {
        id: 'memory',
        kicker: 'One voice',
        headline: 'A trust betrayed',
        body: [
          'Those removed have left their own accounts. One woman recalled, “We thought we were American citizens, therefore we were protected.” They were not.[^WW09] [^ww5-2]',
          'Her words point to the heart of the matter. Rights written in law failed when fear ran high and few would defend them. In 1988 Congress formally apologized and paid money to survivors. When you use a memory like this, note who spoke, when and to whom. A recollection made years later can still tell us much.',
        ],
        visual: { kind: 'quote', citationId: 'WW09' },
        checkId: 'ww5-q3',
      },
      {
        id: 'camp',
        imageId: 'manzanar',
        kicker: 'Camp life',
        headline: 'Manzanar',
        body: [
          'The woman was held at Manzanar, in the California desert, and later in Arkansas.[^ww5-2] In the camps people set up schools, newspapers and gardens. Some young men left to serve in the army, and their units won high honors.',
          'Yet in Hawaii, where people of Japanese descent were a large share of workers and had been closest to the attack, they were not sent away.[^ww5-1] That contrast is strong evidence that removal on the mainland was not a military need.',
        ],
        checkId: 'ww5-q4',
      },
      {
        id: 'court',
        kicker: '1944',
        headline: 'The Court upholds',
        body: [
          'Fred Korematsu refused to leave his home area and was arrested. His case reached the Supreme Court, which ruled in 1944.[^ww5-3]',
          'The judges said that limits on the rights of a single racial group are “immediately suspect” and must face strict review. Still, they upheld the order as a wartime need.[^WW16] [^ww5-3] The ruling deferred to the army’s claims.',
        ],
        visual: { kind: 'quote', citationId: 'WW16' },
        checkId: 'ww5-q5',
      },
      {
        id: 'dissent',
        kicker: 'A protest',
        headline: 'Dissent',
        body: [
          'Three justices disagreed. Frank Murphy was blunt. He wrote, “I dissent, therefore, from this legalization of racism.”[^WW10]',
          'He argued that the government had not shown a real military need and had relied on prejudice about a whole people. A dissent does not change the result, but it keeps an argument alive for the future. Today the decision is widely seen as a grave error. Ask how much courts should defer to claims of security in time of war.',
        ],
        visual: { kind: 'quote', citationId: 'WW10' },
        checkId: 'ww5-q6',
      },
    ],
    debate: {
      question: 'Was removal justified by military need?',
      agreed: 'Evidence of danger was weak, and prejudice played a large part.[^ww5-1]',
      positions: [
        {
          label: 'Claimed need',
          claim: 'Leaders feared sabotage on the coast.',
          evidence: ['The order cited military areas.[^ww5-1]', 'The Court accepted the claim.[^ww5-3]'],
        },
        {
          label: 'Prejudice',
          claim: 'Race drove the policy.',
          evidence: ['A study found little danger.[^ww5-1]', 'Hawaii was treated differently.[^ww5-1]'],
        },
      ],
    },
    evidence: ['WW09', 'WW10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Pearl Harbor is attacked', date: 'December 1941' },
            { label: 'The order is signed', date: 'February 1942' },
            { label: 'Families are moved to camps', date: '1942' },
            { label: 'The Court rules', date: '1944' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why were people removed?',
          starters: ['Leaders', 'Also', 'So'],
          checklist: ['Mentions fear or war', 'Mentions prejudice'],
          model: 'Leaders claimed a fear of sabotage. Also old prejudice was strong. So whole families were moved.',
        },
        {
          kind: 'explain',
          prompt: 'What did the dissent say?',
          starters: ['Murphy', 'He', 'So'],
          checklist: ['Mentions race', 'Mentions the Constitution or rights'],
          model: 'Murphy rejected the ruling. He saw it as racism. So he would not join it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW10',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'ww5-s1',
              question: 'The justice objects to',
              options: [
                'a law that lowers the price of food',
                'an order that ends the draft early',
                'a treaty that divides a conquered land',
                'a ruling that approves racial removal',
              ],
              correctIndex: 3,
              rationale: 'Korematsu.',
            },
            {
              id: 'ww5-s2',
              question: 'The majority in the case',
              options: ['freed every person held in a camp', 'declared the war to be unlawful', 'upheld the exclusion', 'sent the matter back to voters'],
              correctIndex: 2,
              rationale: 'Upheld.',
            },
            {
              id: 'ww5-s3',
              question: 'A later federal response was',
              options: [
                'an apology and payments to survivors',
                'a second round of removals in the West',
                'a ban on any study of the camps',
                'a new law allowing removal at will',
              ],
              correctIndex: 0,
              rationale: 'Redress in 1988.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW09',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the speaker expected.', model: 'That citizenship would keep her safe.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the government removed people.', model: 'Fear of sabotage and racial prejudice.' },
            { label: 'c', prompt: 'Briefly explain ONE response by the courts.', model: 'The ruling upheld removal, with dissents.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which wartime fears limited civil liberties.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far rights were cut.' },
            { label: 'Context', hint: 'Pearl Harbor.' },
            { label: 'Removal', hint: 'Order and camps.' },
            { label: 'Courts', hint: 'The ruling and dissent.' },
            { label: 'Complexity', hint: 'Compare with World War I.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Fear and prejudice led to forced removal of families.[^ww5-1]', 'The highest court allowed it, over sharp dissent.[^ww5-3]'],
    keyEvents: [
      { date: '1942', title: 'Order', detail: 'Removal allowed.' },
      { date: '1942', title: 'Camps', detail: 'Families moved.' },
      { date: '1944', title: 'Korematsu', detail: 'Court upholds.' },
      { date: '1945', title: 'Closing', detail: 'War ends.' },
    ],
  },
  washington: {
    keyActors: ['Army leaders'],
    strategicObjective: 'Remove people from the coast.',
    underlyingAssumptions: ['War needs justify it.[^ww5-1]'],
    internalDebates: ['Who should be moved.[^ww5-1]'],
    homeFrontConstraints: ['Little evidence of danger.[^ww5-1]'],
  },
  hanoi: {
    keyActors: ['Fred Korematsu'],
    strategicObjective: 'Resist the exclusion.',
    underlyingAssumptions: ['A citizen has rights.[^ww5-3]'],
    internalDebates: ['Whether to comply.[^ww5-3]'],
    homeFrontConstraints: ['The courts.[^ww5-3]'],
  },
  causalChain: {
    decision: { actor: 'The president', action: 'He signed the order.', date: '1942' },
    assumption: { premise: 'Rights would protect citizens.', blindSpot: 'Removal would follow.' },
    result: { immediate: 'Families were moved.', counterAction: 'The Court upheld it.' },
    unintendedConsequence: 'Later the nation apologized.',
    nextDecision: 'What was happening overseas?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How was the war in Europe won?', framing: 'By invasion from west and east.' },
  citations: ['WW09', 'WW10', 'WW16', 'ww5-1', 'ww5-2', 'ww5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
