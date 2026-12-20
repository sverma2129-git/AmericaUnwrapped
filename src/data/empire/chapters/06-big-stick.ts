import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-big-stick',
  number: 6,
  timeframe: '1901–1904',
  leadImageId: 'big-stick-cartoon',
  title: 'The big stick close to home',
  subtitle: 'Cuba limited, Panama split from Colombia and a claim to police the hemisphere',
  summary: 'Cuba had to accept limits. The United States helped Panama split from its ruler and then built a canal. Roosevelt also claimed a right to police the area.',
  layout: 'layered',
  sideLabels: ['Order', 'Sovereignty'],
  story: {
    objectives: {
      ah1: ['Explain the limits on Cuba', 'Explain how the canal was gained', 'Explain the corollary'],
      apush: [
        'Explain American influence in Latin America (Topic 7.3)',
        'Explain changes to the Monroe Doctrine (Topic 7.3)',
        'Explain responses to American power (Topic 7.3)',
      ],
    },
    beats: [
      {
        id: 'platt',
        kicker: '1901–1903',
        headline: 'Limits on Cuba',
        body: [
          'The Teller Amendment had ruled out taking Cuba, but the United States did not simply leave. American troops occupied the island for several years. Congress then required Cubans to accept the Platt Amendment as part of their new constitution before the troops withdrew.[^em6-1]',
          'It let the United States step in for “the preservation of Cuban independence.”[^EM11] It also limited Cuba’s power to make treaties and borrow money, and it led to an American naval base at Guantanamo Bay. Cuba was independent in name, while the United States kept much say over its affairs.[^em6-1]',
        ],
        visual: { kind: 'quote', citationId: 'EM11' },
        checkId: 'em6-q1',
      },
      {
        id: 'route',
        kicker: 'The dream',
        headline: 'A canal',
        body: [
          'The war had shown how long it took warships to sail around South America. A canal across Central America would join the two oceans, helping both trade and the navy, as Mahan had urged.[^em6-2]',
          'Panama, then part of Colombia, was a favored route, and a French company had already tried to dig there and failed. The United States negotiated a treaty with Colombia’s government, but the Colombian senate rejected it, objecting to the payment and to the loss of control over its own land.[^em6-2] Roosevelt was furious at the delay.',
        ],
        checkId: 'em6-q2',
      },
      {
        id: 'panama',
        imageId: 'big-stick-cartoon',
        kicker: '1903',
        headline: 'Panama breaks away',
        body: [
          'Many people in Panama wanted the canal and had their own complaints about Colombia. They made plans to revolt. In November 1903 Panama declared itself free.[^em6-2]',
          'American warships kept Colombian troops from landing. Roosevelt accepted the new nation within days. Its agents then signed a treaty. It gave the United States control of a canal zone. The price was 10 million dollars and 250,000 dollars a year.[^em6-2] Many Latin Americans saw the episode as proof that the United States would use force to get what it wanted.',
        ],
        checkId: 'em6-q3',
      },
      {
        id: 'canal',
        imageId: 'panama-canal',
        kicker: '1904',
        headline: 'Building it',
        body: [
          'Work began in 1904. The first great obstacle was disease, since yellow fever and malaria had killed thousands during the French attempt. Doctors and engineers attacked the mosquitoes that carried both, draining standing water and screening buildings, and deaths fell sharply.[^em6-2]',
          'Large numbers of workers cut through mountains and built huge locks. The canal opened in 1914.[^em6-2] It shortened voyages between the coasts by thousands of miles and made the Caribbean even more important to American strategy.',
        ],
        checkId: 'em6-q4',
      },
      {
        id: 'debts',
        kicker: 'Europe’s threat',
        headline: 'Debts and gunboats',
        body: [
          'The canal raised the stakes in the region. Some nations nearby owed large debts to lenders in Europe. In the early 1900s European powers sometimes used warships to force payment, as when they blockaded Venezuela.[^em6-3]',
          'Roosevelt worried that a European navy that came to collect might stay. A foreign base near the canal would threaten American security. The old Monroe Doctrine told Europeans not to colonize or interfere, but it did not say what should happen when an American nation failed to pay what it owed.[^em6-3]',
        ],
        checkId: 'em6-q5',
      },
      {
        id: 'corollary',
        kicker: '1904',
        headline: 'A police power',
        body: [
          'In 1904 Roosevelt gave his answer. He spoke of nations in the Americas that behaved badly or fell into disorder. The United States, he said, might have to step in, even if it did not wish to. This would be “the exercise of an international police power.”[^EM12]',
          'This addition became known as the Roosevelt Corollary. It stretched the Monroe Doctrine, a warning to Europe, into a claim that the United States could intervene in its neighbors’ affairs.[^em6-3] The first use came in the Dominican Republic. There American officials took charge of collecting import taxes so that lenders could be paid. Later presidents relied on the same claim.',
        ],
        visual: { kind: 'quote', citationId: 'EM12' },
        checkId: 'em6-q6',
      },
    ],
    debate: {
      question: 'Did the big stick keep the peace or violate rights?',
      agreed: 'The nation acted boldly near home.[^em6-2]',
      positions: [
        {
          label: 'Order',
          claim: 'It kept Europe out and built a canal.',
          evidence: ['It blocked European force.[^em6-3]', 'The canal served trade.[^em6-2]'],
        },
        { label: 'Rights', claim: 'It overrode other nations.', evidence: ['Colombia lost Panama.[^em6-2]', 'Cuba accepted limits.[^em6-1]'] },
      ],
    },
    evidence: ['EM11', 'EM12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Congress sets Platt terms for Cuba', date: '1901' },
            { label: 'Panama revolts', date: 'November 1903' },
            { label: 'Canal work begins', date: '1904' },
            { label: 'Roosevelt states his corollary', date: 'December 1904' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the United States get the canal?',
          starters: ['Colombia', 'Panama', 'Then'],
          checklist: ['Mentions the treaty', 'Mentions warships'],
          model: 'Colombia rejected the terms. Panama rebelled with American warships nearby. Then Roosevelt recognized it.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the corollary change the Monroe Doctrine?',
          starters: ['Monroe', 'Roosevelt', 'So'],
          checklist: ['Mentions Europe', 'Mentions police power'],
          model: 'Monroe told Europe to stay out. Roosevelt said the United States could act inside. So the doctrine became broader.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM12',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'em6-s1',
              question: 'The phrase means the United States could',
              options: ['leave the region entirely alone', 'join Europe as partner', 'act as enforcer in the region', 'end all trade'],
              correctIndex: 2,
              rationale: 'It speaks of police power.',
            },
            {
              id: 'em6-s2',
              question: 'It expanded which earlier idea?',
              options: ['the Missouri Compromise', 'the Monroe Doctrine', 'the Teller Amendment', 'the Open Door'],
              correctIndex: 1,
              rationale: 'It was a corollary.',
            },
            {
              id: 'em6-s3',
              question: 'A likely result was',
              options: ['more American interventions', 'fewer troops sent to the region', 'local control of the canal', 'a quick end to all debts'],
              correctIndex: 0,
              rationale: 'Intervention followed.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM11',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the amendment allowed.', model: 'Intervention to protect independence and order.' },
            { label: 'b', prompt: 'Briefly explain ONE way it differed from the Teller pledge.', model: 'It gave ongoing control over Cuban affairs.' },
            { label: 'c', prompt: 'Briefly explain ONE other use of American power near home.', model: 'Panama’s revolt or the corollary.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the United States changed its role in Latin America from 1898 to 1904.',
          reasoning: 'Change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'The Monroe Doctrine.' },
            { label: 'Change', hint: 'Platt, Panama, corollary.' },
            { label: 'Continuity', hint: 'Older claim against Europe.' },
            { label: 'Complexity', hint: 'Include Latin American views.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Strength was used to shape neighbors’ affairs.[^em6-1] [^em6-2]', 'A canal and a new doctrine marked the era.[^em6-3]'],
    keyEvents: [
      { date: '1901', title: 'Platt', detail: 'Terms for Cuba.' },
      { date: '1903', title: 'Panama', detail: 'A new nation.' },
      { date: '1904', title: 'Canal work', detail: 'Digging begins.' },
      { date: '1904', title: 'Corollary', detail: 'A police power claimed.' },
    ],
  },
  washington: {
    keyActors: ['Theodore Roosevelt'],
    strategicObjective: 'Secure a canal and keep Europe out.',
    underlyingAssumptions: ['Order serves all.[^em6-3]'],
    internalDebates: ['How much force to use.[^em6-2]'],
    homeFrontConstraints: ['Other nations objected.[^em6-2]'],
  },
  hanoi: {
    keyActors: ['Colombia', 'Cuba'],
    strategicObjective: 'Keep control of their land.',
    underlyingAssumptions: ['Sovereignty matters.[^em6-2]'],
    internalDebates: ['Whether to accept terms.[^em6-1]'],
    homeFrontConstraints: ['American warships and troops.[^em6-2]'],
  },
  causalChain: {
    decision: { actor: 'Roosevelt', action: 'He backed Panama’s revolt.', date: '1903' },
    assumption: { premise: 'Colombia would accept the loss.', blindSpot: 'It would protest for years.' },
    result: { immediate: 'Panama became a nation.', counterAction: 'The canal was built.' },
    unintendedConsequence: 'American power in the region grew.',
    nextDecision: 'What came after Roosevelt?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could money replace force?', framing: 'Taft and Wilson tried different methods.' },
  citations: ['EM11', 'EM12', 'em6-1', 'em6-2', 'em6-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
