import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-entry',
  number: 2,
  timeframe: '1939–1941',
  leadImageId: 'pearl-harbor',
  title: 'Drawn into the war',
  subtitle: 'Lend-Lease, the Atlantic Charter and the attack on Pearl Harbor',
  summary: 'War broke out in Europe in 1939. The United States sent help to Britain. Japan attacked Pearl Harbor in December 1941, and Congress declared war.',
  layout: 'layered',
  sideLabels: ['Aid', 'War'],
  story: {
    objectives: {
      ah1: ['Explain aid to the Allies', 'Explain war aims', 'Explain why the country entered'],
      apush: ['Explain American entry into the war (Topic 7.12)', 'Explain war aims (Topic 7.12)', 'Explain cause and effect (Topic 7.12)'],
    },
    beats: [
      {
        id: 'war',
        imageId: 'poland-1939',
        kicker: '1939',
        headline: 'War in Europe',
        body: [
          'In September 1939 Germany invaded Poland, and Britain and France declared war. Within a year German forces had overrun much of western Europe, including France. Britain stood nearly alone.[^ww2-1]',
          'Congress changed the law. Warring nations could now buy arms if they paid in cash and carried the goods away in their own ships. This was called cash and carry.[^ww2-1] It favored Britain, which controlled the sea. The United States was still neutral in name, but it had begun to choose a side.',
        ],
        checkId: 'ww2-q1',
      },
      {
        id: 'freedoms',
        imageId: 'four-freedoms',
        kicker: 'January 1941',
        headline: 'Four freedoms',
        body: [
          'Roosevelt set out to explain what was at stake. In January 1941 he told Congress that he hoped for “a world founded upon four essential human freedoms.”[^WW06] [^ww2-2]',
          'These were freedom of speech, freedom of worship, freedom from want and freedom from fear.[^WW06] [^ww2-2] The speech linked the New Deal idea of economic security with older rights. It gave a moral reason to help nations under attack. Posters and paintings later spread the four ideas, and many Americans used them to ask for freedom at home too.',
        ],
        visual: { kind: 'quote', citationId: 'WW06' },
        checkId: 'ww2-q2',
      },
      {
        id: 'lend',
        kicker: '1941',
        headline: 'Lend-Lease',
        body: [
          'Britain was running out of money to pay for weapons. Roosevelt argued that helping it was a way to defend the United States.',
          'In 1941 Congress passed Lend-Lease. It let the country lend or lease war goods to Britain and others whose defense mattered to American safety.[^ww2-1] Aid later went to China and the Soviet Union too. Opponents said it would lead to war. It did draw the country closer, as American ships escorted convoys and clashed with German submarines in the Atlantic.',
        ],
        checkId: 'ww2-q3',
      },
      {
        id: 'charter',
        imageId: 'charter-meeting',
        kicker: 'August 1941',
        headline: 'A shared goal',
        body: [
          'In August 1941, before the United States was at war, Roosevelt met the British leader Winston Churchill at sea. They agreed on a statement of aims known as the Atlantic Charter.[^ww2-4]',
          'It backed “the right of all peoples to choose the form of government under which they will live.”[^WW04] [^ww2-4] It also spoke against seizing land and for freer trade.',
        ],
        visual: { kind: 'quote', citationId: 'WW04' },
        checkId: 'ww2-q4',
      },
      {
        id: 'attack',
        imageId: 'pearl-harbor',
        kicker: 'December 7, 1941',
        headline: 'Pearl Harbor',
        body: [
          'Relations with Japan had grown worse as it moved into Southeast Asia. The United States cut off sales of oil and other key goods. Japan’s leaders decided to strike before their supplies ran out.[^ww2-3]',
          'On December 7, 1941, while talks were still going on, Japanese planes attacked the naval base at Pearl Harbor in Hawaii.[^ww2-3] More than two thousand Americans died, and many ships and planes were wrecked. The aircraft carriers were away at sea, which proved very important in the months that followed.',
        ],
        checkId: 'ww2-q5',
      },
      {
        id: 'declare',
        imageId: 'war-signing',
        kicker: 'The next day',
        headline: 'War declared',
        body: [
          'The next day Roosevelt asked Congress for war. He called December 7 “a date which will live in infamy.” Congress declared war on Japan.[^WW03] [^ww2-3]',
          'Within days Germany and Italy declared war on the United States. The long argument over staying out ended almost at once. The country now faced enemies across two oceans, allied with Britain, the Soviet Union and China. Leaders decided to defeat Germany first while holding Japan in check. Both tasks would demand huge amounts of people and goods.',
        ],
        visual: { kind: 'quote', citationId: 'WW03' },
        checkId: 'ww2-q6',
      },
    ],
    debate: {
      question: 'Was the country already in the war before December 1941?',
      agreed: 'It aided one side while staying officially out.[^ww2-1]',
      positions: [
        { label: 'Yes', claim: 'Aid tied it to Britain.', evidence: ['Lend Lease armed allies.[^ww2-1]', 'Leaders set joint goals.[^ww2-4]'] },
        {
          label: 'No',
          claim: 'War needed an attack and a vote.',
          evidence: ['Congress had not declared war.[^ww2-3]', 'Many still wished to stay out.[^ww2-1]'],
        },
      ],
    },
    evidence: ['WW03', 'WW04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Germany invades Poland', date: '1939' },
            { label: 'Roosevelt names four freedoms', date: 'January 1941' },
            { label: 'The Atlantic Charter is issued', date: 'August 1941' },
            { label: 'Japan attacks Pearl Harbor', date: 'December 1941' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did aid to Britain grow?',
          starters: ['First', 'Then', 'So'],
          checklist: ['Mentions Cash and Carry', 'Mentions Lend-Lease'],
          model: 'First Britain could buy and haul arms. Then Lend-Lease sent goods. So ties grew closer.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the country enter the war?',
          starters: ['Japan', 'The next day', 'This'],
          checklist: ['Mentions Pearl Harbor', 'Mentions a declaration'],
          model: 'Japan attacked Pearl Harbor. The next day Congress declared war. This ended the debate.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW04',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'ww2-s1',
              question: 'The words express support for',
              options: ['self government', 'colonial rule by stronger states', 'a new tax on goods from abroad', 'the end of all elections in wartime'],
              correctIndex: 0,
              rationale: 'Choice of government.',
            },
            {
              id: 'ww2-s2',
              question: 'The two leaders who issued it led',
              options: ['Germany and the Soviet Union', 'Japan and the Italian kingdom', 'France and the Spanish republic', 'Britain and the United States'],
              correctIndex: 3,
              rationale: 'Charter.',
            },
            {
              id: 'ww2-s3',
              question: 'A later movement that used such words was',
              options: [
                'the campaign for high tariffs',
                'the drive to end colonial rule',
                'the effort to restore the gold standard',
                'the push to close the national parks',
              ],
              correctIndex: 1,
              rationale: 'Decolonization.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW03',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the event meant.', model: 'Japan’s surprise attack on Pearl Harbor.' },
            { label: 'b', prompt: 'Briefly explain ONE step toward war before it.', model: 'Cash and Carry, Lend-Lease or the Charter.' },
            { label: 'c', prompt: 'Briefly explain ONE effect of the attack.', model: 'Congress declared war and the nation mobilized.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which American actions before 1941 led to war.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Rank the causes.' },
            { label: 'Context', hint: 'Neutrality.' },
            { label: 'Aid', hint: 'Cash and Carry and Lend-Lease.' },
            { label: 'Attack', hint: 'Pearl Harbor.' },
            { label: 'Complexity', hint: 'Weigh Europe and Asia.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Aid to Britain grew while the nation stayed out in name.[^ww2-1]', 'The attack in Hawaii settled the question.[^ww2-3]'],
    keyEvents: [
      { date: '1939', title: 'Poland', detail: 'War begins.' },
      { date: '1941', title: 'Lend-Lease', detail: 'Goods flow.' },
      { date: '1941', title: 'Charter', detail: 'War aims.' },
      { date: '1941', title: 'Pearl Harbor', detail: 'War declared.' },
    ],
  },
  washington: {
    keyActors: ['Franklin Roosevelt'],
    strategicObjective: 'Arm the Allies and prepare.',
    underlyingAssumptions: ['Britain’s survival protects us.[^ww2-1]'],
    internalDebates: ['How fast to move.[^ww2-1]'],
    homeFrontConstraints: ['Opposition to war.[^ww2-1]'],
  },
  hanoi: {
    keyActors: ['Winston Churchill'],
    strategicObjective: 'Win American support.',
    underlyingAssumptions: ['Shared aims bind us.[^ww2-4]'],
    internalDebates: ['What goals to state.[^ww2-4]'],
    homeFrontConstraints: ['America was not yet at war.[^ww2-1]'],
  },
  causalChain: {
    decision: { actor: 'Japan', action: 'It attacked Pearl Harbor.', date: 'December 1941' },
    assumption: { premise: 'The nation might stay divided.', blindSpot: 'It would unite for war.' },
    result: { immediate: 'Congress declared war.', counterAction: 'The draft and factories expanded.' },
    unintendedConsequence: 'The home front changed.',
    nextDecision: 'How did the nation mobilize?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the country prepare to fight?', framing: 'Factories, taxes, bonds and rationing.' },
  citations: ['WW03', 'WW04', 'WW06', 'ww2-1', 'ww2-2', 'ww2-3', 'ww2-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
