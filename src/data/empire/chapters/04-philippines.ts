import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-philippines',
  number: 4,
  timeframe: '1899–1902',
  leadImageId: 'aguinaldo',
  title: 'War in the Philippines',
  subtitle: 'Filipinos fight for independence, at a heavy cost, and Americans argue about it',
  summary: 'Filipinos led by Emilio Aguinaldo fought American rule for three years. The war killed many, and most were not soldiers. Later the new rulers built roads and schools. Some Americans praised this rule. Others said it was wrong.',
  layout: 'layered',
  sideLabels: ['A mission', 'A conquest'],
  story: {
    objectives: {
      ah1: ['Explain why fighting began', 'Explain the costs of the war', 'Compare how Americans viewed it'],
      apush: [
        'Explain effects of imperialism (Topic 7.3)',
        'Explain resistance to American rule (Topic 7.3)',
        'Explain debates about civilization (Topic 7.3)',
      ],
    },
    beats: [
      {
        id: 'manila',
        kicker: '1898',
        headline: 'Allies split',
        body: [
          'Filipinos had been fighting Spain before the Americans came. Their leader, Emilio Aguinaldo, had been living abroad. He came home with American support. His forces soon held much of the land.[^em4-2]',
          'When Spanish troops in Manila gave up in August 1898, American forces kept the Filipinos out of the walled old city.[^em4-2] It was a warning. The Americans said they had gone to war to free Cuba. So many Filipinos thought they would accept a new Filipino republic. American leaders made no such promise. The two armies faced each other with growing distrust.',
        ],
        checkId: 'em4-q1',
      },
      {
        id: 'war',
        imageId: 'aguinaldo',
        kicker: '1899',
        headline: 'War begins',
        body: [
          'The Treaty of Paris handed the islands to the United States without consulting the people who lived there. In early 1899 fighting broke out between American and Filipino troops around Manila.[^em4-1]',
          'Aguinaldo’s army could not win open battles against American guns. It turned to guerrilla war. Fighters struck and then slipped back among the people. American troops answered harshly. They burned villages. In some places they forced people into camps, just as Spain had done in Cuba. Aguinaldo was captured in 1901, but resistance went on in some areas. The main war lasted about three years.[^em4-1]',
        ],
        checkId: 'em4-q2',
      },
      {
        id: 'cost',
        kicker: 'The toll',
        headline: 'A heavy cost',
        body: [
          'The cost far exceeded that of the war with Spain. More than four thousand Americans and about twenty thousand Filipino fighters died.[^em4-1]',
          'Civilians suffered most. Disease, hunger and violence may have killed as many as 250,000 people, though the figure is an estimate and cannot be known exactly.[^em4-1] Reports of torture and the killing of prisoners led to a Senate inquiry and fed criticism at home. A conflict that officials called an insurrection was, to many Filipinos, a war for independence against a new colonial ruler.',
        ],
        checkId: 'em4-q3',
      },
      {
        id: 'poem',
        kicker: 'A claim of duty',
        headline: 'The burden',
        body: [
          'The British poet Rudyard Kipling wrote a poem in 1899 addressed to the United States. He urged Americans to “Take up the White Man’s burden.”[^EM08] [^em4-4]',
          'The poem presented empire as a hard and thankless duty of service. It also treated the people to be ruled as childlike and unable to manage their own lives.[^em4-4] Supporters of annexation welcomed the idea, and critics mocked it. As a source, it shows the racial assumptions that made conquest look like generosity to many people at the time.',
        ],
        visual: { kind: 'quote', citationId: 'EM08' },
        checkId: 'em4-q4',
      },
      {
        id: 'critic',
        kicker: 'A critic',
        headline: 'Wolves',
        body: [
          'Some of the sharpest criticism came from respected Americans. The philosopher William James said the country had “joined the common pack of wolves.”[^EM07] [^em4-3]',
          'His complaint was that the United States had claimed to be different from the European empires and was now behaving like them. It had spoken of liberty while crushing a people’s attempt to govern themselves. Others, including members of the Anti-Imperialist League, made the same point. They did not stop the war, but they kept its methods and purpose in public view.[^em4-3]',
        ],
        visual: { kind: 'quote', citationId: 'EM07' },
        checkId: 'em4-q5',
      },
      {
        id: 'rule',
        imageId: 'taft-philippines',
        kicker: '1901',
        headline: 'Civil rule',
        body: [
          'As fighting declined, the United States set up civilian government. William Howard Taft became the first civil governor in 1901. American officials built roads, expanded public health work and opened many schools that taught in English, and they gave Filipinos a growing role in local affairs.[^em4-1]',
          'These changes were real, but rule by outsiders went on, and the final decisions stayed with Americans. Independence did not come until 1946.[^em4-1] Puerto Rico was governed under its own separate arrangement and remains a United States territory. The new possessions were neither states nor free nations.',
        ],
        checkId: 'em4-q6',
      },
    ],
    debate: {
      question: 'Was American rule a duty or a conquest?',
      agreed: 'Both claims were made at the time.[^em4-3] [^em4-4]',
      positions: [
        {
          label: 'Duty',
          claim: 'Rulers claimed to bring order and progress.',
          evidence: ['Schools and roads followed.[^em4-1]', 'Kipling urged a burden.[^em4-4]'],
        },
        { label: 'Conquest', claim: 'Rule was imposed by force.', evidence: ['Huge numbers died.[^em4-1]', 'James condemned it.[^em4-3]'] },
      ],
    },
    evidence: ['EM07', 'EM08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Aguinaldo’s forces fight Spain', date: '1898' },
            { label: 'War with the United States begins', date: '1899' },
            { label: 'Taft becomes civil governor', date: '1901' },
            { label: 'James condemns the policy', date: '1903' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Filipinos fight?',
          starters: ['They', 'When', 'So'],
          checklist: ['Mentions independence', 'Mentions American rule'],
          model: 'They wanted to rule themselves. When the United States kept the islands, they saw a new master. So they fought.',
        },
        {
          kind: 'explain',
          prompt: 'What did critics mean when they called it conquest?',
          starters: ['They', 'The war', 'This'],
          checklist: ['Mentions force', 'Mentions principle'],
          model: 'They saw force used against people who wanted freedom. The war killed many. This clashed with American ideals.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM08',
          intro: 'Read this line, then answer the questions.',
          questions: [
            {
              id: 'em4-s1',
              question: 'The line is addressed to',
              options: ['Filipino fighters resisting American rule', 'Spanish officials', 'Hawaiian planters', 'Americans taking on colonial rule'],
              correctIndex: 3,
              rationale: 'It urged the United States.',
            },
            {
              id: 'em4-s2',
              question: 'A main assumption behind it is that',
              options: ['some races should rule others', 'all people are equal in government', 'empire should be given up', 'war never pays'],
              correctIndex: 0,
              rationale: 'It rests on racial ideas.',
            },
            {
              id: 'em4-s3',
              question: 'Which response would an anti imperialist give',
              options: ['duty requires the nation to seek more colonies', 'the navy should grow', 'rule without consent is wrong', 'trade should stop'],
              correctIndex: 2,
              rationale: 'They stressed consent.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM07',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe James’s criticism.', model: 'The nation behaved like other empires.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of the Philippine war.', model: 'Filipinos sought independence after Spain’s defeat.' },
            { label: 'c', prompt: 'Briefly explain ONE argument made in favor of rule.', model: 'Duty to civilize, strategy or trade.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Philippine war contradicted American ideals.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Take a position on the contradiction.' },
            { label: 'Context', hint: 'War with Spain.' },
            { label: 'Ideals', hint: 'Consent and liberty.' },
            { label: 'Counterargument', hint: 'Claims of duty and order.' },
            { label: 'Complexity', hint: 'Use critics and supporters.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A war for independence was met with a long campaign.[^em4-1]', 'Americans fought over what their new power meant.[^em4-3] [^em4-4]'],
    keyEvents: [
      { date: '1899', title: 'War', detail: 'Fighting begins.' },
      { date: '1901', title: 'Civil rule', detail: 'Taft governs.' },
      { date: '1902', title: 'Fighting ends', detail: 'Three years of war.' },
      { date: '1903', title: 'Critics', detail: 'James speaks.' },
    ],
  },
  washington: {
    keyActors: ['American officials'],
    strategicObjective: 'Hold and govern the islands.',
    underlyingAssumptions: ['They can bring order.[^em4-1]'],
    internalDebates: ['How much force to use.[^em4-1]'],
    homeFrontConstraints: ['Fierce resistance.[^em4-1]'],
  },
  hanoi: {
    keyActors: ['Aguinaldo’s forces'],
    strategicObjective: 'Win independence.',
    underlyingAssumptions: ['Self rule is a right.[^em4-2]'],
    internalDebates: ['Whether to fight on.[^em4-1]'],
    homeFrontConstraints: ['American military strength.[^em4-1]'],
  },
  causalChain: {
    decision: { actor: 'Aguinaldo', action: 'He fought for independence.', date: '1899' },
    assumption: { premise: 'Americans would withdraw.', blindSpot: 'They would stay and govern.' },
    result: { immediate: 'War lasted three years.', counterAction: 'Civil government replaced military rule.' },
    unintendedConsequence: 'Independence waited many years.',
    nextDecision: 'What about other lands?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the United States seek to open China?', framing: 'Asia drew the next efforts.' },
  citations: ['EM07', 'EM08', 'em4-1', 'em4-2', 'em4-3', 'em4-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
