import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-red-scare',
  number: 3,
  timeframe: '1947–1954',
  leadImageId: 'mccarthy',
  title: 'The Red Scare',
  subtitle: 'Hearings, spies, a senator’s charges and those who objected',
  summary: 'Fear of Communists spread after the war. Congress held hearings and many lost work. A senator made wild charges until the Senate condemned him.',
  layout: 'layered',
  sideLabels: ['Security', 'Liberty'],
  story: {
    objectives: {
      ah1: ['Explain the hearings', 'Explain McCarthyism', 'Explain resistance to it'],
      apush: ['Explain anticommunism at home (Topic 8.3)', 'Explain civil liberties debates (Topic 8.3)', 'Analyze a primary source (Topic 8.3)'],
    },
    beats: [
      {
        id: 'huac',
        kicker: '1947',
        headline: 'Hearings',
        body: [
          'Fear of Communism abroad fed suspicion at home. The government checked the loyalty of its workers, and Congress held investigations. In 1947 the House Un-American Activities Committee turned to Hollywood.[^kw3-1]',
          'It asked film workers about Communism and about their friends. Ten witnesses refused to answer. They were cited for contempt and barred from studio work.[^kw3-1] Studios then kept lists of suspect people who would not be hired. Careers could end on a rumor, and many people stayed silent to protect themselves.',
        ],
        checkId: 'kw3-q1',
      },
      {
        id: 'refuse',
        kicker: '1952',
        headline: 'A refusal',
        body: [
          'Some witnesses faced a painful choice. They could talk about their own past, but then they might be forced to name others, or go to prison for refusing.',
          'The playwright Lillian Hellman was called before the committee in 1952. In a letter to its chairman she wrote, “I cannot and will not cut my conscience to fit this year’s fashions.”[^KW07] She offered to speak about herself but not about other people. Her words show how the hearings tested loyalty to friends as well as to the country.',
        ],
        visual: { kind: 'quote', citationId: 'KW07' },
        checkId: 'kw3-q2',
      },
      {
        id: 'spies',
        imageId: 'rosenbergs',
        kicker: 'Real fears',
        headline: 'Spy cases',
        body: [
          'The fear was not all imaginary. Soviet spies had worked inside the United States. Klaus Fuchs, a scientist on the atomic bomb project, did pass nuclear secrets to the Soviets.[^kw3-2]',
          'Julius and Ethel Rosenberg, a New York couple, were convicted of conspiracy to spy. They were put to death in 1953.[^kw3-2] Their case divided the country. Later evidence pointed to Julius’s spying, while the case against Ethel was much weaker. Real spying and reckless accusation existed side by side.',
        ],
        checkId: 'kw3-q3',
      },
      {
        id: 'mccarthy',
        imageId: 'mccarthy',
        kicker: '1950',
        headline: 'Wild charges',
        body: [
          'In February 1950 Joseph McCarthy, a little known senator from Wisconsin, charged that the State Department was full of Communists.[^kw3-2] His numbers kept changing, and he offered no solid proof.',
          'He cast the struggle in stark terms, warning of “a final, all-out battle between communistic atheism and Christianity.”[^KW05] [^kw3-2] His charges came after the Soviet bomb, the fall of China and the start of spy cases, so many people were ready to believe them. The term McCarthyism came to mean accusing without evidence.',
        ],
        visual: { kind: 'quote', citationId: 'KW05' },
        checkId: 'kw3-q4',
      },
      {
        id: 'smith',
        imageId: 'smith',
        kicker: 'A protest',
        headline: 'Conscience',
        body: [
          'Few in his own party dared to challenge McCarthy. One who did was Margaret Chase Smith, a Republican senator from Maine. In June 1950 she spoke out in the Senate.',
          'She defended the right to criticize, to hold unpopular beliefs and to protest. These rights, she said, “should not cost one single American citizen his reputation.”[^KW06] [^kw3-3] Her speech shows that opposition existed early, though it took years to prevail.',
        ],
        visual: { kind: 'quote', citationId: 'KW06' },
        checkId: 'kw3-q5',
      },
      {
        id: 'fall',
        imageId: 'army-hearings',
        kicker: '1954',
        headline: 'The fall',
        body: [
          'McCarthy went on for four years. In 1954 he attacked the Army, and the hearings were shown live on television.[^kw3-2]',
          'Viewers watched him bully witnesses and make loose charges, and his support dropped. The Senate then voted to condemn him, a step called censure.[^kw3-2] His power was gone, though the loyalty checks and lists did not end at once. The episode raises a lasting question: how can a free country guard its security without punishing people for their ideas?',
        ],
        checkId: 'kw3-q6',
      },
    ],
    debate: {
      question: 'Was the Red Scare a fair response to danger?',
      agreed: 'Real spying existed, but many charges were reckless.[^kw3-2]',
      positions: [
        { label: 'Real threat', claim: 'Secrets were passed.', evidence: ['Fuchs spied.[^kw3-2]', 'The Rosenbergs were convicted.[^kw3-2]'] },
        {
          label: 'Overreach',
          claim: 'Rights and jobs were lost.',
          evidence: ['Film workers were barred.[^kw3-1]', 'The Senate condemned McCarthy.[^kw3-2]'],
        },
      ],
    },
    evidence: ['KW06', 'KW07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Film workers are called', date: '1947' },
            { label: 'McCarthy makes his charge', date: '1950' },
            { label: 'The Rosenbergs are executed', date: '1953' },
            { label: 'The Senate condemns McCarthy', date: '1954' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the hearings punish people?',
          starters: ['They', 'Those', 'So'],
          checklist: ['Mentions refusal', 'Mentions jobs'],
          model: 'They asked about beliefs. Those who refused lost jobs. So fear silenced many.',
        },
        {
          kind: 'explain',
          prompt: 'Why did McCarthy fall?',
          starters: ['Viewers', 'Senators', 'So'],
          checklist: ['Mentions television', 'Mentions censure'],
          model: 'Viewers saw his tactics on television. Senators turned on him. So they condemned him.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW06',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'kw3-s1',
              question: 'The speaker is defending',
              options: ['the right to dissent', 'the power to remove critics', 'secret trials for suspects', 'a ban on unpopular books'],
              correctIndex: 0,
              rationale: 'Smith.',
            },
            {
              id: 'kw3-s2',
              question: 'The speaker was reacting to',
              options: ['smears against individuals', 'a plan to lower farm prices', 'the growth of the suburbs', 'the launch of a Soviet satellite'],
              correctIndex: 0,
              rationale: 'McCarthyism.',
            },
            {
              id: 'kw3-s3',
              question: 'A later result of such concern was',
              options: ['the closing of all film studios', 'the Senate censure of McCarthy', 'the return of the neutrality laws', 'the end of the Cold War'],
              correctIndex: 1,
              rationale: '1954.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW07',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the writer refused.', model: 'To accuse others to protect herself.' },
            { label: 'b', prompt: 'Briefly explain ONE reason such refusals carried risk.', model: 'Contempt charges and lost work.' },
            { label: 'c', prompt: 'Briefly explain ONE cause of the fear.', model: 'Spy cases and the Cold War.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which anticommunism limited civil liberties.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much liberty was cut.' },
            { label: 'Context', hint: 'Cold War.' },
            { label: 'Hearings', hint: 'HUAC and McCarthy.' },
            { label: 'Limits', hint: 'Smith and the censure.' },
            { label: 'Complexity', hint: 'Weigh real spying.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Spy cases made the danger look near.[^kw3-2]', 'Reckless charges harmed the innocent.[^kw3-1]'],
    keyEvents: [
      { date: '1947', title: 'Hollywood', detail: 'Ten refuse.' },
      { date: '1950', title: 'McCarthy', detail: 'Charges made.' },
      { date: '1953', title: 'Rosenbergs', detail: 'Executed.' },
      { date: '1954', title: 'Censure', detail: 'McCarthy falls.' },
    ],
  },
  washington: {
    keyActors: ['Joseph McCarthy'],
    strategicObjective: 'Root out Communists.',
    underlyingAssumptions: ['The enemy is inside.[^kw3-2]'],
    internalDebates: ['Whom to accuse.[^kw3-2]'],
    homeFrontConstraints: ['Evidence was thin.[^kw3-2]'],
  },
  hanoi: {
    keyActors: ['Margaret Chase Smith'],
    strategicObjective: 'Protect rights.',
    underlyingAssumptions: ['Smears harm the nation.[^kw3-3]'],
    internalDebates: ['Whether to speak out.[^kw3-3]'],
    homeFrontConstraints: ['Party pressure.[^kw3-3]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It held hearings.', date: '1947–1954' },
    assumption: { premise: 'Speech would stay free.', blindSpot: 'Fear would silence many.' },
    result: { immediate: 'Witnesses lost work.', counterAction: 'McCarthy rose.' },
    unintendedConsequence: 'He was censured.',
    nextDecision: 'Who was left out of the new comfort?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What was daily life like in the 1950s?', framing: 'Growth, suburbs and new families.' },
  citations: ['KW05', 'KW06', 'KW07', 'kw3-1', 'kw3-2', 'kw3-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
