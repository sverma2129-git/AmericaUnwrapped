import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-entry',
  number: 2,
  timeframe: 'January to April 1917',
  leadImageId: 'zimmermann',
  title: 'Going to war',
  subtitle: 'Submarines return, a secret telegram leaks and Wilson asks Congress to act',
  summary: 'In 1917 Germany resumed all-out submarine warfare. A secret German offer to Mexico became public. Wilson asked for war to make the world safe for democracy. Congress agreed in April.',
  layout: 'layered',
  sideLabels: ['War', 'Peace'],
  story: {
    objectives: {
      ah1: ['Explain Germany’s gamble', 'Explain the Zimmermann telegram', 'Analyze Wilson’s reasons'],
      apush: ['Explain causes of American entry (Topic 7.5)', 'Explain Wilson’s ideals (Topic 7.5)', 'Explain public opinion and war (Topic 7.5)'],
    },
    beats: [
      {
        id: 'gamble',
        kicker: 'January 1917',
        headline: 'Germany’s gamble',
        body: [
          'By early 1917 Germany was short of food and tired of a war it could not finish on land. Its leaders decided to sink ships again without limit, including neutral ships near Britain and France.[^gw2-4]',
          'They knew this would likely bring the United States into the war. They bet that they could starve Britain into surrender before American troops could arrive in large numbers.[^gw2-4] It was a gamble with a clear timetable. Wilson broke off relations with Germany but still did not ask for war.',
        ],
        checkId: 'gw2-q1',
      },
      {
        id: 'telegram',
        imageId: 'zimmermann',
        kicker: 'A secret offer',
        headline: 'The telegram',
        body: [
          'Then came a second shock. Arthur Zimmermann, a German leader, sent a secret note meant for the government of Mexico. It proposed that if war came with the United States, the two nations could “make war together, make peace together.”[^GW03] [^gw2-2]',
          'In return Germany offered money and help. Mexico could take back the land it had lost long before: Texas, New Mexico and Arizona.[^gw2-1] Mexico, still in the middle of a revolution, had no real means to do this and did not accept. The offer alarmed Americans anyway.',
        ],
        visual: { kind: 'quote', citationId: 'GW03' },
        checkId: 'gw2-q2',
      },
      {
        id: 'public',
        kicker: 'March',
        headline: 'Anger rises',
        body: [
          'British agents caught the note and broke its code. They passed it to Washington, and American papers printed the news on March 1, 1917.[^gw2-2] Many people who had paid little heed to a war in Europe now saw a threat to their own borders.',
          'Events at sea added to the anger. A U-boat had sunk the American ship Laconia in February, and more American ships went down in late March.[^gw2-1] Lives were lost. By then the choice seemed to many to be between fighting back and giving up the right to sail the seas.',
        ],
        checkId: 'gw2-q3',
      },
      {
        id: 'message',
        imageId: 'war-message',
        kicker: 'April 2',
        headline: 'The war message',
        body: [
          'On April 2 Wilson went before Congress to ask for war. He did not rest his case on the ships alone. He set a larger aim and said, “The world must be made safe for democracy.”[^GW04] [^gw2-3]',
          'This mattered for what came later. Wilson presented the war as a fight for the way nations should live together, not for land or revenge. That goal stirred many Americans. It also raised high hopes, and the peace treaty would be judged against them.[^gw2-3]',
        ],
        visual: { kind: 'quote', citationId: 'GW04' },
        checkId: 'gw2-q4',
      },
      {
        id: 'reasons',
        kicker: 'His case',
        headline: 'Right over peace',
        body: [
          'Wilson said the German attacks were a war against all nations, since they struck neutrals as well as enemies. He said the United States wanted no conquest and no payment for itself.[^gw2-3]',
          'He admitted that war was a fearful thing, but told Congress that “the right is more precious than peace.”[^GW05] Historians point to other forces too: trade and loans with the Allies, British control of the news from Europe and shared ties of language. A strong essay weighs these causes and does not pick only one.',
        ],
        visual: { kind: 'quote', citationId: 'GW05' },
        checkId: 'gw2-q5',
      },
      {
        id: 'vote',
        kicker: 'April 6',
        headline: 'Congress decides',
        body: [
          'Congress debated for several days. Some members argued that the country was being drawn in by bankers and arms makers, or that its own trade had put ships in danger.',
          'Congress declared war on April 6, 1917. Fifty-six members voted no.[^gw2-1] Among them was Jeannette Rankin, the first woman elected to Congress.[^gw2-1] The margin was wide, but the dissent mattered. It showed that the country entered the war without full agreement, and the government would soon work hard to win support.',
        ],
        checkId: 'gw2-q6',
      },
    ],
    debate: {
      question: 'Did the country go to war for ideals or for interests?',
      agreed: 'Wilson spoke of ideals, while ships and trade were also at stake.[^gw2-3]',
      positions: [
        {
          label: 'Ideals',
          claim: 'He spoke of democracy and rights.',
          evidence: ['The message promised no conquest.[^gw2-3]', 'He spoke of small nations.[^gw2-3]'],
        },
        {
          label: 'Interests',
          claim: 'Ships, lives and security forced the choice.',
          evidence: ['Submarines hit American ships.[^gw2-1]', 'The telegram threatened territory.[^gw2-2]'],
        },
      ],
    },
    evidence: ['GW04', 'GW03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Germany resumes unlimited submarine war', date: 'February 1917' },
            { label: 'The telegram is made public', date: 'March 1917' },
            { label: 'Wilson asks for war', date: 'April 2, 1917' },
            { label: 'Congress declares war', date: 'April 6, 1917' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What pushed the country into war?',
          starters: ['Germany', 'Then', 'So'],
          checklist: ['Mentions submarines', 'Mentions the telegram'],
          model: 'Germany sank ships again. Then its offer to Mexico leaked. So Wilson asked for war.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Wilson speak of democracy?',
          starters: ['He', 'This', 'Many'],
          checklist: ['Mentions purpose', 'Mentions public support'],
          model: 'He wanted a higher purpose than revenge. This could win support. Many would sacrifice for an ideal.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW05',
          intro: 'Read this phrase from the war message, then answer the questions.',
          questions: [
            {
              id: 'gw2-s1',
              question: 'The speaker is defending a choice to',
              options: ['go to war', 'sign a trade pact', 'cut the army', 'leave the League'],
              correctIndex: 0,
              rationale: 'He asked Congress to act.',
            },
            {
              id: 'gw2-s2',
              question: 'The phrase appeals most to',
              options: ['private profit', 'local custom', 'party loyalty', 'moral duty'],
              correctIndex: 3,
              rationale: 'It ranks right above peace.',
            },
            {
              id: 'gw2-s3',
              question: 'A critic of the war might answer that',
              options: [
                'peace never had any value to anyone at all',
                'ideals abroad ignored wrongs at home',
                'the country had no army at all',
                'the enemy had no submarines',
              ],
              correctIndex: 1,
              rationale: 'Some made this point.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW04',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the goal Wilson states.', model: 'Making the world safe for democracy.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE event that led to the speech.',
              model: 'Unlimited submarine warfare or the Zimmermann telegram.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE reason some Americans disagreed.',
              model: 'They saw it as a foreign war or doubted its democratic aims.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which German actions caused American entry into the war.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh German actions.' },
            { label: 'Context', hint: 'Neutrality since 1914.' },
            { label: 'German acts', hint: 'Submarines and the telegram.' },
            { label: 'Other causes', hint: 'Trade, loans and ideals.' },
            { label: 'Complexity', hint: 'Show how they link.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Germany took a risk that drew in a new enemy.[^gw2-2]', 'Wilson turned a choice about ships into a cause about democracy.[^gw2-3]'],
    keyEvents: [
      { date: 'January 1917', title: 'Telegram', detail: 'Sent to Mexico.' },
      { date: 'March 1917', title: 'News', detail: 'It is published.' },
      { date: 'April 2', title: 'Message', detail: 'Wilson speaks.' },
      { date: 'April 6', title: 'War', detail: 'Congress votes.' },
    ],
  },
  washington: {
    keyActors: ['Woodrow Wilson'],
    strategicObjective: 'Defend rights and shape the peace.',
    underlyingAssumptions: ['Germany attacks all nations.[^gw2-3]'],
    internalDebates: ['Whether arms alone would do.[^gw2-3]'],
    homeFrontConstraints: ['A divided public.[^gw2-1]'],
  },
  hanoi: {
    keyActors: ['German leaders'],
    strategicObjective: 'Win quickly.',
    underlyingAssumptions: ['Submarines can starve Britain.[^gw2-2]'],
    internalDebates: ['Whether to risk American entry.[^gw2-2]'],
    homeFrontConstraints: ['Time was short.[^gw2-2]'],
  },
  causalChain: {
    decision: { actor: 'Zimmermann', action: 'He offered Mexico an alliance.', date: 'January 1917' },
    assumption: { premise: 'Mexico would tie down American forces.', blindSpot: 'The message would leak and backfire.' },
    result: { immediate: 'Britain decoded it.', counterAction: 'Americans were outraged.' },
    unintendedConsequence: 'Congress declared war.',
    nextDecision: 'How would the nation raise an army?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the country raise an army?', framing: 'The United States had a small one in 1917.' },
  citations: ['GW03', 'GW04', 'GW05', 'gw2-1', 'gw2-2', 'gw2-4', 'gw2-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
