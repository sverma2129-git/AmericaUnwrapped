import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-movements',
  number: 6,
  timeframe: '1966–1975',
  leadImageId: 'now',
  title: 'New movements for rights',
  subtitle: 'Women, Native Americans and gay Americans organize',
  summary: 'Many groups borrowed from the civil rights movement. Women organized for equality. Native activists occupied Alcatraz. A police raid sparked a gay rights movement.',
  layout: 'layered',
  sideLabels: ['Equality', 'Tradition'],
  story: {
    objectives: {
      ah1: ['Explain the women’s movement', 'Explain Red Power', 'Explain gay rights activism'],
      apush: ['Explain movements for rights (Topic 8.11)', 'Explain the women’s movement (Topic 8.11)', 'Compare movements (Topic 8.11)'],
    },
    beats: [
      {
        id: 'roots',
        kicker: 'Early 1960s',
        headline: 'Lessons learned',
        body: [
          'The civil rights movement taught other groups how to organize. It showed that unfair treatment could be named, challenged in court and protested in public.',
          'Many women had worked in civil rights and student groups. There they often met bias too.[^sx6-1] They were often given lesser tasks while men led and spoke. Some began to meet in small groups to talk about their lives, and found that problems they had thought private were widely shared.',
        ],
        checkId: 'sx6-q1',
      },
      {
        id: 'now',
        imageId: 'now',
        kicker: '1966',
        headline: 'NOW',
        body: [
          'In 1963 Betty Friedan’s book The Feminine Mystique described the unhappiness of many women who were expected to find all their meaning in home and family. A presidential commission documented unequal pay the same year.',
          'In 1966 Friedan and others formed the National Organization for Women. The new group sought “a new movement toward true equality for all women in America.”[^SX08] [^sx6-3] NOW pressed the government to enforce the job law of 1964 and worked through courts and lawmakers, much as the NAACP had done.',
        ],
        visual: { kind: 'quote', citationId: 'SX08' },
        checkId: 'sx6-q2',
      },
      {
        id: 'era',
        kicker: '1972',
        headline: 'An amendment',
        body: [
          'Supporters of women’s rights wanted equality written into the Constitution. Alice Paul had first proposed an Equal Rights Amendment in 1923. In 1972 Congress sent it to the states.[^sx6-4]',
          'At first it moved quickly. Then opposition organized, led by Phyllis Schlafly, who argued that it would harm homemakers. The amendment failed, three states short.[^sx6-4] The fight showed that women themselves disagreed about equality and family, and it helped build a new conservative movement.',
        ],
        checkId: 'sx6-q3',
      },
      {
        id: 'alcatraz',
        kicker: '1969',
        headline: 'Alcatraz',
        body: [
          'Native Americans had lost land and faced poverty, poor schools and federal policies meant to break up tribes. A new generation demanded action.',
          'In November 1969 activists took over the island of Alcatraz, site of a closed federal prison.[^sx6-2] In a mocking echo of the way Europeans had claimed Native lands, they said they “re-claim the land known as Alcatraz Island in the name of all American Indians by right of discovery.”[^SX09] [^sx6-2]',
        ],
        visual: { kind: 'quote', citationId: 'SX09' },
        checkId: 'sx6-q4',
      },
      {
        id: 'stay',
        kicker: '19 months',
        headline: 'A long stay',
        body: [
          'The activists held the island for nineteen months.[^sx6-2] Families lived there, set up a school and spoke to reporters. Supporters brought supplies by boat.',
          'Numbers fell over time, and officials finally removed the last occupants. They did not win the island. They did draw wide attention to broken treaties and helped inspire other protests. In the following years federal policy turned toward letting tribes govern more of their own affairs.',
        ],
        checkId: 'sx6-q5',
      },
      {
        id: 'stonewall',
        kicker: 'June 1969',
        headline: 'Stonewall',
        body: [
          'Gay men and lesbians faced laws that made their relationships crimes, and police often raided the bars where they met. Many hid their lives to keep jobs and family ties.',
          'In June 1969, when police raided the Stonewall Inn in New York, people fought back.[^sx6-2] Protests went on for several nights. Small rights groups had existed for years, but Stonewall sparked a much larger and more open movement. Marches to mark it spread to other cities. The demand was the same one heard across the decade: equal treatment under law.',
        ],
        checkId: 'sx6-q6',
      },
    ],
    debate: {
      question: 'Should the Equal Rights Amendment have passed?',
      agreed: 'Supporters saw fairness. Opponents feared its effects.[^sx6-4]',
      positions: [
        {
          label: 'Yes',
          claim: 'Equal rights should be written down.',
          evidence: ['NOW sought full equality.[^sx6-3]', 'Congress approved it.[^sx6-4]'],
        },
        { label: 'No', claim: 'Critics saw risks.', evidence: ['Opponents organized.[^sx6-4]', 'It fell short.[^sx6-4]'] },
      ],
    },
    evidence: ['SX08', 'SX09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'NOW is founded', date: '1966' },
            { label: 'Stonewall is raided', date: 'June 1969' },
            { label: 'Alcatraz is occupied', date: 'November 1969' },
            { label: 'The amendment goes to the states', date: '1972' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did the civil rights movement teach other groups?',
          starters: ['It', 'Others', 'So'],
          checklist: ['Mentions protest', 'Mentions equality'],
          model: 'It showed protest could work. Others used the same tools. So many movements grew.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Native activists choose Alcatraz?',
          starters: ['The island', 'They', 'This'],
          checklist: ['Mentions attention', 'Mentions land'],
          model: 'The island was well known. They could draw attention. This made their claims heard.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX08',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'sx6-s1',
              question: 'The writers seek',
              options: ['higher farm prices', 'an end to the war', 'equality for women', 'new highways'],
              correctIndex: 2,
              rationale: 'Equality.',
            },
            {
              id: 'sx6-s2',
              question: 'A model for this movement was',
              options: ['the America First Committee', 'the civil rights movement', 'the Liberty League', 'the Grange'],
              correctIndex: 1,
              rationale: 'Civil rights.',
            },
            {
              id: 'sx6-s3',
              question: 'A legal goal of many supporters was',
              options: ['an equal rights amendment', 'a new tariff', 'a free silver law', 'a ban on prayer in public schools'],
              correctIndex: 0,
              rationale: 'ERA.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX09',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim.', model: 'Native people took the island by the same logic of discovery.' },
            { label: 'b', prompt: 'Briefly explain ONE reason for the action.', model: 'To draw attention to broken treaties and needs.' },
            { label: 'c', prompt: 'Briefly explain ONE other movement of the era.', model: 'Women’s or gay rights.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which movements of the late 1960s expanded rights.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'Civil rights.' },
            { label: 'Women', hint: 'NOW and the amendment.' },
            { label: 'Native and gay rights', hint: 'Alcatraz and Stonewall.' },
            { label: 'Complexity', hint: 'Weigh backlash.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Activism spread from one movement to many.[^sx6-1]', 'Gains came with strong opposition.[^sx6-4]'],
    keyEvents: [
      { date: '1966', title: 'NOW', detail: 'Founded.' },
      { date: '1969', title: 'Stonewall', detail: 'Resistance.' },
      { date: '1969', title: 'Alcatraz', detail: 'Occupation.' },
      { date: '1972', title: 'ERA', detail: 'To the states.' },
    ],
  },
  washington: {
    keyActors: ['Gloria Steinem'],
    strategicObjective: 'Pass the amendment.',
    underlyingAssumptions: ['Women face bias at work.[^sx6-4]'],
    internalDebates: ['How to win support.[^sx6-4]'],
    homeFrontConstraints: ['Organized opponents.[^sx6-4]'],
  },
  hanoi: {
    keyActors: ['Native activists'],
    strategicObjective: 'Reclaim land and dignity.',
    underlyingAssumptions: ['Treaties were broken.[^sx6-2]'],
    internalDebates: ['Whether to hold on.[^sx6-2]'],
    homeFrontConstraints: ['Federal officials.[^sx6-2]'],
  },
  causalChain: {
    decision: { actor: 'Activists', action: 'They organized.', date: '1966–1972' },
    assumption: { premise: 'Only one movement would matter.', blindSpot: 'Many would follow.' },
    result: { immediate: 'Groups formed.', counterAction: 'Protests spread.' },
    unintendedConsequence: 'Backlash grew.',
    nextDecision: 'Who pushed back?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did voters react to the turmoil?', framing: 'Many turned to Nixon.' },
  citations: ['SX08', 'SX09', 'sx6-1', 'sx6-2', 'sx6-3', 'sx6-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
