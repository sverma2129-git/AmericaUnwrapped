import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-gorbachev',
  number: 6,
  timeframe: '1985–1986',
  leadImageId: 'reagan-gorbachev-reykjavik-1986',
  title: 'Reagan meets Gorbachev',
  subtitle: 'A new Soviet leader and two summits that changed the mood',
  summary:
    'Mikhail Gorbachev became leader of the Soviet Union in March 1985. He wanted to reform his country and needed calmer relations with the United States. He and Reagan met in Geneva in 1985 and in Reykjavik in 1986, where they talked about ending all nuclear weapons. The Cold War began to thaw.',
  isLandmark: false,
  layout: 'layered',
  sideLabels: ['Reagan’s side', 'Gorbachev’s side'],
  story: {
    objectives: {
      ah1: [
        'Explain who Gorbachev was and what he wanted',
        'Describe what happened at the first two summits',
        'Explain why relations improved after 1985',
      ],
      apush: [
        'Explain the causes of the end of the Cold War (Topic 9.3)',
        'Explain change in U.S.-Soviet relations from 1983 to 1986 (Skill 4.A)',
        'Weigh the roles of different leaders in a historical change (Skill 5.B)',
      ],
    },
    beats: [
      {
        id: 'low-point',
        kicker: '1983',
        headline: 'A low point',
        body: [
          'In fall 1983, relations between the two superpowers were at their worst. A Korean airliner had been shot down, NATO had placed new missiles in Europe, and Soviet negotiators had walked out of talks.[^r6-1]',
          'There was no one in Moscow to talk to for long. Reagan traded harsh words with three Soviet leaders in a row, Leonid Brezhnev, Yuri Andropov and Konstantin Chernenko, who followed one another quickly.[^r6-2]',
        ],
        checkId: 'r6-q1',
      },
      {
        id: 'new-leader',
        kicker: 'March 1985',
        headline: 'A new kind of leader',
        body: [
          'Then the Soviet Union got a new leader. He was young for the job, and he was ready to talk. “The March 1985 appointment of Mikhail Gorbachev as General Secretary of the Communist Party of the Soviet Union provided Reagan with a viable negotiating partner.”[^RG33] Viable means workable.',
          'Gorbachev still believed in socialism, but he knew his country had to change. His plan to fix the weak economy was called perestroika, which means rebuilding. He also began glasnost, more openness in government.[^r6-2] The army cost a lot. A State Department history puts it this way: “In order to restructure the Soviet economy and reform domestic society, Gorbachev needed to reduce military spending at home and political tensions abroad.”[^RG42]',
        ],
        visual: { kind: 'quote', citationId: 'RG42' },
        checkId: 'r6-q2',
      },
      {
        id: 'geneva',
        imageId: 'reagan-gorbachev-geneva-1985',
        kicker: 'November 1985',
        headline: 'Geneva',
        body: [
          'The two leaders met for the first time in Geneva, Switzerland. They would meet four times in all. “Reagan and Gorbachev held four summit meetings between November 1985 and May 1988 in Geneva, Reykjavik, Washington, and Moscow.”[^RG35]',
          'The first meeting did not settle the big questions. But the leaders began to know each other, and over time they came to trust each other in a way no American and Soviet leaders had before.[^r6-2]',
        ],
        checkId: 'r6-q3',
      },
      {
        id: 'reykjavik',
        imageId: 'reagan-gorbachev-reykjavik-1986',
        kicker: 'October 1986',
        headline: 'Reykjavik',
        body: [
          'A year later, they met in Iceland. The talk went further than anyone expected. “At Reykjavik in October 1986, Reagan and Gorbachev discussed the prospect of abolishing all nuclear weapons.”[^RG34] Abolishing means getting rid of completely.',
          'No agreement was signed there. Still, a door had opened, and the trust they had built made a real treaty possible the next year.[^r6-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r6-q4',
      },
    ],
    debate: {
      question: 'Who made the thaw happen?',
      agreed:
        'Relations improved after Gorbachev came to power in 1985.[^RG33] People disagree about who deserves the most credit.',
      positions: [
        {
          label: 'Gorbachev made the first move',
          claim: 'The Soviet leader needed peace to reform his country, so he changed course first.',
          evidence: [
            'He needed to cut military spending and tensions to reform at home.[^RG42]',
            'The State Department’s history says Gorbachev took the initiative.[^RG43]',
          ],
        },
        {
          label: 'Reagan was ready to talk',
          claim: 'A president who had been tough was willing to negotiate when a partner appeared.',
          evidence: [
            'The same history says Reagan was well prepared to adopt negotiations.[^RG43]',
            'At Reykjavik, he discussed abolishing all nuclear weapons.[^RG34]',
          ],
        },
      ],
    },
    evidence: ['RG33', 'RG34', 'RG35', 'RG42', 'RG43'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Soviet negotiators walk out of arms talks', date: '1983' },
            { label: 'Gorbachev becomes Soviet leader', date: 'March 1985' },
            { label: 'First summit, in Geneva', date: 'November 1985' },
            { label: 'Second summit, in Reykjavik', date: 'October 1986' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, why did Gorbachev want better relations?',
          starters: ['The Soviet economy', 'Military spending', 'So Gorbachev'],
          checklist: ['Mentions economic trouble', 'Mentions reform', 'Mentions military spending'],
          model:
            'The Soviet economy was struggling and Gorbachev wanted to reform it. Military spending took money that reform needed. So Gorbachev sought calmer relations and arms agreements.',
        },
        {
          kind: 'explain',
          prompt: 'Why do people remember Reykjavik even though no deal was signed?',
          starters: ['At Reykjavik', 'The leaders', 'It mattered because'],
          checklist: ['Mentions the idea of ending nuclear weapons', 'Says why it mattered'],
          model:
            'At Reykjavik, Reagan and Gorbachev talked about ending all nuclear weapons. The leaders showed they were willing to discuss big changes. It mattered because later talks led to a real treaty.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG43',
          intro: 'Read this sentence from a State Department history, then answer the questions.',
          questions: [
            {
              id: 'r6-s1',
              question: 'Which view does the sentence support?',
              options: [
                'Reagan alone ended the Cold War through force',
                'Gorbachev began the change and Reagan answered',
                'Neither leader wanted to talk at all',
                'The change came only from American voters',
              ],
              correctIndex: 1,
              rationale: 'The sentence gives the initiative to Gorbachev and readiness to Reagan.',
            },
            {
              id: 'r6-s2',
              question: 'Which problem helped push Gorbachev toward talks?',
              options: [
                'A weak Soviet economy',
                'A surplus of Soviet money',
                'A new American draft',
                'The end of NATO',
              ],
              correctIndex: 0,
              rationale: 'Reform needed less military spending and less tension.',
            },
            {
              id: 'r6-s3',
              question: 'Which earlier period also saw efforts to ease Cold War tension?',
              options: [
                'The Red Scare of the 1950s',
                'The Korean War',
                'Détente in the 1970s',
                'The Berlin airlift of 1948',
              ],
              correctIndex: 2,
              rationale: 'Nixon and Brezhnev pursued détente, including arms limits.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG42',
          intro: 'Answer (a), (b), and (c) using the excerpt from the State Department history.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Gorbachev’s problem in the excerpt.', model: 'He needed to reform the economy and society, which required less military spending and less tension.' },
            { label: 'b', prompt: 'Briefly explain ONE result of his search for better relations.', model: 'Reagan and Gorbachev held summits and later signed the INF Treaty in 1987.' },
            { label: 'c', prompt: 'Briefly explain ONE reason relations had been poor before 1985.', model: 'In 1983, the shooting down of a Korean airliner, new NATO missiles and walkouts from talks raised tension.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which new leadership changed U.S.-Soviet relations in the 1980s.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much leaders caused the change.' },
            { label: 'Context', hint: 'Cold War since the 1940s and the low point of 1983.' },
            { label: 'Evidence for leaders', hint: 'Gorbachev’s reforms and the summits.' },
            { label: 'Evidence for other causes', hint: 'The weak Soviet economy and the arms race.' },
            { label: 'Complexity', hint: 'Show how causes worked together.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'All nuclear weapons',
    dateline: 'October 1986',
    location: 'Reykjavik, Iceland',
    quote: 'At Reykjavik in October 1986, Reagan and Gorbachev discussed the prospect of abolishing all nuclear weapons.',
    quoteCitationId: 'RG34',
    quoteSpeaker: 'Office of the Historian, U.S. Department of State',
    quoteContext: 'A later summary of the Reykjavik summit',
  },
  whatHappened: {
    narrative: [
      'After the tense fall of 1983, Gorbachev came to power in March 1985.[^r6-1][^RG33]',
      'He and Reagan met in Geneva and Reykjavik, and talked about ending nuclear weapons.[^RG35][^RG34]',
    ],
    keyEvents: [
      { date: 'Fall 1983', title: 'Low point', detail: 'Soviet negotiators walk out of arms talks.' },
      { date: 'Mar 1985', title: 'Gorbachev', detail: 'He becomes General Secretary of the Soviet Communist Party.' },
      { date: 'Nov 1985', title: 'Geneva', detail: 'Reagan and Gorbachev meet for the first time.' },
      { date: 'Oct 1986', title: 'Reykjavik', detail: 'The leaders discuss abolishing all nuclear weapons.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'George Shultz'],
    strategicObjective: 'Negotiate from strength and cut the nuclear danger.',
    underlyingAssumptions: ['A personal bond with Gorbachev could help.[^RG43]'],
    internalDebates: ['Whether to trust a Soviet leader.[^RG33]'],
    homeFrontConstraints: ['Many Americans remained wary of the Soviets.'],
  },
  hanoi: {
    keyActors: ['Mikhail Gorbachev', 'Soviet officials'],
    strategicObjective: 'Ease tension so that reform at home could go forward.',
    underlyingAssumptions: ['Reform required less military spending.[^RG42]'],
    internalDebates: ['How far to go in giving ground to the Americans.'],
    homeFrontConstraints: ['The economy was struggling.[^RG42]'],
  },
  causalChain: {
    decision: { actor: 'Mikhail Gorbachev', action: 'Gorbachev sought talks to free money for reform.', date: '1985' },
    assumption: { premise: 'Arms deals would let the Soviet Union reform.', blindSpot: 'Reform could release forces he could not control.' },
    result: { immediate: 'Two summits in two years.', counterAction: 'Reagan agreed to keep talking.' },
    unintendedConsequence: 'The talks led to a treaty, and reform spread beyond what Moscow planned.',
    nextDecision: 'Would the leaders sign a real deal?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did the Cold War end?',
    framing: 'Talks were moving and reform was spreading. Chapter 7 follows the Berlin Wall and the end of the Soviet Union.',
  },
  citations: [
    CITATION_REGISTRY['RG33'],
    CITATION_REGISTRY['RG34'],
    CITATION_REGISTRY['RG35'],
    CITATION_REGISTRY['RG42'],
    CITATION_REGISTRY['RG43'],
    CITATION_REGISTRY['r6-1'],
    CITATION_REGISTRY['r6-2'],
  ],
};

export default chapter;
