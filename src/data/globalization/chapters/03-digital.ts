import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-digital',
  number: 3,
  timeframe: '1994–2000',
  leadImageId: 'oklahoma',
  title: 'A new economy and a split nation',
  subtitle: 'The internet, surpluses, terror at home, impeachment and a disputed vote',
  summary: 'Computers and the internet changed work. The budget showed a surplus. Scandal led to impeachment, and the 2000 election was very close.',
  layout: 'layered',
  sideLabels: ['Boom', 'Division'],
  story: {
    objectives: {
      ah1: ['Explain the digital economy', 'Explain impeachment', 'Explain the 2000 election'],
      apush: ['Explain technology and the economy (Topic 9.4)', 'Explain political conflict (Topic 9.2)', 'Explain cause and effect (Topic 9.4)'],
    },
    beats: [
      {
        id: 'net',
        kicker: '1990s',
        headline: 'Going online',
        body: [
          'A new technology was remaking work and daily life. Personal computers had spread through offices and homes, and in the 1990s the internet opened to ordinary users.',
          'In the 1980s and 1990s, “these technologies became part of everyday life.”[^GZ04] [^gz3-1] People used it to communicate and to search for information. New companies rose very fast. Investors poured money into internet firms, some of which had no profits, and many of those firms collapsed when the bubble burst around 2000.',
        ],
        visual: { kind: 'quote', citationId: 'GZ04' },
        checkId: 'gz3-q1',
      },
      {
        id: 'hope',
        kicker: 'Mixed feelings',
        headline: 'Hope and fear',
        body: [
          'Many people felt both hope and worry about the new age.[^gz3-1] The hope was easy to see. Information moved freely, new kinds of work appeared and the economy grew for years with low unemployment.',
          'The worry was real too. Skills could become outdated quickly. Jobs in factories declined as machines and foreign competition took their place. Those with more education tended to gain the most, so the gap in income widened. Some people also feared for their privacy and for what children might find online.',
        ],
        checkId: 'gz3-q2',
      },
      {
        id: 'surplus',
        kicker: '2000',
        headline: 'A surplus',
        body: [
          'In the early 1990s the deficit had seemed beyond control. Tax increases, limits on spending and lower military costs after the Cold War helped to shrink it.',
          'A booming economy did the rest, as higher incomes and stock gains brought in far more tax money. The yearly budget moved from a large gap to a record surplus by 2000.[^gz3-1] It was the first run of surpluses in decades. The national debt built up earlier did not vanish, and within a few years tax cuts, war and recession brought deficits back.',
        ],
        checkId: 'gz3-q3',
      },
      {
        id: 'oklahoma',
        imageId: 'oklahoma',
        kicker: '1995',
        headline: 'Oklahoma City',
        body: [
          'Not all threats came from abroad. In April 1995 a truck bomb destroyed a federal office building in Oklahoma City. It killed 168 people, including children in a day care center.[^gz3-1]',
          'The man chiefly responsible, Timothy McVeigh, was an American army veteran who hated the federal government. The attack drew attention to violent antigovernment groups. It was then the deadliest act of domestic terrorism in the nation’s history, and it led to tighter security around public buildings.',
        ],
        checkId: 'gz3-q4',
      },
      {
        id: 'impeach',
        kicker: '1998–1999',
        headline: 'Impeachment',
        body: [
          'Clinton had faced investigations for years. In 1998 it came out that he had had a relationship with a White House intern, Monica Lewinsky, and had denied it under oath.',
          'The House impeached Clinton over lying under oath and blocking justice. The Senate did not remove him, since the votes fell well short of two thirds.[^gz3-1] The votes split largely by party. Many people disapproved of his conduct but did not think it justified removal. The fight deepened bitterness between the parties.',
        ],
        checkId: 'gz3-q5',
      },
      {
        id: 'vote',
        imageId: 'ballot',
        kicker: '2000',
        headline: 'A close vote',
        body: [
          'The election of 2000 between Vice President Al Gore and Texas Governor George W. Bush was among the closest in history. It turned on Florida, where the margin was a few hundred votes.',
          'Disputes over unclear ballots led to recounts and lawsuits until the Supreme Court stopped the counting. Bush won the Electoral College, 271 to 266, but Gore received about 540,000 more votes overall.[^gz3-2] The result raised lasting questions about voting methods and the Electoral College.',
        ],
        checkId: 'gz3-q6',
      },
    ],
    debate: {
      question: 'Did the boom help everyone?',
      agreed: 'Growth was real, but gains and fears were uneven.[^gz3-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'The budget and economy improved.',
          evidence: ['A surplus appeared.[^gz3-1]', 'New tools opened new work.[^gz3-1]'],
        },
        { label: 'No', claim: 'Change also brought worry.', evidence: ['Many feared the new age.[^gz3-1]', 'Jobs changed fast.[^gz3-1]'] },
      ],
    },
    evidence: ['GZ04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'A bomb hits Oklahoma City', date: '1995' },
            { label: 'The House impeaches Clinton', date: '1998' },
            { label: 'The Senate acquits him', date: '1999' },
            { label: 'Bush and Gore face a close vote', date: '2000' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did technology change the economy?',
          starters: ['Computers', 'Work', 'So'],
          checklist: ['Mentions internet', 'Mentions daily life'],
          model: 'Computers spread. Work and daily life changed. So the economy shifted.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the 2000 election disputed?',
          starters: ['The', 'Gore', 'So'],
          checklist: ['Mentions electoral votes', 'Mentions popular vote'],
          model: 'The count was close. Gore had more popular votes. So many argued over it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ04',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'gz3-s1',
              question: 'The technologies meant are',
              options: ['computers and the internet', 'steam engines and long new canals', 'radios and telegraphs', 'atomic reactors'],
              correctIndex: 0,
              rationale: 'Digital.',
            },
            {
              id: 'gz3-s2',
              question: 'They spread widely in',
              options: ['the 1980s and 1990s', 'the 1840s and 1850s', 'the 1880s and 1890s', 'the 1920s and 1930s'],
              correctIndex: 0,
              rationale: 'Dates.',
            },
            {
              id: 'gz3-s3',
              question: 'A concern about them was',
              options: ['a shortage of horses', 'their effect on people’s lives', 'the sudden end of the printing press', 'a ban on electricity'],
              correctIndex: 1,
              rationale: 'Worry.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ04',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the change.', model: 'Computers and the internet became common.' },
            { label: 'b', prompt: 'Briefly explain ONE effect.', model: 'New kinds of work and new worries.' },
            { label: 'c', prompt: 'Briefly explain ONE political conflict of the time.', model: 'Impeachment or the 2000 vote.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the 1990s were a time of prosperity and division.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much of each.' },
            { label: 'Context', hint: 'End of Cold War.' },
            { label: 'Prosperity', hint: 'Surplus and tools.' },
            { label: 'Division', hint: 'Impeachment and vote.' },
            { label: 'Complexity', hint: 'Weigh both.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Wealth and new tools grew in the late 1990s.[^gz3-1]', 'So did bitter fights in politics.[^gz3-2]'],
    keyEvents: [
      { date: '1995', title: 'Bombing', detail: 'Oklahoma City.' },
      { date: '1998', title: 'Impeached', detail: 'Clinton.' },
      { date: '1999', title: 'Acquitted', detail: 'He stays.' },
      { date: '2000', title: 'Election', detail: 'Very close.' },
    ],
  },
  washington: {
    keyActors: ['Al Gore'],
    strategicObjective: 'Keep the gains of the 1990s.',
    underlyingAssumptions: ['More voters chose him.[^gz3-2]'],
    internalDebates: ['Whether to contest.[^gz3-2]'],
    homeFrontConstraints: ['The electoral count.[^gz3-2]'],
  },
  hanoi: {
    keyActors: ['George W. Bush'],
    strategicObjective: 'Win the White House.',
    underlyingAssumptions: ['He had enough electoral votes.[^gz3-2]'],
    internalDebates: ['How to govern after.[^gz3-2]'],
    homeFrontConstraints: ['A divided public.[^gz3-2]'],
  },
  causalChain: {
    decision: { actor: 'Voters', action: 'They split almost evenly.', date: '2000' },
    assumption: { premise: 'A clear winner would appear.', blindSpot: 'A dispute would follow.' },
    result: { immediate: 'The count was fought.', counterAction: 'Bush took office.' },
    unintendedConsequence: 'Division grew.',
    nextDecision: 'What did September bring?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What changed in September 2001?', framing: 'Terror attacks on the United States.' },
  citations: ['GZ04', 'gz3-1', 'gz3-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
