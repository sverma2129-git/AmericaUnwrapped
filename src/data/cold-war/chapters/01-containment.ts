import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-containment',
  number: 1,
  timeframe: '1945–1949',
  leadImageId: 'airlift',
  title: 'Holding the line',
  subtitle: 'The Truman Doctrine, the Marshall Plan, Berlin and NATO',
  summary: 'The wartime allies split after 1945. The United States chose to contain Soviet power with aid, supplies and an alliance.',
  layout: 'layered',
  sideLabels: ['West', 'East'],
  story: {
    objectives: {
      ah1: ['Explain containment', 'Explain the Marshall Plan', 'Explain the first Cold War crises'],
      apush: ['Explain the origins of the Cold War (Topic 8.2)', 'Explain containment policy (Topic 8.2)', 'Explain cause and effect (Topic 8.2)'],
    },
    beats: [
      {
        id: 'split',
        imageId: 'potsdam',
        kicker: '1945',
        headline: 'Allies split',
        body: [
          'The United States and the Soviet Union had fought on the same side against Germany. The alliance held mainly because they shared an enemy. Once that enemy was beaten, old distrust returned.',
          'Truman disliked the Soviet control of Poland and the rest of Eastern Europe.[^kw1-1] Soviet leaders, who had been invaded from the west, wanted friendly governments on their border. Each side saw its own actions as defense and the other’s as a threat. Soon the two great powers were rivals in what became known as the Cold War.[^kw1-1]',
        ],
        checkId: 'kw1-q1',
      },
      {
        id: 'kennan',
        kicker: '1946',
        headline: 'Contain them',
        body: [
          'American leaders looked for a way to respond without starting another great war. George Kennan, a diplomat who knew Russia well, offered an answer.',
          'He urged the country to contain Soviet power.[^kw1-1] That meant resisting its spread wherever it pushed, and waiting patiently for the system to change from within. The idea became known as containment. Kennan had mostly political and economic tools in mind. Others later gave the policy a much more military form, and he objected to some of what followed.',
        ],
        checkId: 'kw1-q2',
      },
      {
        id: 'doctrine',
        kicker: '1947',
        headline: 'The doctrine',
        body: [
          'The first test came in 1947. Britain could no longer support the government of Greece, which faced a Communist led revolt. Turkey was under Soviet pressure.',
          'Truman asked Congress for aid to both. He said “it must be the policy of the United States to support free peoples who are resisting attempted subjugation by armed minorities or by outside pressures.”[^KW01] [^kw1-2] This was the Truman Doctrine. Its language was very broad. It seemed to promise help anywhere, which later drew the country into distant conflicts.',
        ],
        visual: { kind: 'quote', citationId: 'KW01' },
        checkId: 'kw1-q3',
      },
      {
        id: 'marshall',
        imageId: 'marshall',
        kicker: 'Rebuild Europe',
        headline: 'The plan',
        body: [
          'Much of Europe was still in ruins. People were hungry and cold, and Communist parties were strong in countries such as France and Italy. Secretary of State George Marshall proposed a large program of aid.',
          'He said it was aimed “against hunger, poverty, desperation, and chaos.”[^KW02] [^kw1-3] Europeans had to work together on plans for recovery.[^kw1-1] American leaders knew that misery could help Communism grow. The Marshall Plan helped revive western European economies. It also aimed to weaken Communist parties and build markets for American goods. The Soviet Union refused to take part and kept its neighbors out.',
        ],
        visual: { kind: 'quote', citationId: 'KW02' },
        checkId: 'kw1-q4',
      },
      {
        id: 'berlin',
        imageId: 'airlift',
        kicker: '1948–1949',
        headline: 'Airlift',
        body: [
          'Germany had been split into zones held by the victors. Berlin, deep inside the Soviet zone, was also divided. In 1948 the western powers moved to rebuild their zones with a new currency.',
          'The Soviets answered by cutting off all land routes into West Berlin.[^kw1-1] Truman would not abandon the city, and he did not want to shoot his way in. Planes flew in food and fuel, day after day, until the blockade ended.[^kw1-1] The airlift was a clear success for containment without war.',
        ],
        checkId: 'kw1-q5',
      },
      {
        id: 'nato',
        kicker: 'April 1949',
        headline: 'An alliance',
        body: [
          'Western Europe wanted more than money. It wanted a promise of protection. In April 1949 the United States, Canada and a group of European nations formed the North Atlantic Treaty Organization, or NATO.[^kw1-1]',
          'The pact bound members to defend one another, so an attack on one would be treated as an attack on all.[^kw1-1] It was a sharp break with the American habit of avoiding peacetime alliances. In 1947 the government had already reorganized its defenses and created the CIA.[^kw1-1] The Soviet side later formed its own alliance.',
        ],
        checkId: 'kw1-q6',
      },
    ],
    debate: {
      question: 'Was containment a defensive policy?',
      agreed: 'Leaders saw defense. Critics saw a wider American reach.[^kw1-1]',
      positions: [
        {
          label: 'Defensive',
          claim: 'It answered Soviet moves.',
          evidence: ['Aid went to threatened states.[^kw1-2]', 'The airlift avoided fighting.[^kw1-1]'],
        },
        { label: 'Expansive', claim: 'It extended American power.', evidence: ['The pledge was broad.[^kw1-2]', 'A new alliance formed.[^kw1-1]'] },
      ],
    },
    evidence: ['KW01', 'KW02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Truman Doctrine is announced', date: 'March 1947' },
            { label: 'Marshall speaks at Harvard', date: 'June 1947' },
            { label: 'The airlift begins', date: '1948' },
            { label: 'NATO is formed', date: 'April 1949' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the Marshall Plan serve containment?',
          starters: ['It', 'Poverty', 'So'],
          checklist: ['Mentions aid', 'Mentions Communism'],
          model: 'It sent aid to rebuild. Poverty could feed Communism. So recovery was a defense.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the airlift a smart answer?',
          starters: ['Planes', 'They', 'This'],
          checklist: ['Mentions Berlin', 'Mentions avoiding war'],
          model: 'Planes carried supplies to Berlin. They kept the city alive. This avoided a ground fight.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW01',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'kw1-s1',
              question: 'The speaker is setting out',
              options: [
                'a promise to stay neutral in every quarrel',
                'a plan to give up American bases abroad',
                'a pledge to aid nations under pressure',
                'a call to end the draft at once',
              ],
              correctIndex: 2,
              rationale: 'Doctrine.',
            },
            {
              id: 'kw1-s2',
              question: 'The crisis that prompted it involved',
              options: ['Cuba and Puerto Rico', 'China and the Philippines', 'Mexico and Panama', 'Greece and Turkey'],
              correctIndex: 3,
              rationale: '1947.',
            },
            {
              id: 'kw1-s3',
              question: 'A later policy built on this idea was',
              options: ['passing the neutrality acts', 'closing all military bases', 'joining the NATO alliance', 'ending the Marshall aid before it began'],
              correctIndex: 2,
              rationale: 'NATO.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW02',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the aim stated.', model: 'Fighting hunger and chaos.' },
            { label: 'b', prompt: 'Briefly explain ONE political aim of the aid.', model: 'To weaken Communist parties.' },
            { label: 'c', prompt: 'Briefly explain ONE other containment step.', model: 'The doctrine, the airlift or NATO.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which American foreign policy changed from 1945 to 1949.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how sharp the change was.' },
            { label: 'Context', hint: 'Wartime alliance.' },
            { label: 'Change', hint: 'Aid and alliance.' },
            { label: 'Continuity', hint: 'Trade goals.' },
            { label: 'Complexity', hint: 'Weigh Soviet actions.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['The alliance that won the war broke apart.[^kw1-1]', 'Aid and a defense pact marked the new line.[^kw1-1]'],
    keyEvents: [
      { date: '1946', title: 'Kennan', detail: 'Contain the Soviets.' },
      { date: '1947', title: 'Doctrine', detail: 'Aid to Greece.' },
      { date: '1948', title: 'Airlift', detail: 'Berlin supplied.' },
      { date: '1949', title: 'NATO', detail: 'Alliance formed.' },
    ],
  },
  washington: {
    keyActors: ['Harry Truman'],
    strategicObjective: 'Stop Soviet expansion.',
    underlyingAssumptions: ['Free peoples need support.[^kw1-2]'],
    internalDebates: ['How far to commit.[^kw1-2]'],
    homeFrontConstraints: ['Cost and public doubts.[^kw1-1]'],
  },
  hanoi: {
    keyActors: ['Joseph Stalin'],
    strategicObjective: 'Protect the Soviet Union.',
    underlyingAssumptions: ['Friendly neighbors give security.[^kw1-1]'],
    internalDebates: ['Whether to blockade Berlin.[^kw1-1]'],
    homeFrontConstraints: ['Western air power.[^kw1-1]'],
  },
  causalChain: {
    decision: { actor: 'Truman', action: 'He pledged support.', date: '1947' },
    assumption: { premise: 'The nation might withdraw.', blindSpot: 'It would take on new duties.' },
    result: { immediate: 'Aid flowed.', counterAction: 'The Soviets tested it.' },
    unintendedConsequence: 'NATO formed.',
    nextDecision: 'What happened in Asia?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did the rivalry lead to in Asia?', framing: 'War in Korea and a race for weapons.' },
  citations: ['KW01', 'KW02', 'kw1-1', 'kw1-2', 'kw1-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
