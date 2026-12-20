import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-dollars',
  number: 7,
  timeframe: '1909–1917',
  leadImageId: 'villa',
  title: 'Dollars and intervention',
  subtitle: 'Taft bets on money, Wilson talks of principle and troops still go in',
  summary: 'Taft used loans in place of force, though marines still went to Nicaragua. Wilson spoke of morals but sent troops to Haiti, the Dominican Republic and Mexico. American power now reached across the hemisphere.',
  layout: 'layered',
  sideLabels: ['Money and morals', 'Troops'],
  story: {
    objectives: {
      ah1: ['Explain dollar diplomacy', 'Explain Wilson’s interventions', 'Compare the three presidents'],
      apush: [
        'Explain changes in foreign policy (Topic 7.3)',
        'Explain economic influence abroad (Topic 7.3)',
        'Explain continuity across presidencies (Topic 7.3)',
      ],
    },
    beats: [
      {
        id: 'taft',
        imageId: 'taft-dollars',
        kicker: '1909',
        headline: 'Dollar diplomacy',
        body: [
          'William Howard Taft, president from 1909, preferred economic influence to military display. He said he would “substitute dollars for bullets.”[^EM13] The policy became known as dollar diplomacy.',
          'American bankers would lend money to shaky governments, which could then pay what they owed in Europe. Europe would have no reason to step in. American firms would gain too.[^em7-1] Taft used the plan in Central America. He also tried to get American money into Manchuria, in China. Russia and Japan pushed back, and that effort mostly failed.[^em7-1]',
        ],
        visual: { kind: 'quote', citationId: 'EM13' },
        checkId: 'em7-q1',
      },
      {
        id: 'nicaragua',
        kicker: 'Nicaragua',
        headline: 'Marines anyway',
        body: [
          'Loans did not always go smoothly. Lenders wanted to be repaid, which often meant American control of a country’s customs or banks. When Nicaragua balked and unrest followed, Taft sent a warship with marines.[^em7-1]',
          'Marines then remained in the country for years to protect the government that accepted American terms. The case shows the limit of the slogan. Dollars were meant to replace bullets, but protecting the dollars could require troops.[^em7-1] Many people in the region saw little difference between Taft’s method and Roosevelt’s, since both placed American judgment above their own governments.',
        ],
        checkId: 'em7-q2',
      },
      {
        id: 'wilson',
        imageId: 'wilson-abroad',
        kicker: '1913',
        headline: 'Wilson’s turn',
        body: [
          'Woodrow Wilson took office in 1913 criticizing both earlier approaches. He said American policy should rest on what was right, not on the interests of bankers, and he spoke of supporting self government. In Asia he withdrew support for dollar diplomacy.[^em7-2]',
          'Wilson’s ideals were sincere, but they carried a strong belief that he knew what was good for other nations. He was prepared to act when he judged a government illegitimate or a country disorderly.[^em7-2] In practice his record in the Western Hemisphere would be one of repeated intervention.',
        ],
        checkId: 'em7-q3',
      },
      {
        id: 'troops',
        kicker: '1915–1916',
        headline: 'Troops in the islands',
        body: [
          'In 1915, after political violence in Haiti, Wilson sent the marines. American forces took control of the country’s finances and government, and the occupation lasted until 1934. In 1916 troops went to the Dominican Republic as well.[^em7-2]',
          'Occupiers built roads and reorganized police and finances, and they also censored critics and put down resistance by force. Textbook authors write that “Wilson intervened more in Western Hemisphere affairs than either Taft or Roosevelt.”[^EM14] The gap between a president’s stated ideals and his actions is a useful thing to test with evidence.',
        ],
        visual: { kind: 'quote', citationId: 'EM14' },
        checkId: 'em7-q4',
      },
      {
        id: 'mexico',
        imageId: 'villa',
        kicker: 'Mexico',
        headline: 'Trouble next door',
        body: [
          'Mexico was in the middle of a revolution. In 1913 General Victoriano Huerta seized power after the elected president was killed. Wilson refused to recognize Huerta, and in 1914 American forces occupied the port of Veracruz. He later backed a rival, Venustiano Carranza.[^em7-2]',
          'Pancho Villa, another revolutionary leader, felt betrayed. In March 1916 he raided Columbus, New Mexico, killing Americans. Wilson sent General John Pershing into Mexico with thousands of troops.[^em7-2] They did not catch Villa, and Mexicans, including Carranza, resented the invasion. The troops withdrew in early 1917 as war in Europe drew near.',
        ],
        checkId: 'em7-q5',
      },
      {
        id: 'legacy',
        kicker: 'Looking back',
        headline: 'One direction',
        body: [
          'Roosevelt spoke of police power, Taft of dollars and Wilson of morality and self government. The words differed, and the methods did too. Taft leaned on loans, while Roosevelt and Wilson more readily sent forces.[^em7-1] [^em7-2]',
          'The direction was nonetheless similar. Each president assumed that the United States had a right to shape events in the Caribbean and Central America, where its canal and investments lay. That pattern built lasting resentment among its neighbors. Comparing the three shows both change and continuity, a question the AP course asks often.[^em7-1] [^em7-2]',
        ],
        checkId: 'em7-q6',
      },
    ],
    debate: {
      question: 'Did the methods really differ from president to president?',
      agreed: 'The words changed more than the results.[^em7-1] [^em7-2]',
      positions: [
        {
          label: 'Different',
          claim: 'Taft used money and Wilson spoke of morals.',
          evidence: ['Taft spoke of dollars.[^em7-1]', 'Wilson rejected dollar diplomacy in Asia.[^em7-2]'],
        },
        {
          label: 'Same',
          claim: 'All used power in the region.',
          evidence: ['Marines went to Nicaragua.[^em7-1]', 'Troops went to Haiti.[^em7-2]'],
        },
      ],
    },
    evidence: ['EM13', 'EM14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Taft takes office', date: '1909' },
            { label: 'Wilson takes office', date: '1913' },
            { label: 'Marines land in Haiti', date: '1915' },
            { label: 'Troops are sent to the Dominican Republic', date: '1916' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What is dollar diplomacy?',
          starters: ['Taft', 'He used', 'But'],
          checklist: ['Mentions money', 'Mentions force'],
          model: 'Taft wanted influence through loans. He used American money to pay debts. But he still used marines.',
        },
        {
          kind: 'explain',
          prompt: 'How did Wilson’s policy turn out?',
          starters: ['Wilson', 'Yet', 'So'],
          checklist: ['Mentions principle', 'Mentions intervention'],
          model: 'Wilson spoke of morals. Yet he sent troops often. So his practice differed from his talk.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM13',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'em7-s1',
              question: 'The phrase describes a plan to',
              options: [
                'try to disarm every other nation in the world',
                'use loans and trade for influence',
                'sell off every ship in the navy',
                'withdraw from Latin America',
              ],
              correctIndex: 1,
              rationale: 'Dollars instead of bullets.',
            },
            {
              id: 'em7-s2',
              question: 'A limit of the plan was that',
              options: ['there was never any money available', 'troops were still used', 'it was never tried', 'it only involved Canada'],
              correctIndex: 1,
              rationale: 'Marines went to Nicaragua.',
            },
            {
              id: 'em7-s3',
              question: 'Compared with Roosevelt’s approach it stressed',
              options: ['displays of naval power', 'land purchase', 'religion', 'economic means'],
              correctIndex: 3,
              rationale: 'It was about money.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM14',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'Wilson intervened more than Taft or Roosevelt.' },
            { label: 'b', prompt: 'Briefly explain ONE example that supports it.', model: 'Marines in Haiti or the Dominican Republic.' },
            { label: 'c', prompt: 'Briefly explain ONE earlier policy that Wilson rejected.', model: 'Taft’s dollar diplomacy in Asia.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which American foreign policy changed from Roosevelt to Wilson.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say what changed.' },
            { label: 'Context', hint: 'A new world power.' },
            { label: 'Change', hint: 'Money and morals.' },
            { label: 'Continuity', hint: 'Troops and influence.' },
            { label: 'Complexity', hint: 'Weigh words and deeds.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Methods changed, but the habit of intervening stayed.[^em7-1] [^em7-2]',
      'The nation entered the world war as a power already active abroad.[^em7-2]',
    ],
    keyEvents: [
      { date: '1909', title: 'Taft', detail: 'Dollar diplomacy.' },
      { date: '1915', title: 'Haiti', detail: 'Marines land.' },
      { date: '1916', title: 'Santo Domingo', detail: 'Troops sent.' },
      { date: '1916', title: 'Villa', detail: 'A raid and a search.' },
    ],
  },
  washington: {
    keyActors: ['Taft', 'Wilson'],
    strategicObjective: 'Shape the region without wider war.',
    underlyingAssumptions: ['Influence serves American interests.[^em7-1]'],
    internalDebates: ['Money or force.[^em7-1]'],
    homeFrontConstraints: ['Local resistance.[^em7-2]'],
  },
  hanoi: {
    keyActors: ['Mexican leaders'],
    strategicObjective: 'Control their own country.',
    underlyingAssumptions: ['Foreign meddling is unwelcome.[^em7-2]'],
    internalDebates: ['Whom to fight.[^em7-2]'],
    homeFrontConstraints: ['American power.[^em7-2]'],
  },
  causalChain: {
    decision: { actor: 'Wilson', action: 'He refused to recognize Huerta.', date: '1913' },
    assumption: { premise: 'Mexico would accept American advice.', blindSpot: 'It would bring conflict.' },
    result: { immediate: 'The U.S. backed Carranza.', counterAction: 'Villa turned against America.' },
    unintendedConsequence: 'Troops entered Mexico.',
    nextDecision: 'What would war in Europe bring?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could the nation stay out of a world war?', framing: 'Europe was on fire by 1914.' },
  citations: ['EM13', 'EM14', 'em7-1', 'em7-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
