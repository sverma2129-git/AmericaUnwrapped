import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-korea',
  number: 2,
  timeframe: '1949–1961',
  leadImageId: 'korea',
  title: 'War in Korea and the arms race',
  subtitle: 'A policy paper, a stalemate, nuclear weapons, Sputnik and a warning',
  summary: 'North Korea attacked the South in 1950. China joined, and the war stalled. Arms grew fast, a satellite shocked the country, and a president warned of the arms makers.',
  layout: 'layered',
  sideLabels: ['Buildup', 'Caution'],
  story: {
    objectives: {
      ah1: ['Explain the Korean War', 'Explain the arms race', 'Explain the warning'],
      apush: ['Explain conflict in Asia (Topic 8.2)', 'Explain the arms race (Topic 8.7)', 'Explain military spending effects (Topic 8.4)'],
    },
    beats: [
      {
        id: 'paper',
        kicker: '1950',
        headline: 'A secret plan',
        body: [
          'Two shocks came in 1949. The Soviet Union tested an atomic bomb, and Communists won the civil war in China. Leaders in Washington ordered a fresh look at policy.',
          'The result was a secret paper known as NSC 68. It said the world “imposes on us, in our own interests, the responsibility of world leadership.”[^KW03] [^kw2-3] It called for a large buildup of arms. At first the cost seemed too high to win support. Then war broke out in Korea and made the argument for it.',
        ],
        visual: { kind: 'quote', citationId: 'KW03' },
        checkId: 'kw2-q1',
      },
      {
        id: 'invasion',
        imageId: 'korea',
        kicker: '1950',
        headline: 'War in Korea',
        body: [
          'After the Second World War, Korea had been split, with a Communist government in the north and an American backed one in the south. In June 1950 North Korea struck the South, and the capital, Seoul, soon fell.[^kw2-1]',
          'Truman sent American troops as part of a United Nations force, without a declaration of war. General Douglas MacArthur led them. In a bold move he landed at Inchon, behind enemy lines, and pushed the North Koreans back and then far north.[^kw2-1]',
        ],
        checkId: 'kw2-q2',
      },
      {
        id: 'china',
        kicker: 'Winter',
        headline: 'Stalemate',
        body: [
          'The advance toward the Chinese border alarmed China’s new government. In late 1950 huge numbers of Chinese troops entered the war and drove the UN forces back.[^kw2-1]',
          'Fighting then settled near the old dividing line. The war froze near the middle.[^kw2-1] Talks dragged on while men kept dying, and a halt to the shooting came only in 1953. No peace treaty was signed. Korea showed that the United States would fight to contain Communism, but would accept less than total victory to avoid a wider war.',
        ],
        checkId: 'kw2-q3',
      },
      {
        id: 'fired',
        imageId: 'macarthur',
        kicker: '1951',
        headline: 'A general fired',
        body: [
          'MacArthur did not accept a limited war. He wanted to strike China and was ready to use atomic bombs.[^kw2-1] He also made his views public, though they differed from the president’s.',
          'Truman refused and removed him in April 1951.[^kw2-1] Many Americans were angry and greeted MacArthur as a hero. Truman held that under the Constitution civilians, not generals, decide matters of war and peace. He also feared that attacking China might bring in the Soviet Union and start a world war.',
        ],
        checkId: 'kw2-q4',
      },
      {
        id: 'bombs',
        imageId: 'sputnik',
        kicker: 'The 1950s',
        headline: 'Weapons race',
        body: [
          'Both powers built more nuclear arms, including hydrogen bombs far stronger than those used on Japan. Eisenhower relied heavily on these weapons and warned of massive retaliation, partly because they cost less than a huge army.[^kw2-2]',
          'Schools taught children how to take cover. In 1957 the Soviets launched Sputnik, the first satellite, and Americans feared they had fallen behind.[^kw2-2] In 1958 Congress passed the National Defense Education Act, and schools got new money for science, math and languages.[^kw2-2]',
        ],
        checkId: 'kw2-q5',
      },
      {
        id: 'warning',
        kicker: '1961',
        headline: 'A warning',
        body: [
          'Eisenhower, a famous general, left office in 1961 with a surprising message. The country now had a large permanent arms industry, and many towns and jobs depended on military spending.',
          'He said, “we must guard against the acquisition of unwarranted influence” by “the military-industrial complex.”[^KW04] [^kw2-4] He did not say the nation should disarm. His concern was that the alliance of the military and arms makers might gain too much sway over policy and over free institutions. Citizens, he said, had to stay alert.',
        ],
        visual: { kind: 'quote', citationId: 'KW04' },
        checkId: 'kw2-q6',
      },
    ],
    debate: {
      question: 'Was the buildup necessary?',
      agreed: 'Leaders saw a threat. Eisenhower also saw a cost.[^kw2-4]',
      positions: [
        {
          label: 'Needed',
          claim: 'Rivals were strong and hostile.',
          evidence: ['War broke out in Korea.[^kw2-1]', 'A satellite showed Soviet skill.[^kw2-2]'],
        },
        {
          label: 'Risky',
          claim: 'Arms interests could gain power.',
          evidence: ['The president warned of it.[^kw2-4]', 'Atomic use was a danger.[^kw2-1]'],
        },
      ],
    },
    evidence: ['KW03', 'KW04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The secret paper is written', date: '1950' },
            { label: 'The North attacks', date: 'June 1950' },
            { label: 'MacArthur is removed', date: '1951' },
            { label: 'Sputnik is launched', date: '1957' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Truman remove the general?',
          starters: ['The general', 'Truman', 'So'],
          checklist: ['Mentions atomic use', 'Mentions civilian control'],
          model: 'The general wanted atomic bombs used. Truman refused and objected to public defiance. So he removed him.',
        },
        {
          kind: 'explain',
          prompt: 'How did Sputnik change policy?',
          starters: ['It', 'Congress', 'So'],
          checklist: ['Mentions Sputnik', 'Mentions education'],
          model: 'It alarmed the public. Congress funded science and language study. So schools became part of the rivalry.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW04',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'kw2-s1',
              question: 'The speaker is worried about',
              options: [
                'the sway of the military and arms makers',
                'a shortage of soldiers for the draft',
                'far too much public money being spent on city parks',
                'the end of all foreign trade',
              ],
              correctIndex: 0,
              rationale: 'Warning.',
            },
            {
              id: 'kw2-s2',
              question: 'The speaker had been',
              options: [
                'a leading antiwar activist of the period',
                'a famous Hollywood film director',
                'the head of a large labor union',
                'a top wartime general',
              ],
              correctIndex: 3,
              rationale: 'Eisenhower.',
            },
            {
              id: 'kw2-s3',
              question: 'A policy that earlier fed the worry was',
              options: ['a very sharp cut in all federal taxes', 'the buildup of nuclear arms', 'the ending of the draft', 'the sale of public lands'],
              correctIndex: 1,
              rationale: 'Buildup.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW03',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim.', model: 'The nation must lead the world.' },
            { label: 'b', prompt: 'Briefly explain ONE action that followed.', model: 'War in Korea or a larger arms budget.' },
            { label: 'c', prompt: 'Briefly explain ONE concern about the buildup.', model: 'Power for arms makers and the military.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Korean War changed American policy.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'Containment.' },
            { label: 'War', hint: 'Korea.' },
            { label: 'Arms', hint: 'Buildup and research.' },
            { label: 'Complexity', hint: 'Weigh limits and fears.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['War in Korea turned a policy into a fight.[^kw2-1]', 'The arms race reshaped science and budgets.[^kw2-2]'],
    keyEvents: [
      { date: '1950', title: 'Korea', detail: 'War begins.' },
      { date: '1951', title: 'MacArthur', detail: 'He is dismissed.' },
      { date: '1957', title: 'Sputnik', detail: 'A satellite flies.' },
      { date: '1961', title: 'Farewell', detail: 'A warning.' },
    ],
  },
  washington: {
    keyActors: ['Harry Truman'],
    strategicObjective: 'Limit the war.',
    underlyingAssumptions: ['Widening it risked a world war.[^kw2-1]'],
    internalDebates: ['How far to fight.[^kw2-1]'],
    homeFrontConstraints: ['A popular general.[^kw2-1]'],
  },
  hanoi: {
    keyActors: ['Douglas MacArthur'],
    strategicObjective: 'Win completely.',
    underlyingAssumptions: ['Defeat the enemy with every weapon.[^kw2-1]'],
    internalDebates: ['Whether to defy orders.[^kw2-1]'],
    homeFrontConstraints: ['The president.[^kw2-1]'],
  },
  causalChain: {
    decision: { actor: 'North Korea', action: 'It attacked the South.', date: '1950' },
    assumption: { premise: 'Containment would stay on paper.', blindSpot: 'It would be fought.' },
    result: { immediate: 'Forces went in.', counterAction: 'The war stalled.' },
    unintendedConsequence: 'The buildup grew.',
    nextDecision: 'What did fear do at home?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did fear of Communism shape home life?', framing: 'Hearings and accusations spread.' },
  citations: ['KW03', 'KW04', 'kw2-1', 'kw2-2', 'kw2-3', 'kw2-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
