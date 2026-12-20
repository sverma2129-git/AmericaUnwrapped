import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-clinton',
  number: 2,
  timeframe: '1992–1996',
  leadImageId: 'clinton',
  title: 'Clinton and the middle road',
  subtitle: 'A three-way race, a trade pact, a fight with Congress and welfare reform',
  summary: 'Clinton won in 1992 as a new kind of Democrat. He signed a trade pact. After Republicans took Congress, he signed a welfare law.',
  layout: 'layered',
  sideLabels: ['Open trade', 'Worker worry'],
  story: {
    objectives: {
      ah1: ['Explain the 1992 election', 'Explain the trade pact', 'Explain welfare reform'],
      apush: ['Explain economic policy (Topic 9.4)', 'Explain conservatism after 1980 (Topic 9.2)', 'Analyze a primary source (Topic 9.4)'],
    },
    beats: [
      {
        id: 'race',
        imageId: 'clinton',
        kicker: '1992',
        headline: 'Three way race',
        body: [
          'In 1992 the Democrats chose Bill Clinton, the young governor of Arkansas. He called himself a New Democrat, meaning that he would mix concern for working families with support for markets, spending limits and crime control.[^gz2-1]',
          'A Texas business owner, Ross Perot, ran on his own and attacked the deficit and trade deals. He took 19 percent of the vote, very large for a candidate outside the two parties.[^gz2-1] Clinton won with less than half of all votes cast. His campaign kept returning to the economy.',
        ],
        checkId: 'gz2-q1',
      },
      {
        id: 'health',
        kicker: '1993–1994',
        headline: 'Health plan',
        body: [
          'Many Americans had no health insurance, and costs were rising fast. Clinton made reform a main goal and put Hillary Clinton in charge of drawing up a plan.',
          'It aimed to cover everyone, largely through employers and new pools of buyers under federal rules. Insurers and many business groups attacked it as too complex and too much government. The health care plan failed without even coming to a full vote.[^gz2-1] The defeat showed how hard large reform could be, and it helped Republicans in the next election.',
        ],
        checkId: 'gz2-q2',
      },
      {
        id: 'nafta',
        imageId: 'nafta',
        kicker: '1993',
        headline: 'Open trade',
        body: [
          'Clinton also pushed for freer trade, often with more Republican than Democratic support. The North American Free Trade Agreement joined the United States, Canada and Mexico.[^gz2-2]',
          'He said, “NAFTA will tear down trade barriers between our three nations.”[^GZ02] [^gz2-2] Supporters said it would open markets and create jobs. Labor unions and others warned that factories would move to Mexico for cheaper labor. Trade grew greatly. Some industries gained, while some towns lost work. The argument over such deals still goes on.',
        ],
        visual: { kind: 'quote', citationId: 'GZ02' },
        checkId: 'gz2-q3',
      },
      {
        id: 'global',
        kicker: 'His case',
        headline: 'A new world',
        body: [
          'Trade was one part of a wider change called globalization. Goods, money, information and people moved across borders faster than before.',
          'Clinton argued that the country had to adapt and could not shut the change out. He told the public, “We cannot stop global change.”[^GZ03] [^gz2-2] A shirt might be designed in one country and sewn in another. This brought cheaper goods and new markets. It also put pressure on workers whose jobs could be done elsewhere for less.',
        ],
        visual: { kind: 'quote', citationId: 'GZ03' },
        checkId: 'gz2-q4',
      },
      {
        id: 'contract',
        kicker: '1994',
        headline: 'A new Congress',
        body: [
          'In the 1994 elections Republicans won control of both houses of Congress for the first time in forty years. Their leader in the House was Newt Gingrich.',
          'They had campaigned on a plan called the Contract with America, which promised to cut waste, lower taxes and shrink government.[^gz2-1] Clashes over the budget led to shutdowns of parts of the government, for which many voters blamed Congress. Clinton then moved toward the center.',
        ],
        checkId: 'gz2-q5',
      },
      {
        id: 'welfare',
        kicker: '1996',
        headline: 'Welfare changes',
        body: [
          'Welfare had long been a target of critics, who said it discouraged work. Clinton had promised to change it, and in 1996 he signed a law that Republicans had shaped.[^gz2-1]',
          'It ended the old guarantee of cash aid to poor families with children and gave states more control. It set time limits and required most adults to work to keep benefits.[^gz2-1] The number on welfare fell sharply, helped by a strong economy. Critics said that some of the poorest families were left with less help.',
        ],
        checkId: 'gz2-q6',
      },
    ],
    debate: {
      question: 'Was the trade pact good for Americans?',
      agreed: 'It opened markets but raised fears for jobs.[^gz2-2]',
      positions: [
        { label: 'Good', claim: 'Trade brings growth.', evidence: ['Barriers would fall.[^GZ02]', 'Clinton expected new jobs.[^gz2-2]'] },
        { label: 'Bad', claim: 'Some workers lose.', evidence: ['Secure jobs had been lost.[^gz2-2]', 'Change hit many workers.[^gz2-2]'] },
      ],
    },
    evidence: ['GZ02', 'GZ03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Clinton wins the presidency', date: 'November 1992' },
            { label: 'The trade pact is signed', date: '1993' },
            { label: 'Republicans take Congress', date: '1994' },
            { label: 'The welfare law passes', date: '1996' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Clinton back open trade?',
          starters: ['He', 'Trade', 'So'],
          checklist: ['Mentions global change', 'Mentions jobs or growth'],
          model: 'He saw the economy going global. Trade could open markets. So he backed the pact.',
        },
        {
          kind: 'explain',
          prompt: 'How did 1994 change his course?',
          starters: ['Republicans', 'Clinton', 'So'],
          checklist: ['Mentions Congress', 'Mentions welfare'],
          model: 'Republicans won Congress. Clinton had to bargain. So he signed a welfare law.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ03',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gz2-s1',
              question: 'The speaker is defending',
              options: ['a trade agreement', 'a ban on imports', 'a new military draft', 'a silver coinage law'],
              correctIndex: 0,
              rationale: 'Trade.',
            },
            {
              id: 'gz2-s2',
              question: 'The speaker’s party was',
              options: ['Whig', 'Federalist', 'Populist', 'Democratic'],
              correctIndex: 3,
              rationale: 'Democrat.',
            },
            {
              id: 'gz2-s3',
              question: 'A common worry about such trade was',
              options: ['too few cars', 'lost jobs', 'a lack of farms', 'the end of television'],
              correctIndex: 1,
              rationale: 'Jobs.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ02',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim.', model: 'The pact would cut trade barriers.' },
            { label: 'b', prompt: 'Briefly explain ONE concern about it.', model: 'Workers might lose jobs.' },
            { label: 'c', prompt: 'Briefly explain ONE other Clinton policy.', model: 'Welfare reform or the health plan.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Clinton continued the conservative policies of the 1980s.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far.' },
            { label: 'Context', hint: 'Reagan.' },
            { label: 'Continuity', hint: 'Trade and welfare.' },
            { label: 'Change', hint: 'Health and taxes.' },
            { label: 'Complexity', hint: 'Weigh Congress.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Clinton tried to steer between old liberals and new conservatives.[^gz2-1]', 'His record mixed ideas from both.[^gz2-1]'],
    keyEvents: [
      { date: '1992', title: 'Election', detail: 'Clinton wins.' },
      { date: '1993', title: 'Trade', detail: 'Pact signed.' },
      { date: '1994', title: 'Congress', detail: 'Republicans win.' },
      { date: '1996', title: 'Welfare', detail: 'New limits.' },
    ],
  },
  washington: {
    keyActors: ['Bill Clinton'],
    strategicObjective: 'Grow the economy in a global age.',
    underlyingAssumptions: ['Open trade brings gains.[^gz2-2]'],
    internalDebates: ['How far to bargain.[^gz2-1]'],
    homeFrontConstraints: ['A hostile Congress.[^gz2-1]'],
  },
  hanoi: {
    keyActors: ['Newt Gingrich'],
    strategicObjective: 'Shrink government.',
    underlyingAssumptions: ['Spending must be cut.[^gz2-1]'],
    internalDebates: ['How hard to push.[^gz2-1]'],
    homeFrontConstraints: ['The president’s veto.[^gz2-1]'],
  },
  causalChain: {
    decision: { actor: 'Voters', action: 'They elected a new Congress.', date: '1994' },
    assumption: { premise: 'Nothing would change.', blindSpot: 'Policy would shift.' },
    result: { immediate: 'A plan was offered.', counterAction: 'The president bargained.' },
    unintendedConsequence: 'Welfare was changed.',
    nextDecision: 'How did the economy fare?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What brought the late boom?', framing: 'Computers, the internet and trade.' },
  citations: ['GZ02', 'GZ03', 'gz2-1', 'gz2-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
