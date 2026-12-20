import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-debate',
  number: 3,
  timeframe: '1898–1900',
  leadImageId: 'expansion-cartoon',
  title: 'A republic with colonies',
  subtitle: 'The Treaty of Paris, a league against empire and a president’s account of his choice',
  summary: 'The peace treaty gave the United States the Philippines, Puerto Rico and Guam. Opponents formed a league against empire. Supporters argued for duty and trade. The treaty passed and the debate went on.',
  layout: 'layered',
  sideLabels: ['Keep them', 'Let them go'],
  story: {
    objectives: {
      ah1: ['Explain what the treaty gave', 'Compare the arguments', 'Analyze McKinley’s account'],
      apush: [
        'Explain debates about imperialism (Topic 7.3)',
        'Explain effects of the war (Topic 7.3)',
        'Explain ideas about race and self government (Topic 7.3)',
      ],
    },
    beats: [
      {
        id: 'treaty',
        kicker: 'December 1898',
        headline: 'The Treaty of Paris',
        body: [
          'Peace was made in Paris in December 1898. Spain recognized Cuba’s independence and gave up Puerto Rico and Guam. It also gave up the Philippines in return for 20 million dollars.[^em3-1]',
          'These terms went well beyond the war’s stated purpose of freeing Cuba. The nation would now hold distant lands whose millions of people had their own languages, religions and political hopes. The Constitution had been used before to govern territories on the way to statehood. It was far from clear that these islands were meant ever to become states.[^em3-1]',
        ],
        checkId: 'em3-q1',
      },
      {
        id: 'league',
        imageId: 'expansion-cartoon',
        kicker: '1898',
        headline: 'Opposition forms',
        body: [
          'Opposition formed quickly. The Anti-Imperialist League began in 1898. It drew an odd mix of people. A former president joined, and so did business and labor figures. So did reformers and writers such as Mark Twain.[^em3-1]',
          'The league declared that empire was “hostile to liberty.”[^EM05] [^em3-2] Its members argued that ruling others by force would betray the principles of the Declaration of Independence and damage self government at home. The league could not agree on much else, which limited its power.',
        ],
        visual: { kind: 'quote', citationId: 'EM05' },
        checkId: 'em3-q2',
      },
      {
        id: 'reasons',
        kicker: 'Mixed motives',
        headline: 'Why they opposed it',
        body: [
          'The opponents did not share one motive. Many argued from principle that a republic should not govern people without their consent. Some feared that large standing forces abroad would strengthen the government at the expense of liberty.[^em3-2]',
          'Others had narrower concerns. Some labor leaders feared competition from low wage workers, and some farm interests feared cheaper crops. Some objected for racist reasons, not wanting more nonwhite people inside the nation.[^em3-1] This matters when judging the debate, since opposing empire did not always mean believing in equality.',
        ],
        checkId: 'em3-q3',
      },
      {
        id: 'mckinley',
        imageId: 'mckinley',
        kicker: 'The president',
        headline: 'McKinley’s choice',
        body: [
          'President McKinley later described his own decision to a group of church leaders. He said he had prayed over what to do with the islands and had considered several choices: returning them to Spain, letting a rival power take them or leaving them to govern themselves.',
          'He rejected each one. By his account he concluded that “there was nothing left for us to do but to take them all.”[^EM06] The account was recorded some time after the event and presents the choice as a moral duty. It says little about naval bases or trade with Asia, which also weighed with officials. A historian would read it as one source among several.',
        ],
        visual: { kind: 'quote', citationId: 'EM06' },
        checkId: 'em3-q4',
      },
      {
        id: 'assumptions',
        kicker: 'The argument',
        headline: 'A claim of duty',
        body: [
          'McKinley’s explanation rested on a judgment about the Filipinos. He held that they were unfit to rule themselves and that Americans had a duty to educate and uplift them.[^em3-3] Supporters of annexation often spoke in this way, drawing on common ideas about racial hierarchy.',
          'The claim ignored important facts. Filipinos had organized a government, fielded an army against Spain and declared independence. Most were already Christians. Opponents answered that all people had a right to consent and that no nation could give liberty by taking it away.[^em3-2] The disagreement was about who counted as able to govern.',
        ],
        checkId: 'em3-q5',
      },
      {
        id: 'result',
        kicker: 'Result',
        headline: 'The empire stays',
        body: [
          'The treaty needed a two thirds vote in the Senate, and the margin was narrow. The Senate ratified it in February 1899, and the United States kept the islands.[^em3-1]',
          'The argument did not end there. Americans still disagreed about how far the rights in the Constitution reached the people of the new possessions. The empire stayed, and so did the question of what kind of republic holds colonies.[^em3-1]',
        ],
        checkId: 'em3-q6',
      },
    ],
    debate: {
      question: 'Could a republic rule colonies and stay true to itself?',
      agreed: 'The treaty passed over objections.[^em3-1]',
      positions: [
        {
          label: 'Keep',
          claim: 'Duty and strategy required it.',
          evidence: ['McKinley named rivals and disorder.[^em3-3]', 'The islands opened routes.[^em3-1]'],
        },
        {
          label: 'Release',
          claim: 'Consent is the root of government.',
          evidence: ['The league cited consent.[^em3-2]', 'Liberty was at risk.[^em3-2]'],
        },
      ],
    },
    evidence: ['EM05', 'EM06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The war ends', date: 'summer 1898' },
            { label: 'The league forms', date: '1898' },
            { label: 'The Treaty of Paris is signed', date: 'December 1898' },
            { label: 'The league adopts a platform', date: '1899' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What was the main disagreement?',
          starters: ['Supporters', 'Opponents', 'The question'],
          checklist: ['Mentions consent', 'Mentions duty or trade'],
          model: 'Supporters saw duty and strategy. Opponents saw rule without consent. The question was whether a republic may do this.',
        },
        {
          kind: 'explain',
          prompt: 'Why should we read McKinley’s account carefully?',
          starters: ['He spoke', 'He wanted', 'So'],
          checklist: ['Mentions timing', 'Mentions purpose'],
          model: 'He spoke years after the choice. He wanted to justify it. So it may not show all his motives.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM05',
          intro: 'Read this statement, then answer the questions.',
          questions: [
            {
              id: 'em3-s1',
              question: 'The authors believe imperialism',
              options: ['endangers liberty', 'guarantees prosperity', 'is required by the Constitution', 'has no cost'],
              correctIndex: 0,
              rationale: 'They call it hostile to liberty.',
            },
            {
              id: 'em3-s2',
              question: 'Their view draws on',
              options: ['the idea that government rests on consent', 'the idea that kings rule by a divine right', 'the spoils system', 'the Missouri line'],
              correctIndex: 0,
              rationale: 'They cite consent.',
            },
            {
              id: 'em3-s3',
              question: 'Supporters of empire would answer with',
              options: ['calls for a much smaller navy and army', 'claims of duty and national interest', 'a wish to restore Spanish rule', 'a ban on all trade'],
              correctIndex: 1,
              rationale: 'They spoke of duty and trade.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM06',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe McKinley’s conclusion.', model: 'He saw no option but to take the islands.' },
            { label: 'b', prompt: 'Briefly explain ONE argument against it.', model: 'Rule without consent violates republican principles.' },
            { label: 'c', prompt: 'Briefly explain ONE result of the decision.', model: 'Filipinos fought a war against American rule.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the acquisition of the Philippines departed from earlier American expansion.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how new it was.' },
            { label: 'Context', hint: 'Continental expansion.' },
            { label: 'New', hint: 'Distant colonies without statehood.' },
            { label: 'Old', hint: 'Expansion at Native expense.' },
            { label: 'Complexity', hint: 'Include the critics.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A short war ended in lasting questions.[^em3-1]', 'The nation chose to keep new lands despite a vocal opposition.[^em3-1] [^em3-2]'],
    keyEvents: [
      { date: '1898', title: 'Treaty', detail: 'New territories.' },
      { date: '1898', title: 'League', detail: 'Critics organize.' },
      { date: '1899', title: 'Platform', detail: 'The league speaks.' },
      { date: '1903', title: 'McKinley’s account', detail: 'The choice explained.' },
    ],
  },
  washington: {
    keyActors: ['McKinley', 'Expansionists'],
    strategicObjective: 'Keep the new territories.',
    underlyingAssumptions: ['Duty and trade require it.[^em3-3]'],
    internalDebates: ['How to govern them.[^em3-3]'],
    homeFrontConstraints: ['The league objected.[^em3-2]'],
  },
  hanoi: {
    keyActors: ['Anti Imperialist League'],
    strategicObjective: 'Stop the empire.',
    underlyingAssumptions: ['Consent is essential.[^em3-2]'],
    internalDebates: ['Which arguments to use.[^em3-1]'],
    homeFrontConstraints: ['The treaty had support.[^em3-1]'],
  },
  causalChain: {
    decision: { actor: 'McKinley', action: 'He chose to keep the Philippines.', date: '1898' },
    assumption: { premise: 'Islanders would accept guidance.', blindSpot: 'Many would fight for independence.' },
    result: { immediate: 'The treaty was ratified.', counterAction: 'War broke out in the islands.' },
    unintendedConsequence: 'The debate grew sharper.',
    nextDecision: 'What would it cost to hold them?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened in the new possessions?', framing: 'The Philippines rose in arms.' },
  citations: ['EM05', 'EM06', 'em3-1', 'em3-2', 'em3-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
