import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-outward',
  number: 1,
  timeframe: '1867–1898',
  leadImageId: 'mahan-portrait',
  title: 'Looking outward',
  subtitle: 'Markets, navies, missionaries and the claim that the frontier was gone',
  summary: 'By the 1890s many Americans wanted influence abroad. They sought markets, naval bases and converts. Some argued the frontier had closed. In 1898 the United States also annexed Hawaii.',
  layout: 'layered',
  sideLabels: ['Expansion', 'Restraint'],
  story: {
    objectives: {
      ah1: ['Explain why Americans looked abroad', 'Explain Mahan’s plan', 'Explain how Hawaii was annexed'],
      apush: ['Explain causes of imperialism (Topic 7.2)', 'Explain debates over expansion (Topic 7.2)', 'Explain economic motives (Topic 7.2)'],
    },
    beats: [
      {
        id: 'inward',
        kicker: 'After 1865',
        headline: 'Looking inward',
        body: [
          'For years after the Civil War most national attention went to home affairs: rebuilding the South, settling the West and building industry.[^em1-1] The State Department was small, and the navy shrank and aged. Few leaders wanted overseas commitments.',
          'There were exceptions. Secretary of State William Seward dreamed of wider American influence in the Pacific and the Americas. In 1867 he bought Alaska from Russia for 7.2 million dollars. Some newspapers mocked the purchase as Seward’s folly, since it was far away and thinly settled. Later discoveries of gold showed its worth.[^em1-1]',
        ],
        checkId: 'em1-q1',
      },
      {
        id: 'frontier',
        kicker: '1893',
        headline: 'A frontier gone',
        body: [
          'In the 1890s the historian Frederick Jackson Turner argued that the western frontier had shaped American democracy and character. He wrote that “the dominant fact in American life has been expansion.”[^EM02]',
          'Some Americans worried about what would happen without that outlet. The frontier had seemed to offer land, opportunity and a safety valve for discontent, and a severe depression after 1893 made the worry sharper.[^em1-1] Turner predicted that the same energy would seek new fields. Many readers concluded that those fields might lie overseas. His thesis also left out the Native peoples whose lands made up that frontier.',
        ],
        visual: { kind: 'quote', citationId: 'EM02' },
        checkId: 'em1-q2',
      },
      {
        id: 'mahan',
        imageId: 'mahan-portrait',
        kicker: '1890',
        headline: 'A navy to match',
        body: [
          'Alfred Thayer Mahan, a naval officer, supplied a practical plan. In an 1890 book on sea power he argued that great nations had grown rich and strong by controlling the seas.[^em1-1]',
          'He urged three things: a larger modern fleet, naval bases abroad where coal burning ships could refuel and a canal across Central America to move ships quickly between oceans. Each step supported the others. Congress passed the Naval Act of 1890 and began building modern steel warships.[^em1-1] Leaders such as Theodore Roosevelt embraced these ideas, and by 1900 the United States ranked among the leading naval powers.',
        ],
        checkId: 'em1-q3',
      },
      {
        id: 'markets',
        kicker: 'Markets',
        headline: 'Too much to sell',
        body: [
          'Economics pushed in the same direction. American factories and farms produced more than people at home bought, and exports grew quickly in the decades after the Civil War. The depression of the 1890s, with its closed banks and idle workers, made many business leaders look abroad.',
          'Senator Albert Beveridge put it bluntly: “Therefore we must find new markets.”[^EM01] Missionaries and reformers added other motives. They hoped to spread Christianity and American ways, often with the belief that other peoples were less advanced. Trade, religion, strategy and ideas about race worked together, and historians still debate which mattered most.[^em1-1]',
        ],
        visual: { kind: 'quote', citationId: 'EM01' },
        checkId: 'em1-q4',
      },
      {
        id: 'hawaii',
        imageId: 'liliuokalani',
        kicker: '1893',
        headline: 'Trouble in Hawaii',
        body: [
          'Hawaii showed these forces at work. American planters had built a large sugar industry there and gained great political influence, and they depended on selling to the United States. Queen Liliuokalani wanted to restore the power of the monarchy and of native Hawaiians.[^em1-1]',
          'In 1893 the planters moved against her. With help from the American minister and the presence of United States marines, they overthrew the queen and set up their own government. They asked at once to join the United States.[^em1-1] The event raised a question that would return often: whether Americans should take land against the wishes of the people who lived there.',
        ],
        checkId: 'em1-q5',
      },
      {
        id: 'annex',
        kicker: '1898',
        headline: 'Annexation',
        body: [
          'Annexation did not follow immediately. The way the queen had been removed troubled many Americans, and the matter stayed unsettled for several years.[^em1-1]',
          'War with Spain changed the argument. In 1898 the fleet was fighting in the Philippines, and Hawaii looked like an essential stopping place across the Pacific. Congress annexed the islands that year.[^em1-1] Native Hawaiians had protested, but they were not given a vote on the question. A new overseas empire was taking shape, built from economic interest and naval strategy.',
        ],
        checkId: 'em1-q6',
      },
    ],
    debate: {
      question: 'Was expansion mainly about money or about ideals?',
      agreed: 'Speakers gave both reasons.[^em1-2]',
      positions: [
        {
          label: 'Markets',
          claim: 'Surplus goods needed buyers.',
          evidence: ['Beveridge spoke of markets.[^em1-2]', 'Sugar interests acted in Hawaii.[^em1-1]'],
        },
        {
          label: 'Mission',
          claim: 'A sense of destiny moved others.',
          evidence: ['Beveridge spoke of God.[^em1-2]', 'Turner tied identity to expansion.[^em1-1]'],
        },
      ],
    },
    evidence: ['EM01', 'EM02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Seward buys Alaska', date: '1867' },
            { label: 'Mahan publishes on sea power', date: '1890' },
            { label: 'Turner gives his frontier thesis', date: '1893' },
            { label: 'The United States annexes Hawaii', date: '1898' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did some Americans want a bigger navy?',
          starters: ['Mahan', 'He', 'So'],
          checklist: ['Mentions trade or power', 'Mentions bases or ships'],
          model: 'Mahan argued sea power made nations strong. He called for ships and bases. So Congress built a modern fleet.',
        },
        {
          kind: 'explain',
          prompt: 'How did economics push expansion?',
          starters: ['Factories', 'They', 'This'],
          checklist: ['Mentions surplus', 'Mentions markets'],
          model: 'Factories made more than Americans bought. Leaders wanted buyers abroad. This encouraged overseas ambitions.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM01',
          intro: 'Read this passage, then answer the questions.',
          questions: [
            {
              id: 'em1-s1',
              question: 'The speaker’s main point is that',
              options: [
                'the nation should stop making so many goods',
                'farmers are producing too little',
                'surplus production calls for new markets',
                'tariffs should be ended everywhere',
              ],
              correctIndex: 2,
              rationale: 'He links surplus to markets.',
            },
            {
              id: 'em1-s2',
              question: 'The argument would support',
              options: ['returning Hawaii to its queen', 'shrinking the navy', 'closing foreign ports', 'overseas expansion'],
              correctIndex: 3,
              rationale: 'New markets might require new ties.',
            },
            {
              id: 'em1-s3',
              question: 'A critic would most likely reply that',
              options: ['markets are never needed', 'the frontier still had no settlers', 'empire violates self government', 'the navy was too large'],
              correctIndex: 2,
              rationale: 'Anti imperialists raised this point.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM02',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Turner’s claim.', model: 'Expansion had been the central fact of American life.' },
            { label: 'b', prompt: 'Briefly explain ONE other motive for looking abroad.', model: 'Finding markets or building naval power.' },
            { label: 'c', prompt: 'Briefly explain ONE event that shows the new outlook.', model: 'The annexation of Hawaii in 1898.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which economic motives drove American expansion from 1867 to 1898.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much economics mattered.' },
            { label: 'Context', hint: 'Attention on the West after the war.' },
            { label: 'Economics', hint: 'Markets and sugar.' },
            { label: 'Other causes', hint: 'Navy strategy and mission.' },
            { label: 'Complexity', hint: 'Weigh together.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Older inward habits gave way to talk of markets and fleets.[^em1-1]',
      'Hawaii showed how private interests could pull the nation abroad.[^em1-1]',
    ],
    keyEvents: [
      { date: '1867', title: 'Alaska', detail: 'Seward buys it.' },
      { date: '1890', title: 'Naval Act', detail: 'A modern fleet begins.' },
      { date: '1893', title: 'Hawaii coup', detail: 'The queen is overthrown.' },
      { date: '1898', title: 'Annexation', detail: 'Hawaii joins.' },
    ],
  },
  washington: {
    keyActors: ['Mahan', 'Beveridge'],
    strategicObjective: 'Make the nation a sea and trade power.',
    underlyingAssumptions: ['Power needs bases and markets.[^em1-1]'],
    internalDebates: ['How far to go.[^em1-2]'],
    homeFrontConstraints: ['Many preferred to stay home.[^em1-1]'],
  },
  hanoi: {
    keyActors: ['Queen Liliuokalani'],
    strategicObjective: 'Keep Hawaiian self rule.',
    underlyingAssumptions: ['Planters have too much power.[^em1-1]'],
    internalDebates: ['How to resist.[^em1-1]'],
    homeFrontConstraints: ['American backing for the coup.[^em1-1]'],
  },
  causalChain: {
    decision: { actor: 'American planters', action: 'They overthrew the Hawaiian queen.', date: '1893' },
    assumption: { premise: 'The United States would annex the islands quickly.', blindSpot: 'Debate would delay it for years.' },
    result: { immediate: 'The coup succeeded.', counterAction: 'Washington waited five years.' },
    unintendedConsequence: 'War made annexation attractive.',
    nextDecision: 'What would the nation take next?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What pushed the nation into war with Spain?', framing: 'Cuba, ninety miles away, was in revolt.' },
  citations: ['EM01', 'EM02', 'em1-1', 'em1-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
