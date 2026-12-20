import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-asia',
  number: 5,
  timeframe: '1899–1909',
  leadImageId: 'open-door-cartoon',
  title: 'The Open Door in Asia',
  subtitle: 'Trade in China, a rebellion, a peace with Japan and a naval tour',
  summary: 'Other powers were dividing China into zones of influence. Hay’s Open Door notes asked for equal trade. Americans helped crush the Boxers. Roosevelt brokered a peace and sent the fleet to show strength.',
  layout: 'layered',
  sideLabels: ['Open trade', 'Spheres'],
  story: {
    objectives: {
      ah1: ['Explain the Open Door policy', 'Explain the Boxer Rebellion', 'Explain Roosevelt’s policy toward Japan'],
      apush: [
        'Explain economic motives in Asia (Topic 7.2)',
        'Explain the effects of American power (Topic 7.3)',
        'Explain relations with Japan and China (Topic 7.3)',
      ],
    },
    beats: [
      {
        id: 'spheres',
        kicker: 'China',
        headline: 'Spheres of influence',
        body: [
          'The Philippines put the United States close to China, a huge market that several powers were already dividing. Britain, France, Germany, Russia and Japan had claimed spheres of influence, zones where each controlled ports, railroads and trade.[^em5-1]',
          'China’s government was too weak to prevent it. American merchants and manufacturers feared that they would be shut out of these zones, just when they hoped to sell surplus goods abroad.[^em5-1] The United States had no zone of its own and was not prepared to fight for one, so it looked for another way.',
        ],
        checkId: 'em5-q1',
      },
      {
        id: 'opendoor',
        imageId: 'open-door-cartoon',
        kicker: '1899',
        headline: 'The Open Door',
        body: [
          'In 1899 Secretary of State John Hay sent notes to the powers asking them to keep trade equal within their spheres. Ships and goods of all nations should pay the same port fees and railroad charges. These became known as the Open Door notes.[^em5-1]',
          'The replies were guarded, but Hay announced that the principle had been accepted. The policy sought commercial access without the cost of holding territory. Textbook authors write that “American businesses wanted the whole market, not just a share of it.”[^EM09] It was a different form of influence from colonial rule.',
        ],
        visual: { kind: 'quote', citationId: 'EM09' },
        checkId: 'em5-q2',
      },
      {
        id: 'boxers',
        imageId: 'boxer-troops',
        kicker: '1900',
        headline: 'The Boxers',
        body: [
          'Many Chinese resented foreign control and the work of missionaries. In 1900 a movement called the Boxers attacked foreigners and Chinese Christians. They trapped foreign diplomats in Beijing.[^em5-1]',
          'American troops joined British, German, Japanese and other forces. Together they broke the siege and crushed the rising. McKinley sent them without asking Congress, a step later presidents would point to when using force on their own authority.[^em5-3] Afterward Hay issued a further note supporting China’s territorial integrity, to discourage the powers from carving it up completely.[^em5-1]',
        ],
        checkId: 'em5-q3',
      },
      {
        id: 'peace',
        kicker: '1905',
        headline: 'A peace at Portsmouth',
        body: [
          'Japan’s rise changed the balance in Asia. In 1904 it went to war with Russia over influence in Manchuria and Korea and won a series of striking victories.',
          'Theodore Roosevelt, who had become president in 1901, did not want either side to dominate the region. In 1905 he brought Russia and Japan together at Portsmouth, New Hampshire, and helped end their war. He won the Nobel Peace Prize.[^em5-2] The settlement showed that the United States now expected a say in Asian affairs. It also left some Japanese resentful, and relations grew more difficult in later years.',
        ],
        checkId: 'em5-q4',
      },
      {
        id: 'stick',
        kicker: 'His motto',
        headline: 'Quiet strength',
        body: [
          'Roosevelt brought energy and a clear outlook to foreign policy. He liked to quote a saying: “speak softly, and carry a big stick, and you will go far.”[^EM10]',
          'The idea was that diplomacy should be polite but backed by force that others could see. A country with a strong navy would not need to threaten often. In Asia, where American power was limited, Roosevelt mostly relied on negotiation and agreements with Japan. Closer to home, where American strength was far greater, he was much more willing to act on his own.',
        ],
        visual: { kind: 'quote', citationId: 'EM10' },
        checkId: 'em5-q5',
      },
      {
        id: 'fleet',
        imageId: 'great-white-fleet',
        kicker: '1907–1909',
        headline: 'The Great White Fleet',
        body: [
          'Roosevelt wanted other nations to see what the new navy could do. In December 1907 a fleet of white painted battleships set out on a voyage around the world that lasted until February 1909.[^em5-2]',
          'The Great White Fleet made friendly calls at many ports, including in Japan, where it was warmly received. The message was still clear: the United States could send great naval power into the Pacific.[^em5-2] The voyage also showed Congress and the public the value of the fleet, and it exposed how much the navy depended on foreign ships and ports for coal.',
        ],
        checkId: 'em5-q6',
      },
    ],
    debate: {
      question: 'Was the Open Door generous or self serving?',
      agreed: 'It asked for equal trade for all.[^em5-1]',
      positions: [
        {
          label: 'Generous',
          claim: 'It opposed carving up China.',
          evidence: ['It asked for equal access.[^em5-1]', 'It avoided new colonies.[^em5-1]'],
        },
        {
          label: 'Self serving',
          claim: 'It served American trade.',
          evidence: ['Businesses wanted the whole market.[^em5-1]', 'Troops protected access.[^em5-3]'],
        },
      ],
    },
    evidence: ['EM09', 'EM10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Hay sends the Open Door notes', date: '1899' },
            { label: 'Troops enter China against the Boxers', date: '1900' },
            { label: 'Roosevelt ends the Russian and Japanese war', date: '1905' },
            { label: 'The fleet tours the world', date: '1907 to 1909' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Hay write the notes?',
          starters: ['Other powers', 'He', 'So'],
          checklist: ['Mentions China', 'Mentions trade'],
          model: 'Other powers were dividing China. He wanted American goods to get in. So he asked for equal access.',
        },
        {
          kind: 'explain',
          prompt: 'How did Roosevelt use strength in Asia?',
          starters: ['He', 'He also', 'This'],
          checklist: ['Mentions peace talks', 'Mentions the fleet'],
          model: 'He brokered peace. He also sent the fleet. This showed the country’s reach.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM10',
          intro: 'Read this proverb, then answer the questions.',
          questions: [
            {
              id: 'em5-s1',
              question: 'The speaker favors',
              options: ['ending all armed forces', 'loud threats in every case', 'isolation from all nations', 'diplomacy backed by power'],
              correctIndex: 3,
              rationale: 'Soft talk and a big stick.',
            },
            {
              id: 'em5-s2',
              question: 'An example of the idea in Asia is',
              options: ['the purchase of Alaska', 'the Teller Amendment', 'the fleet’s tour', 'the anti imperial platform'],
              correctIndex: 2,
              rationale: 'It showed power.',
            },
            {
              id: 'em5-s3',
              question: 'A critic might say the approach',
              options: ['relied on threats to get its way', 'ignored every military need of the country', 'never involved trade', 'was too timid'],
              correctIndex: 0,
              rationale: 'Threats underlie it.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM09',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'American firms wanted all of China’s market.' },
            { label: 'b', prompt: 'Briefly explain ONE action the government took in China.', model: 'Hay’s notes or troops against the Boxers.' },
            { label: 'c', prompt: 'Briefly explain ONE action toward Japan.', model: 'Peace talks or the fleet’s tour.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which economic interests shaped American policy in Asia from 1899 to 1909.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh economics.' },
            { label: 'Context', hint: 'The Philippines as a base.' },
            { label: 'Trade', hint: 'The Open Door.' },
            { label: 'Other motives', hint: 'Strategy and balance.' },
            { label: 'Complexity', hint: 'Include Japan.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['The nation sought trade in Asia without carving out more colonies.[^em5-1]', 'Peace talks and battleships carried its message.[^em5-2]'],
    keyEvents: [
      { date: '1899', title: 'Open Door', detail: 'Hay’s notes.' },
      { date: '1900', title: 'Boxers', detail: 'Troops enter China.' },
      { date: '1905', title: 'Portsmouth', detail: 'Peace for Russia and Japan.' },
      { date: '1907', title: 'Fleet', detail: 'A world tour begins.' },
    ],
  },
  washington: {
    keyActors: ['John Hay', 'Theodore Roosevelt'],
    strategicObjective: 'Keep China open and balance Japan.',
    underlyingAssumptions: ['Trade serves the nation.[^em5-1]'],
    internalDebates: ['When to use force.[^em5-2]'],
    homeFrontConstraints: ['Other powers held zones.[^em5-1]'],
  },
  hanoi: {
    keyActors: ['Boxers'],
    strategicObjective: 'Drive out foreigners.',
    underlyingAssumptions: ['Foreign power harms China.[^em5-1]'],
    internalDebates: ['Whether to fight.[^em5-1]'],
    homeFrontConstraints: ['Foreign armies.[^em5-1]'],
  },
  causalChain: {
    decision: { actor: 'The Boxers', action: 'They rose against foreigners.', date: '1900' },
    assumption: { premise: 'China would expel outsiders.', blindSpot: 'Armies would crush them.' },
    result: { immediate: 'Foreign troops arrived.', counterAction: 'China stayed open to trade.' },
    unintendedConsequence: 'American reach in Asia grew.',
    nextDecision: 'How did the nation act near home?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did Roosevelt do closer to home?', framing: 'A canal across Panama was next.' },
  citations: ['EM09', 'EM10', 'em5-1', 'em5-2', 'em5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
