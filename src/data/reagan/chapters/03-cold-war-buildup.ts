import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-cold-war-buildup',
  number: 3,
  timeframe: '1981–1983',
  leadImageId: 'beirut-barracks-1983',
  title: 'Facing the Soviet Union',
  subtitle: 'An evil empire, a space shield, and a deadly week in 1983',
  summary:
    'Reagan took a hard line against the Soviet Union. He called it an evil empire and asked scientists to build a defense against nuclear missiles. In October 1983, a bomb killed 241 Americans at a Marine barracks in Beirut, and days later U.S. forces invaded Grenada. Relations with the Soviets sank to their lowest point in years.',
  isLandmark: false,
  layout: 'layered',
  sideLabels: ['Washington', 'Moscow'],
  story: {
    objectives: {
      ah1: [
        'Describe Reagan’s view of the Soviet Union',
        'Explain what the Strategic Defense Initiative was meant to do',
        'Describe what happened in Beirut and Grenada in 1983',
      ],
      apush: [
        'Explain how and why U.S. Cold War policy changed under Reagan (Topic 9.3)',
        'Explain continuity and change in containment from the 1940s to the 1980s (Skill 4.A)',
        'Evaluate the point of view and audience of the evil empire speech (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'evil-empire',
        kicker: 'March 8, 1983',
        headline: 'An evil empire',
        body: [
          'Reagan came into office sure that the Soviet Union would end up, as he put it in 1982, on the ash heap of history. He wanted to speed that day along. Defense spending rose from $171 billion in 1981 to $229 billion in 1985, the highest since the Vietnam War. Reagan called his approach peace through strength.[^r3-4]',
          'In March 1983 Reagan spoke to a group of church leaders in Orlando, Florida. A movement for a freeze on building new nuclear weapons was growing, and in 1982 almost a million people had rallied for it in New York’s Central Park.[^r3-4] Reagan urged the church leaders not to treat both sides as equally at fault. He warned them not “to ignore the facts of history and the aggressive impulses of an evil empire”.[^RG12]',
        ],
        visual: { kind: 'quote', citationId: 'RG12' },
        checkId: 'r3-q1',
      },
      {
        id: 'sdi',
        imageId: 'reagan-sdi-speech-1987',
        kicker: 'March 23, 1983',
        headline: 'A shield in space',
        body: [
          'Two weeks later, Reagan spoke on television. He asked scientists to find a way to stop enemy missiles before they landed. The goal was “to give us the means of rendering these nuclear weapons impotent and obsolete.”[^RG13] Obsolete means out of date and useless.',
          'The plan was called the Strategic Defense Initiative. Critics called it Star Wars, and even Secretary of State George Shultz privately doubted the technology existed.[^r3-4] The Soviets disliked it. The State Department’s historians say it was something “which Soviet leaders found highly threatening”.[^RG16]',
        ],
        checkId: 'r3-q2',
      },
      {
        id: 'fall-1983',
        kicker: 'Fall 1983',
        headline: 'A dangerous season',
        body: [
          'By late 1983 things were tense. The Soviets shot down a Korean passenger plane. After arms talks broke down, NATO placed new Pershing II missiles in Western Europe to answer Soviet missiles in the East, and Soviet negotiators walked out.[^r3-1][^r3-4]',
          'The two superpowers had almost stopped talking.[^r3-1]',
        ],
        checkId: 'r3-q3',
      },
      {
        id: 'beirut',
        imageId: 'beirut-barracks-1983',
        kicker: 'October 23, 1983',
        headline: 'Beirut',
        body: [
          'In 1982 Reagan had sent U.S. Marines to Lebanon, a country torn by civil war, as peacekeepers.[^r3-4] On October 23, 1983, a truck bomb hit their barracks in Beirut. It killed 241 American service members.[^r3-2]',
          'Four days later, Reagan spoke to the country. “More than 200 of the sleeping men were killed in that one hideous, insane attack.”[^RG15] Under pressure from Congress and the public, he pulled the Marines out of Lebanon in March 1984.[^r3-4]',
        ],
        checkId: 'r3-q4',
      },
      {
        id: 'grenada',
        imageId: 'grenada-ch53-1983',
        kicker: 'October 1983',
        headline: 'Grenada',
        body: [
          'In the same week, U.S. forces invaded Grenada, a small island in the Caribbean, after a group with ties to Cuba seized power there. About 1,000 Americans were on the island, 800 of them medical students. Reagan said Caribbean neighbors had asked for help.[^r3-3][^r3-4] “These small, peaceful nations needed our help.”[^RG14]',
          'The fighting was over in less than a week, and most Americans cheered. In Central America, Reagan backed anticommunist forces instead of sending troops. From 1981 to 1990 the United States gave more than $4 billion to the government of El Salvador to fight left-wing rebels.[^r3-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r3-q5',
      },
    ],
    debate: {
      question: 'Did Reagan’s hard line make the world safer or more dangerous?',
      agreed:
        'In 1983, tensions with the Soviet Union reached their worst level of Reagan’s first term.[^r3-1] People disagree about whether his hard line caused it or answered a real threat.',
      positions: [
        {
          label: 'Strength was needed',
          claim: 'The Soviet Union was a real danger. Showing strength made clear that pressure would not work.',
          evidence: [
            'Reagan warned against ignoring the aggressive impulses of an evil empire.[^RG12]',
            'He sought a defense that would make nuclear weapons “impotent and obsolete”.[^RG13]',
          ],
        },
        {
          label: 'It raised the risk',
          claim: 'Harsh words and new weapons made the Soviets fear an attack. Talks broke down just when they mattered most.',
          evidence: [
            'Soviet leaders found the defense plan highly threatening.[^RG16]',
            'Soviet negotiators walked out of arms talks in 1983.[^r3-1]',
          ],
        },
      ],
    },
    evidence: ['RG12', 'RG13', 'RG14', 'RG15', 'RG16'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events of 1983 in order.',
          items: [
            { label: 'Reagan gives the evil empire speech', date: 'March 8' },
            { label: 'Reagan announces a missile defense plan', date: 'March 23' },
            { label: 'A bomb hits the Marine barracks in Beirut', date: 'October 23' },
            { label: 'Reagan explains Lebanon and Grenada to the country', date: 'October 27' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what was the Strategic Defense Initiative?',
          starters: ['It was a plan to', 'Reagan hoped it would', 'The Soviets'],
          checklist: ['Says it was a defense against missiles', 'Says Reagan wanted nuclear weapons to be useless', 'Mentions the Soviet reaction'],
          model:
            'It was a plan to build a defense that could stop enemy missiles. Reagan hoped it would make nuclear weapons useless. The Soviets saw it as a threat.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Reagan say he sent forces to Grenada?',
          starters: ['Americans on the island', 'Neighboring countries', 'Reagan argued'],
          checklist: ['Mentions the Americans on the island', 'Mentions a request from neighbors'],
          model:
            'Americans on the island included about 800 medical students. Neighboring countries had asked for help. Reagan argued that these small nations needed it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG12',
          intro: 'Read this part of Reagan’s 1983 speech, then answer the questions.',
          questions: [
            {
              id: 'r3-s1',
              question: 'What was Reagan arguing against?',
              options: [
                'Treating both superpowers as equally to blame',
                'Spending any money on the military',
                'Joining any alliance with Europe',
                'Teaching history in public schools',
              ],
              correctIndex: 0,
              rationale: 'Reagan told the leaders not to label both sides equally at fault and ignore the Soviet record.',
            },
            {
              id: 'r3-s2',
              question: 'Which earlier policy does this view most closely continue?',
              options: [
                'The Good Neighbor Policy of the 1930s',
                'Containment of communism after 1947',
                'Isolationism after World War I',
                'The Open Door Policy of 1899',
              ],
              correctIndex: 1,
              rationale: 'Containment held that Soviet expansion had to be resisted. Reagan’s view built on it.',
            },
            {
              id: 'r3-s3',
              question: 'Which action in the same period fits the speaker’s view?',
              options: [
                'Cutting the size of the armed forces',
                'Ending the NATO alliance',
                'Seeking a new missile defense',
                'Freezing all weapons building',
              ],
              correctIndex: 2,
              rationale: 'Two weeks later, Reagan announced the missile defense research effort.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG13',
          intro: 'Answer (a), (b), and (c) using the excerpt from Reagan’s 1983 television address.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the excerpt asks for.', model: 'It asks scientists to give the country a way to make nuclear weapons useless.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the Soviets objected.', model: 'A defense could weaken their ability to strike back, which would upset the balance between the two sides.' },
            { label: 'c', prompt: 'Briefly explain ONE other event of 1983 that raised Cold War tension.', model: 'The Soviet downing of a Korean airliner, or the walkout of Soviet arms negotiators.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Reagan’s first term marked a change in U.S. Cold War policy compared with the détente of the 1970s.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed from détente.' },
            { label: 'Context', hint: 'Nixon’s visits to China and the Soviet Union, and the invasion of Afghanistan in 1979.' },
            { label: 'Evidence of change', hint: 'Evil empire rhetoric, the missile defense plan.' },
            { label: 'Evidence of continuity', hint: 'Containment goals and NATO.' },
            { label: 'Complexity', hint: 'Consider what changed after 1985.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Make them obsolete',
    dateline: 'March 23, 1983',
    location: 'The Oval Office',
    quote: 'to give us the means of rendering these nuclear weapons impotent and obsolete.',
    quoteCitationId: 'RG13',
    quoteSpeaker: 'President Ronald Reagan',
    quoteContext: 'His call to scientists in a television address',
  },
  whatHappened: {
    narrative: [
      'In March 1983, Reagan called the Soviet Union an evil empire and proposed a missile defense.[^RG12][^RG13]',
      'By the fall, talks had broken down.[^r3-1] A bomb in Beirut killed 241 Americans, and U.S. forces invaded Grenada.[^r3-2][^r3-3]',
    ],
    keyEvents: [
      { date: 'Mar 8, 1983', title: 'Evil empire', detail: 'Reagan speaks to church leaders in Orlando.' },
      { date: 'Mar 23, 1983', title: 'Missile defense', detail: 'Reagan announces the Strategic Defense Initiative idea.' },
      { date: 'Fall 1983', title: 'Talks break down', detail: 'Soviet negotiators walk out of arms talks.' },
      { date: 'Oct 23, 1983', title: 'Beirut bombing', detail: 'A bomb kills 241 American service members.' },
      { date: 'Oct 1983', title: 'Grenada', detail: 'U.S. forces invade the Caribbean island.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'U.S. armed forces', 'NATO partners'],
    strategicObjective: 'Resist Soviet power and show American strength.',
    underlyingAssumptions: ['The Soviet system was aggressive.[^RG12]', 'Technology could make nuclear weapons useless.[^RG13]'],
    internalDebates: ['Whether to freeze nuclear weapons or build more.[^RG12]'],
    homeFrontConstraints: ['The loss in Beirut raised hard questions about the mission.[^RG15]'],
  },
  hanoi: {
    keyActors: ['Soviet leaders', 'Soviet arms negotiators'],
    strategicObjective: 'Keep the balance of power and block new American advantages.',
    underlyingAssumptions: ['A missile defense could weaken Soviet deterrence.[^RG16]'],
    internalDebates: ['Whether to keep talking.[^r3-1]'],
    homeFrontConstraints: ['Competing with new American programs would cost money.'],
  },
  causalChain: {
    decision: { actor: 'Ronald Reagan', action: 'Reagan proposed a missile defense.', date: 'March 23, 1983' },
    assumption: { premise: 'A defense would make nuclear weapons useless.', blindSpot: 'The Soviets saw it as a threat.' },
    result: { immediate: 'The Soviets objected.', counterAction: 'Arms talks broke down later in 1983.' },
    unintendedConsequence: 'Relations sank to their lowest point of Reagan’s first term.',
    nextDecision: 'Could talks restart with a new Soviet leader?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What was life like at home in the 1980s?',
    framing: 'Reagan ran again in 1984. Chapter 4 asks why he won so big, and who was left out of the sunny picture.',
  },
  citations: [
    CITATION_REGISTRY['RG12'],
    CITATION_REGISTRY['RG13'],
    CITATION_REGISTRY['RG14'],
    CITATION_REGISTRY['RG15'],
    CITATION_REGISTRY['RG16'],
    CITATION_REGISTRY['r3-1'],
    CITATION_REGISTRY['r3-2'],
    CITATION_REGISTRY['r3-3'],
    CITATION_REGISTRY['r3-4'],
  ],
};

export default chapter;
