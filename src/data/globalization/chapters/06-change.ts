import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-change',
  number: 6,
  timeframe: '2008–2015',
  leadImageId: 'obama',
  title: 'Obama and the politics of change',
  subtitle: 'A historic win, a stimulus, health care reform and a new protest right',
  summary: 'Obama won in 2008. He signed a stimulus and a health care law. A new conservative movement pushed back.',
  layout: 'layered',
  sideLabels: ['Reform', 'Backlash'],
  story: {
    objectives: {
      ah1: ['Explain the 2008 election', 'Explain health reform', 'Explain the Tea Party'],
      apush: ['Explain political change (Topic 9.2)', 'Explain policy debates (Topic 9.6)', 'Analyze a primary source (Topic 9.2)'],
    },
    beats: [
      {
        id: 'election',
        imageId: 'obama',
        kicker: '2008',
        headline: 'A historic win',
        body: [
          'In 2008 the Democrats nominated Barack Obama, a senator from Illinois, after a long contest with Hillary Clinton. He had opposed the war in Iraq. The Republicans chose Senator John McCain.',
          'With the economy collapsing, voters wanted change. Obama beat McCain. He was the first Black nominee of a major party, and he won.[^gz6-1] For many the victory was a landmark in a history that ran from slavery through the civil rights movement. It did not end racial inequality or conflict.',
        ],
        checkId: 'gz6-q1',
      },
      {
        id: 'speech',
        imageId: 'inaugural',
        kicker: 'January 2009',
        headline: 'Hope',
        body: [
          'Obama took office in January 2009 in the middle of war and economic crisis. A huge crowd gathered in Washington for the inauguration.',
          'He did not hide the difficulties. He said that Americans had gathered because “we have chosen hope over fear, unity of purpose over conflict and discord.”[^GZ08] [^gz6-2] His theme was that people with different views could still work together. In practice the parties grew further apart during his years, and many of his main laws passed with little or no Republican support.',
        ],
        visual: { kind: 'quote', citationId: 'GZ08' },
        checkId: 'gz6-q2',
      },
      {
        id: 'stimulus',
        imageId: 'recovery',
        kicker: '2009',
        headline: 'Stimulus',
        body: [
          'The first task was the recession. Jobs were vanishing by the hundreds of thousands each month.',
          'The American Recovery and Reinvestment Act of 2009 put almost 800 billion dollars into the economy through tax cuts, aid to states and spending on roads, schools and energy.[^gz6-1] The idea, going back to the New Deal era, was that government should spend when others would not. Supporters said it prevented a deeper slump. Critics said it cost too much and did too little.',
        ],
        checkId: 'gz6-q3',
      },
      {
        id: 'aca',
        imageId: 'aca',
        kicker: 'March 2010',
        headline: 'Health care',
        body: [
          'Obama then took up the goal that had defeated Clinton. In March 2010 he signed the Affordable Care Act, which aimed to give all Americans health insurance they could afford.[^gz6-1]',
          'It barred insurers from refusing people because of past illness, let young adults stay on a parent’s plan, widened Medicaid and helped others buy coverage. It also required most people to have insurance. Millions gained coverage. Opponents challenged it in court and in Congress, and the fight over it lasted for years.',
        ],
        checkId: 'gz6-q4',
      },
      {
        id: 'tea',
        kicker: '2009–2010',
        headline: 'Tea Party',
        body: [
          'The bank rescue, the stimulus and the health law alarmed many conservatives. In 2009 a new movement called the Tea Party took shape.',
          'It wanted less spending, lower taxes and a smaller government.[^gz6-1] Local groups held rallies and backed candidates in Republican primaries. In 2010 Republicans won control of the House. The movement pushed the party to the right and made compromise with the president much harder.',
        ],
        checkId: 'gz6-q5',
      },
      {
        id: 'campaign',
        kicker: 'A new style',
        headline: 'Online politics',
        body: [
          'Obama’s campaigns also changed how elections were run. His team used the internet in new ways to raise money in small amounts, organize volunteers and reach young voters. Later campaigns copied this.[^gz6-1]',
          'Social media let candidates speak directly to supporters without going through newspapers or television. That could draw new people into politics. It could also spread false claims quickly and sort people into groups that heard only what they already believed.',
        ],
        checkId: 'gz6-q6',
      },
    ],
    debate: {
      question: 'Was the health law a good step?',
      agreed: 'Supporters saw coverage. Critics saw too much government.[^gz6-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'More people could get insurance.',
          evidence: ['It aimed at all Americans.[^gz6-1]', 'It sought lower costs.[^gz6-1]'],
        },
        {
          label: 'No',
          claim: 'Government grew too much.',
          evidence: ['A movement opposed spending.[^gz6-1]', 'Critics called it socialism.[^gz6-1]'],
        },
      ],
    },
    evidence: ['GZ08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Obama wins the election', date: 'November 2008' },
            { label: 'He takes office', date: 'January 2009' },
            { label: 'The stimulus passes', date: 'February 2009' },
            { label: 'The health law is signed', date: 'March 2010' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was a stimulus passed?',
          starters: ['The', 'It', 'So'],
          checklist: ['Mentions recession', 'Mentions jobs'],
          model: 'The recession was deep. The law put money into the economy. So it aimed to add jobs.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the Tea Party form?',
          starters: ['Many', 'They', 'So'],
          checklist: ['Mentions spending', 'Mentions size of government'],
          model: 'Many disliked new spending. They wanted limits. So a movement formed.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ08',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gz6-s1',
              question: 'The speaker was',
              options: ['Ronald Reagan', 'Richard Nixon', 'Barack Obama', 'Calvin Coolidge'],
              correctIndex: 2,
              rationale: 'Obama.',
            },
            {
              id: 'gz6-s2',
              question: 'The speech was given during',
              options: ['the second war with Britain', 'a severe recession', 'the Gilded Age', 'the Korean War'],
              correctIndex: 1,
              rationale: 'Recession.',
            },
            {
              id: 'gz6-s3',
              question: 'An early response to it was',
              options: ['a stimulus law', 'a new tariff of 1930', 'a silver purchase', 'a neutrality act'],
              correctIndex: 0,
              rationale: 'Stimulus.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ08',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the message.', model: 'Hope and unity over fear.' },
            { label: 'b', prompt: 'Briefly explain ONE policy that followed.', model: 'Stimulus or health reform.' },
            { label: 'c', prompt: 'Briefly explain ONE opposition.', model: 'The Tea Party.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Obama’s presidency changed the role of government.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'Recession.' },
            { label: 'Change', hint: 'Health and stimulus.' },
            { label: 'Continuity', hint: 'Older programs.' },
            { label: 'Complexity', hint: 'Weigh opposition.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A crisis framed a new presidency.[^gz6-2]', 'Big laws met a strong answer.[^gz6-1]'],
    keyEvents: [
      { date: '2008', title: 'Election', detail: 'Obama wins.' },
      { date: '2009', title: 'Stimulus', detail: 'Spending.' },
      { date: '2010', title: 'Health', detail: 'New law.' },
      { date: '2010', title: 'Tea Party', detail: 'Pushback.' },
    ],
  },
  washington: {
    keyActors: ['Barack Obama'],
    strategicObjective: 'Recover and reform.',
    underlyingAssumptions: ['Choose hope over fear.[^GZ08]'],
    internalDebates: ['Which reforms first.[^gz6-1]'],
    homeFrontConstraints: ['Strong opposition.[^gz6-1]'],
  },
  hanoi: {
    keyActors: ['Tea Party supporters'],
    strategicObjective: 'Limit government.',
    underlyingAssumptions: ['Spending is too high.[^gz6-1]'],
    internalDebates: ['How to organize.[^gz6-1]'],
    homeFrontConstraints: ['A president with support.[^gz6-1]'],
  },
  causalChain: {
    decision: { actor: 'Voters', action: 'They chose Obama.', date: '2008' },
    assumption: { premise: 'Debate would cool.', blindSpot: 'It would sharpen.' },
    result: { immediate: 'New laws passed.', counterAction: 'Opposition grew.' },
    unintendedConsequence: 'Parties split further.',
    nextDecision: 'What other fights followed?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What disputes shaped the new century?', framing: 'Immigration, marriage and climate.' },
  citations: ['GZ08', 'gz6-1', 'gz6-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
