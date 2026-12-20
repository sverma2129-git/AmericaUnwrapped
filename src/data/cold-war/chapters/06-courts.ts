import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-courts',
  number: 6,
  timeframe: '1946–1957',
  leadImageId: 'little-rock',
  title: 'Fighting segregation in court',
  subtitle: 'Early victories, Jackie Robinson, Brown and Little Rock',
  summary: 'After the war, Black Americans took their fight to court. In 1954 the judges ruled against split schools. In Little Rock, troops made it stick.',
  layout: 'layered',
  sideLabels: ['Courts', 'Resistance'],
  story: {
    objectives: {
      ah1: ['Explain the legal strategy', 'Explain Brown', 'Explain resistance and enforcement'],
      apush: ['Explain the civil rights movement (Topic 8.6)', 'Explain Brown v. Board (Topic 8.6)', 'Explain federal enforcement (Topic 8.6)'],
    },
    beats: [
      {
        id: 'earlywins',
        kicker: '1946–1948',
        headline: 'First wins',
        body: [
          'Segregation was law across the South and custom in much of the North. The NAACP chose to attack it in court, case by case.',
          'Some early wins came in the 1940s. In 1946, in Morgan v. Virginia, the Supreme Court struck down segregation on buses that crossed state lines. In 1948, in Shelley v. Kraemer, it barred courts from enforcing agreements that kept homes from Black buyers.[^kw6-1] Many places ignored the rulings. Still, each one weakened the legal wall a little more.',
        ],
        checkId: 'kw6-q1',
      },
      {
        id: 'robinson',
        imageId: 'robinson',
        kicker: '1947',
        headline: 'A barrier falls',
        body: [
          'Change also came on the playing field. For decades major league baseball had shut out Black players, who played in separate leagues.',
          'In 1947 Jackie Robinson joined the Brooklyn Dodgers and broke the color line.[^kw6-1] He faced insults and threats, including from other players, and answered with superb play. Millions followed him. His success did not end segregation, but it showed white audiences an integrated team and gave Black Americans a powerful source of pride.',
        ],
        checkId: 'kw6-q2',
      },
      {
        id: 'brown',
        kicker: '1954',
        headline: 'Brown',
        body: [
          'Schools were the central target. In the 1896 Plessy case the Court had allowed separate facilities if they were equal. In practice Black schools got far less. Thurgood Marshall, the NAACP’s chief lawyer, led the case known as Brown v. Board of Education.[^kw6-1]',
          'In 1954 the Court agreed with him. It ruled that “Separate educational facilities are inherently unequal.”[^KW11] [^kw6-1] The decision was unanimous. It overturned the old rule for public schools and gave the civil rights movement the Constitution on its side.',
        ],
        visual: { kind: 'quote', citationId: 'KW11' },
        checkId: 'kw6-q3',
      },
      {
        id: 'speed',
        kicker: 'Next step',
        headline: 'Slow change',
        body: [
          'The ruling did not integrate schools overnight. In a second decision the Court asked states to move with care and not all at once, giving lower courts charge of the details.[^kw6-1]',
          'The vague wording let opponents delay. Many places stalled, closed schools or set up private academies for white students.[^kw6-1] Southern members of Congress pledged to resist. A right announced by judges still had to be enforced by someone, and for years few officials were willing to do it.',
        ],
        checkId: 'kw6-q4',
      },
      {
        id: 'rock',
        imageId: 'little-rock',
        kicker: '1957',
        headline: 'Little Rock',
        body: [
          'The test came in Little Rock, Arkansas, in 1957. Nine Black students were to enter Central High School. Governor Orval Faubus used the National Guard to keep them out.[^kw6-1]',
          'Angry crowds gathered and threatened the students. Eisenhower had doubts about forcing change, but he would not let a state defy a federal court. He sent troops of the 101st Airborne Division, who escorted the nine into the school.[^kw6-1] Photographs of the scene went around the world.',
        ],
        checkId: 'kw6-q5',
      },
      {
        id: 'turn',
        kicker: 'A turn',
        headline: 'Federal power',
        body: [
          'Little Rock mattered beyond one school. It was the “first time since the end of Reconstruction” that federal troops had been sent to protect Black rights in the South.[^kw6-1]',
          'It showed that the national government could be made to act when a state openly resisted. It also showed the limits. The action was narrow, and most southern schools stayed segregated for years. Court victories were necessary but not enough. Ordinary people would have to push for change in the streets, the stores and the buses.',
        ],
        visual: { kind: 'quote', citationId: 'KW12' },
        checkId: 'kw6-q6',
      },
    ],
    debate: {
      question: 'Was the court enough to end segregation?',
      agreed: 'It set the law, but enforcement took force and time.[^kw6-1]',
      positions: [
        {
          label: 'Strong',
          claim: 'The law now favored equality.',
          evidence: ['Brown struck down the rule.[^kw6-2]', 'Earlier cases cleared the way.[^kw6-1]'],
        },
        { label: 'Limited', claim: 'Resistance was fierce.', evidence: ['Change was slow.[^kw6-1]', 'Troops were needed.[^kw6-1]'] },
      ],
    },
    evidence: ['KW11', 'KW12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Morgan v. Virginia is decided', date: '1946' },
            { label: 'Robinson joins the Dodgers', date: '1947' },
            { label: 'Brown is decided', date: '1954' },
            { label: 'Troops enter Little Rock', date: '1957' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did Brown change?',
          starters: ['It', 'It also', 'So'],
          checklist: ['Mentions separate but equal', 'Mentions schools'],
          model: 'It rejected separate but equal in schools. It also helped other challenges. So the law turned.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Eisenhower act?',
          starters: ['The state', 'He', 'So'],
          checklist: ['Mentions Faubus or the Guard', 'Mentions federal law'],
          model: 'The state blocked the students. He had to enforce federal law. So he sent troops.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW11',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'kw6-s1',
              question: 'The Court is rejecting',
              options: [
                'the use of public money for schools',
                'the hiring of teachers by cities',
                'the idea of separate but equal',
                'the right to attend college',
              ],
              correctIndex: 2,
              rationale: 'Brown.',
            },
            {
              id: 'kw6-s2',
              question: 'The ruling overturned a rule set in',
              options: ['Marbury v. Madison', 'Plessy v. Ferguson', 'Korematsu', 'Lochner'],
              correctIndex: 1,
              rationale: '1896.',
            },
            {
              id: 'kw6-s3',
              question: 'A later event showing resistance was',
              options: ['the Little Rock crisis', 'the building of the highways', 'the launch of Sputnik', 'the Berlin airlift'],
              correctIndex: 0,
              rationale: '1957.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW12',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the event meant.', model: 'Troops protecting Little Rock students.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of the crisis.', model: 'State resistance to Brown.' },
            { label: 'c', prompt: 'Briefly explain ONE earlier step toward equality.', model: 'A court case or Robinson’s debut.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the courts advanced civil rights from 1946 to 1957.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much courts did.' },
            { label: 'Context', hint: 'Double V.' },
            { label: 'Courts', hint: 'Cases and Brown.' },
            { label: 'Limits', hint: 'Resistance.' },
            { label: 'Complexity', hint: 'Weigh other forces.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Lawyers attacked segregation case by case.[^kw6-1]', 'Winning in court did not end resistance.[^kw6-1]'],
    keyEvents: [
      { date: '1946', title: 'Morgan', detail: 'Bus rule falls.' },
      { date: '1947', title: 'Robinson', detail: 'Debut.' },
      { date: '1954', title: 'Brown', detail: 'Ruling.' },
      { date: '1957', title: 'Little Rock', detail: 'Troops.' },
    ],
  },
  washington: {
    keyActors: ['Thurgood Marshall'],
    strategicObjective: 'End segregation by law.',
    underlyingAssumptions: ['The Constitution demands it.[^kw6-1]'],
    internalDebates: ['Which cases to bring.[^kw6-1]'],
    homeFrontConstraints: ['Old precedent.[^kw6-1]'],
  },
  hanoi: {
    keyActors: ['Orval Faubus'],
    strategicObjective: 'Block integration.',
    underlyingAssumptions: ['State control should hold.[^kw6-1]'],
    internalDebates: ['Whether to use the Guard.[^kw6-1]'],
    homeFrontConstraints: ['Federal troops.[^kw6-1]'],
  },
  causalChain: {
    decision: { actor: 'The NAACP', action: 'It brought cases.', date: '1946–1954' },
    assumption: { premise: 'Segregation would stay legal.', blindSpot: 'The law would turn.' },
    result: { immediate: 'Brown was decided.', counterAction: 'States resisted.' },
    unintendedConsequence: 'Troops enforced it.',
    nextDecision: 'What did ordinary people do?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did protest move to the streets?', framing: 'A boycott in Montgomery.' },
  citations: ['KW11', 'KW12', 'kw6-1', 'kw6-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
