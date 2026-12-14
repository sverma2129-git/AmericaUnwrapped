import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-cold-war-ends',
  number: 7,
  timeframe: '1987–1991',
  leadImageId: 'reagan-brandenburg-1987',
  title: 'The Cold War ends',
  subtitle: 'A speech at a wall, a missile treaty and the end of the Soviet Union',
  summary:
    'In 1987, Reagan challenged Gorbachev to tear down the Berlin Wall, and the two signed a treaty that removed a whole class of missiles. Reagan left office in January 1989. That November the wall came down, and in December 1991 the Soviet Union ended. The Cold War was over.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['The United States', 'The Soviet bloc'],
  story: {
    objectives: {
      ah1: [
        'Describe the INF Treaty and the Berlin speech',
        'Explain what happened to the Berlin Wall and the Soviet Union',
        'Give reasons the Cold War ended',
      ],
      apush: [
        'Explain the causes and effects of the end of the Cold War (Topic 9.3)',
        'Evaluate the relative importance of U.S. policy and Soviet change (Skill 5.B)',
        'Use evidence to support an argument about historical significance (Skill 6.D)',
      ],
    },
    beats: [
      {
        id: 'berlin-speech',
        imageId: 'reagan-brandenburg-1987',
        kicker: 'June 12, 1987',
        headline: 'At the wall',
        body: [
          'The Berlin Wall had divided the city since 1961. In June 1987 Reagan spoke at the Brandenburg Gate, just in front of it.',
          'He spoke to the Soviet leader directly. “Mr. Gorbachev, tear down this wall!”[^RG36] Reagan paired tough speeches like this one with a real willingness to make deals with Moscow.[^r7-5]',
        ],
        visual: { kind: 'quote', citationId: 'RG36' },
        checkId: 'r7-q1',
      },
      {
        id: 'inf',
        imageId: 'inf-treaty-signing-1987',
        kicker: 'December 8, 1987',
        headline: 'A real treaty',
        body: [
          'Six months later, Gorbachev came to Washington. The two leaders signed the INF Treaty.[^r7-1]',
          'It banned a kind of nuclear missile. “The treaty, which eliminated an entire class of missiles in Europe, was a milestone in the history of the Cold War.”[^RG38]',
          'The Senate approved it in May 1988.[^r7-1] Reagan said he was “very pleased”.[^RG41] That spring in Moscow, he said the words evil empire belonged to another era.[^r7-4]',
        ],
        checkId: 'r7-q2',
      },
      {
        id: 'wall-falls',
        kicker: 'November 9, 1989',
        headline: 'The wall opens',
        body: [
          'Reagan had left office in January 1989, and George H. W. Bush was president. By then the governments of Eastern Europe were under pressure from their own people. In Poland, a workers’ movement called Solidarity and the Catholic Church, under Pope John Paul II, stood against communist rule.[^r7-5]',
          'Gorbachev had loosened Soviet control over Eastern Europe, and he made clear he would not send troops to save its governments.[^r7-2][^r7-5] In 1989 they fell one after another, in Poland, Hungary, Czechoslovakia, Romania, Bulgaria and East Germany.[^r7-5] On the evening of November 9, an East German official announced new travel rules. Crowds went to the border crossings, and guards opened them.[^r7-3] The wall that had divided Berlin for 28 years stopped holding people back.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r7-q3',
      },
      {
        id: 'soviet-end',
        kicker: 'December 25, 1991',
        headline: 'The Soviet Union ends',
        body: [
          'The changes did not stop at the wall. Gorbachev’s reforms loosened the whole Soviet system, and republics inside the Soviet Union broke away.[^r7-5]',
          '“On December 25, 1991, the Soviet hammer and sickle flag lowered for the last time over the Kremlin”.[^RG40] Gorbachev had resigned that day, and Boris Yeltsin led an independent Russia.[^r7-2] The State Department’s historians sum it up: “the Cold War ended swiftly, nearly entirely peacefully, and on U.S. terms.”[^RG39]',
          'Reagan’s pressure and his talks with Gorbachev helped end the Cold War. But the deepest causes lay inside the Soviet bloc itself.[^r7-5]',
        ],
        checkId: 'r7-q4',
      },
    ],
    debate: {
      question: 'Why did the Cold War end?',
      agreed:
        'The Berlin Wall opened in 1989 and the Soviet Union ended in 1991.[^r7-3][^RG40] Historians disagree about the main cause.',
      positions: [
        {
          label: 'American pressure mattered most',
          claim: 'A strong defense and a firm stand pushed the Soviets to change.',
          evidence: [
            'Reagan challenged Gorbachev at the Brandenburg Gate.[^RG36]',
            'The State Department says the Cold War ended on U.S. terms.[^RG39]',
          ],
        },
        {
          label: 'Change inside the Soviet bloc mattered most',
          claim: 'Gorbachev’s reforms and people in Eastern Europe did the heavy lifting.',
          evidence: [
            'Gorbachev loosened control over Eastern Europe, which helped bring down the wall.[^r7-2]',
            'Crowds and border guards opened the crossings on November 9, 1989.[^r7-3]',
          ],
        },
      ],
    },
    evidence: ['RG36', 'RG37', 'RG38', 'RG39', 'RG40', 'RG41'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Reagan speaks at the Brandenburg Gate', date: 'June 1987' },
            { label: 'The INF Treaty is signed', date: 'December 1987' },
            { label: 'Reagan leaves office', date: 'January 1989' },
            { label: 'The Berlin Wall opens', date: 'November 1989' },
            { label: 'The Soviet Union ends', date: 'December 1991' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what did the INF Treaty do?',
          starters: ['The treaty', 'It removed', 'It mattered because'],
          checklist: ['Names the two leaders or countries', 'Mentions a class of missiles', 'Says why it mattered'],
          model:
            'The treaty was signed by Reagan and Gorbachev in 1987. It removed a whole class of missiles from Europe. It mattered because it was an actual cut in nuclear weapons, not just a limit.',
        },
        {
          kind: 'explain',
          prompt: 'Give one American cause and one Soviet cause of the end of the Cold War.',
          starters: ['One American cause was', 'One Soviet cause was', 'Together'],
          checklist: ['Names an American action', 'Names a change inside the Soviet bloc'],
          model:
            'One American cause was Reagan’s willingness to negotiate and sign the INF Treaty. One Soviet cause was Gorbachev loosening control over Eastern Europe. Together they helped end the conflict peacefully.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG36',
          intro: 'Read this line from Reagan’s 1987 speech in Berlin, then answer the questions.',
          questions: [
            {
              id: 'r7-s1',
              question: 'What does the wall in the line stand for?',
              options: [
                'A trade barrier between the United States and Japan',
                'The division of Europe between East and West',
                'A new defense system in space',
                'The border between the United States and Mexico',
              ],
              correctIndex: 1,
              rationale: 'The Berlin Wall was the symbol of the divided Cold War world.',
            },
            {
              id: 'r7-s2',
              question: 'Which earlier event in Berlin is part of the same story?',
              options: [
                'The Berlin airlift of 1948–1949',
                'The Boxer Rebellion',
                'The Zimmermann telegram',
                'The Treaty of Ghent',
              ],
              correctIndex: 0,
              rationale: 'The airlift was an early Cold War crisis over Berlin.',
            },
            {
              id: 'r7-s3',
              question: 'What happened to the wall after this speech?',
              options: [
                'It was extended around West Germany',
                'It stayed closed until the year 2000',
                'It opened in November 1989',
                'It was removed by a United Nations vote',
              ],
              correctIndex: 2,
              rationale: 'Crowds gathered and guards opened the crossings in November 1989.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG39',
          intro: 'Answer (a), (b), and (c) using the excerpt from the State Department history.',
          parts: [
            { label: 'a', prompt: 'Briefly describe how the excerpt says the Cold War ended.', model: 'It ended quickly, with little violence, and on terms that favored the United States.' },
            { label: 'b', prompt: 'Briefly explain ONE change inside the Soviet bloc that supports this.', model: 'Gorbachev loosened control over Eastern Europe, and the Berlin Wall opened in 1989.' },
            { label: 'c', prompt: 'Briefly explain ONE American action that helped.', model: 'Reagan and Gorbachev signed the INF Treaty in 1987.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which U.S. policy caused the end of the Cold War.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Rank U.S. policy against other causes.' },
            { label: 'Context', hint: 'Containment since 1947.' },
            { label: 'Evidence for U.S. policy', hint: 'Defense buildup, summits, INF Treaty.' },
            { label: 'Evidence for other causes', hint: 'Soviet economy, Gorbachev’s reforms, protests in Europe.' },
            { label: 'Complexity', hint: 'Explain how causes worked together.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Tear down this wall',
    dateline: 'June 12, 1987',
    location: 'The Brandenburg Gate, West Berlin',
    quote: 'Mr. Gorbachev, tear down this wall!',
    quoteCitationId: 'RG36',
    quoteSpeaker: 'President Ronald Reagan',
    quoteContext: 'A speech in front of the Berlin Wall',
  },
  whatHappened: {
    narrative: [
      'Reagan spoke at the Berlin Wall and signed the INF Treaty in 1987.[^RG36][^RG37]',
      'The wall opened in 1989, and the Soviet Union ended in 1991.[^r7-3][^RG40]',
    ],
    keyEvents: [
      { date: 'Jun 12, 1987', title: 'Berlin speech', detail: 'Reagan urges Gorbachev to tear down the wall.' },
      { date: 'Dec 8, 1987', title: 'INF Treaty', detail: 'The leaders sign a treaty removing a class of missiles.' },
      { date: 'May 27, 1988', title: 'Senate approval', detail: 'The Senate consents to ratify the treaty.' },
      { date: 'Nov 9, 1989', title: 'The wall opens', detail: 'Guards open the Berlin border crossings.' },
      { date: 'Dec 25, 1991', title: 'The Soviet Union ends', detail: 'The Soviet flag comes down over the Kremlin.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'George H. W. Bush', 'George Shultz'],
    strategicObjective: 'Cut nuclear danger and support freedom in Europe.',
    underlyingAssumptions: ['Strength and talks could work together.[^RG36]', 'A treaty could be checked and kept.[^r7-1]'],
    internalDebates: ['How much to trust Soviet promises.'],
    homeFrontConstraints: ['The Senate had to approve any treaty.[^RG41]'],
  },
  hanoi: {
    keyActors: ['Mikhail Gorbachev', 'East German officials', 'Boris Yeltsin'],
    strategicObjective: 'Reform the system without losing it.',
    underlyingAssumptions: ['Loosening control would not break up the bloc.[^r7-2]'],
    internalDebates: ['How far reform should go.'],
    homeFrontConstraints: ['Crowds and republics wanted more than Moscow offered.[^r7-3]'],
  },
  causalChain: {
    decision: { actor: 'Mikhail Gorbachev', action: 'Gorbachev loosened control over Eastern Europe.', date: '1989' },
    assumption: { premise: 'Reform would renew the Soviet system.', blindSpot: 'People used the openings to leave it.' },
    result: { immediate: 'The Berlin Wall opened.', counterAction: 'Communist governments fell across Eastern Europe.' },
    unintendedConsequence: 'The Soviet Union itself ended in 1991.',
    nextDecision: 'What role would the United States play as the only superpower?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What did the United States do after the Cold War?',
    framing: 'With the Soviet Union gone, America faced new choices at home and abroad, a story that runs into the 1990s.',
  },
  citations: [
    CITATION_REGISTRY['RG36'],
    CITATION_REGISTRY['RG37'],
    CITATION_REGISTRY['RG38'],
    CITATION_REGISTRY['RG39'],
    CITATION_REGISTRY['RG40'],
    CITATION_REGISTRY['RG41'],
    CITATION_REGISTRY['r7-1'],
    CITATION_REGISTRY['r7-2'],
    CITATION_REGISTRY['r7-3'],
    CITATION_REGISTRY['r7-4'],
    CITATION_REGISTRY['r7-5'],
  ],
};

export default chapter;
