import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-pacific',
  number: 7,
  timeframe: '1942–1945',
  leadImageId: 'iwo-jima',
  title: 'The Pacific and the bomb',
  subtitle: 'Midway, island hopping, Hiroshima, Nagasaki and Japan’s surrender',
  summary: 'The navy turned the tide at Midway. Forces took island after island. Two atomic bombs fell on Japan in August 1945. Japan surrendered, and the choice is still debated.',
  layout: 'layered',
  sideLabels: ['Bomb', 'Invasion'],
  story: {
    objectives: {
      ah1: ['Explain island hopping', 'Explain the atomic bomb', 'Weigh the decision'],
      apush: ['Explain the Pacific war (Topic 7.12)', 'Explain the decision to use the bomb (Topic 7.12)', 'Evaluate historical debate (Topic 7.14)'],
    },
    beats: [
      {
        id: 'midway',
        imageId: 'midway',
        kicker: '1942',
        headline: 'The tide turns',
        body: [
          'In the months after Pearl Harbor, Japan swept through Southeast Asia and the Pacific, taking the Philippines and many islands. Then the American navy began to stop the advance.',
          'In 1942 it fought at the Coral Sea and at Midway, where planes from carriers did most of the damage. These victories crippled Japan’s Pacific naval operations.[^ww7-2] At Midway, code breakers had learned of the enemy’s plan in advance. Japan lost carriers and skilled pilots that it could not easily replace.',
        ],
        checkId: 'ww7-q1',
      },
      {
        id: 'hopping',
        imageId: 'iwo-jima',
        kicker: 'Island by island',
        headline: 'Island hopping',
        body: [
          'The distances were vast, and Japan had fortified many islands. American commanders, including General Douglas MacArthur and leaders of the navy, chose a method called island hopping.[^ww7-1]',
          'Forces skipped strong islands, leaving them cut off, and took others for air bases closer to Japan.[^ww7-1] Even so, the fighting was savage. Places such as Iwo Jima and Okinawa cost many thousands of lives on both sides. From the new bases, bombers burned large parts of Japan’s cities.',
        ],
        checkId: 'ww7-q2',
      },
      {
        id: 'science',
        kicker: 'A secret project',
        headline: 'The atom',
        body: [
          'By 1939 scientists in Germany had split the atom. Others saw that this might lead to a bomb of terrible power.[^ww7-1]',
          'Albert Einstein signed a letter urging research before Germany could succeed. Roosevelt agreed, and the effort grew into the Manhattan Project.[^ww7-1] Tens of thousands worked on it at secret sites, many without knowing what they were making. The first test took place in New Mexico in July 1945. Germany had already surrendered, so the question now concerned Japan.',
        ],
        checkId: 'ww7-q3',
      },
      {
        id: 'hiroshima',
        imageId: 'hiroshima',
        kicker: 'August 6, 1945',
        headline: 'Hiroshima',
        body: [
          'On August 6, 1945, an American plane dropped an atomic bomb on Hiroshima. President Truman announced that the bomb was “a harnessing of the basic power of the universe.”[^WW13] [^ww7-1]',
          'A second bomb struck Nagasaki three days later. Estimates of the dead run from about 125,000 to more than 250,000, most of them civilians.[^ww7-1] Many died at once, and many others later from burns and radiation. War had entered a new age, in which a single weapon could destroy a city.',
        ],
        visual: { kind: 'quote', citationId: 'WW13' },
        checkId: 'ww7-q4',
      },
      {
        id: 'surrender',
        imageId: 'surrender',
        kicker: 'Peace',
        headline: 'Japan surrenders',
        body: [
          'Japan’s position was already desperate. Its navy was largely sunk, its cities burned and its supply lines cut. Yet its leaders were divided about giving up.',
          'Then came the two bombs, and between them the Soviet Union declared war and invaded Manchuria. The bombs and Soviet entry led Japan to give up.[^ww7-1] The emperor announced the decision in August, and the surrender was signed on September 2, 1945. Historians differ over how much weight each cause should get.',
        ],
        checkId: 'ww7-q5',
      },
      {
        id: 'debate',
        kicker: 'A question',
        headline: 'Why the bomb',
        body: [
          'Why did the United States use the bomb? Planners feared a bloody invasion of Japan, with as many as 250,000 American deaths.[^ww7-1] Truman and many soldiers believed the bombs saved lives.',
          'Others argue that Japan was near surrender, that a warning or a changed peace term might have worked or that leaders also meant to impress the Soviet Union. As one account puts it, “The decision to use nuclear weapons is widely debated.”[^WW14] [^ww7-1] Judge each view by what leaders knew at the time.',
        ],
        visual: { kind: 'quote', citationId: 'WW14' },
        checkId: 'ww7-q6',
      },
    ],
    debate: {
      question: 'Was the use of the atomic bomb justified?',
      agreed: 'Historians weigh invasion losses against civilian deaths.[^ww7-1]',
      positions: [
        {
          label: 'Justified',
          claim: 'It ended the war and spared invasion.',
          evidence: ['Planners feared huge losses.[^ww7-1]', 'Japan surrendered soon after.[^ww7-1]'],
        },
        {
          label: 'Not justified',
          claim: 'Civilians died and other pressures existed.',
          evidence: ['Deaths were enormous.[^ww7-1]', 'Soviet entry also pressed Japan.[^ww7-1]'],
        },
      ],
    },
    evidence: ['WW13', 'WW14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Victory at Midway', date: '1942' },
            { label: 'A bomb falls on Hiroshima', date: 'August 6, 1945' },
            { label: 'A second bomb falls on Nagasaki', date: 'August 1945' },
            { label: 'Japan surrenders', date: 'August 1945' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did island hopping work?',
          starters: ['Forces', 'They', 'So'],
          checklist: ['Mentions bypassing', 'Mentions air bases'],
          model: 'Forces skipped strong islands. They took others for air bases. So they drew closer to Japan.',
        },
        {
          kind: 'explain',
          prompt: 'Why do people debate the bomb?',
          starters: ['Some', 'Others', 'So'],
          checklist: ['Mentions invasion losses', 'Mentions civilian deaths'],
          model: 'Some say it saved soldiers. Others point to civilian deaths. So the question stays open.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW14',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'ww7-s1',
              question: 'The authors signal that',
              options: [
                'no one has ever questioned the choice',
                'historians disagree about the choice',
                'the bombs were never actually used',
                'the matter was settled by a court',
              ],
              correctIndex: 1,
              rationale: 'Debate.',
            },
            {
              id: 'ww7-s2',
              question: 'One argument for using the bomb was',
              options: ['raising crop prices after the war', 'avoiding a costly invasion', 'helping Japan rebuild its navy', 'ending the draft in peacetime'],
              correctIndex: 1,
              rationale: 'Invasion losses.',
            },
            {
              id: 'ww7-s3',
              question: 'One argument against it is',
              options: [
                'the very high price that was paid for naval fuel',
                'the loss of the wartime tariff',
                'the closing of public schools',
                'the great loss of civilian life',
              ],
              correctIndex: 3,
              rationale: 'Deaths.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW13',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the speaker announced.', model: 'The use of an atomic bomb on Hiroshima.' },
            { label: 'b', prompt: 'Briefly explain ONE reason for the decision.', model: 'Fear of heavy losses in an invasion.' },
            { label: 'c', prompt: 'Briefly explain ONE effect.', model: 'Japan’s surrender and a new nuclear age.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the atomic bomb ended the war with Japan.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh the bomb among causes.' },
            { label: 'Context', hint: 'Island campaign.' },
            { label: 'Bomb', hint: 'Two cities.' },
            { label: 'Other', hint: 'Blockade, bombing, Soviet entry.' },
            { label: 'Complexity', hint: 'Address the debate.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Island by island the Allies closed on Japan.[^ww7-1]', 'New weapons ended the war and opened a new age.[^ww7-1]'],
    keyEvents: [
      { date: '1942', title: 'Midway', detail: 'Tide turns.' },
      { date: '1945', title: 'Hiroshima', detail: 'First bomb.' },
      { date: '1945', title: 'Nagasaki', detail: 'Second bomb.' },
      { date: '1945', title: 'Surrender', detail: 'War ends.' },
    ],
  },
  washington: {
    keyActors: ['Harry Truman'],
    strategicObjective: 'End the war with the fewest losses.',
    underlyingAssumptions: ['The bomb will save lives.[^ww7-1]'],
    internalDebates: ['Whether to use it.[^ww7-1]'],
    homeFrontConstraints: ['Civilian deaths.[^ww7-1]'],
  },
  hanoi: {
    keyActors: ['Japanese leaders'],
    strategicObjective: 'Seek better terms.',
    underlyingAssumptions: ['Surrender must protect the nation.[^ww7-1]'],
    internalDebates: ['Whether to fight on.[^ww7-1]'],
    homeFrontConstraints: ['Bombs and Soviet entry.[^ww7-1]'],
  },
  causalChain: {
    decision: { actor: 'The United States', action: 'It used the atomic bomb.', date: 'August 1945' },
    assumption: { premise: 'The war might drag on.', blindSpot: 'It would end quickly.' },
    result: { immediate: 'Japan surrendered.', counterAction: 'Occupation began.' },
    unintendedConsequence: 'A nuclear age opened.',
    nextDecision: 'What came after the war?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What followed victory?', framing: 'A rivalry with the Soviet Union.' },
  citations: ['WW13', 'WW14', 'ww7-1', 'ww7-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
