import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-democracy',
  number: 1,
  timeframe: '1815–1828',
  leadImageId: 'county-election',
  title: 'A wider democracy',
  subtitle: 'More white men vote, parties organize and Jackson wins in 1828',
  summary: 'Many states dropped property rules, so far more white men could vote. New parties organized to win them. Black men often lost the vote at the same time. In 1828 Andrew Jackson won after a bitter campaign.',
  layout: 'layered',
  sideLabels: ['Old deference', 'New majority'],
  story: {
    objectives: {
      ah1: ['Explain how voting changed', 'Explain who was left out', 'Explain how Jackson won in 1828'],
      apush: [
        'Explain how and why political participation grew (Topic 4.7)',
        'Explain how parties developed (Topic 4.7)',
        'Explain who was excluded from democracy (Topic 4.8)',
      ],
    },
    beats: [
      {
        id: 'deference',
        kicker: 'Before the 1820s',
        headline: 'Looking up to leaders',
        body: [
          'In the early republic many voters practiced deference, the habit of trusting men of good family, wealth or distinguished service to lead. Many states also let only property owners vote, on the theory that people with land had a stake in society and could not easily be bought.[^ja1-1]',
          'The presidents reflected this pattern. Except for John Adams, the early presidents all came from the Virginia elite of planters and slaveholders.[^ja1-1] Voters judged candidates largely by character and reputation, and open campaigning for office was often considered improper. By the 1820s that older style of politics was coming under attack from many directions.',
        ],
        checkId: 'ja1-q1',
      },
      {
        id: 'reform',
        kicker: '1820s',
        headline: 'Votes for white men',
        body: [
          'Pressure to widen the vote grew as the country expanded. New western states often let white men vote without owning land, partly to attract settlers. Older states then followed, as more people argued that property was no measure of virtue or judgment. New York dropped its requirement in 1821 and 1822.[^ja1-1]',
          'Rhode Island held on to its land rule even as manufacturing filled its towns with men who owned no farms. Reformers there said the people could govern. They wrote that the majority were “sufficiently intelligent and honest to govern.”[^JA01] Their claim summed up the new idea that ordinary white men did not need their betters to decide for them.[^ja1-4]',
        ],
        visual: { kind: 'quote', citationId: 'JA01' },
        checkId: 'ja1-q2',
      },
      {
        id: 'excluded',
        kicker: 'Who was left out',
        headline: 'A narrower door',
        body: [
          'The wider vote had a color line. When New York removed its property rule for white men, it kept one for Black men, who had to own property worth 250 dollars.[^ja1-1] Very few could meet it, so the reform that opened the door to poor white men nearly closed it to Black residents.',
          'Other northern states went further and barred Black voters altogether, often at the same time they were ending slavery and dropping property rules.[^ja1-3] Women could not vote, and Native people had no voice in the governments that claimed their land. Democracy in this period meant, above all, democracy for white men.[^ja1-3]',
        ],
        checkId: 'ja1-q3',
      },
      {
        id: 'parties',
        kicker: 'A new kind of politics',
        headline: 'Building a party',
        body: [
          'Many new voters needed to be organized, and Martin Van Buren showed how. In New York he built a disciplined party that asked members to support its choices and rewarded them with public jobs when it won. Loyalty to the organization mattered more than family name.[^ja1-1]',
          'After 1824 Jackson’s friends did this on a national scale. They called themselves Democrats, linked local committees, supported partisan newspapers and held rallies and parades. Local groups called Hickory Clubs, after Jackson’s nickname, worked to bring out voters.[^ja1-2] Earlier leaders had distrusted parties as selfish factions. The new organizers argued that parties let the majority act.',
        ],
        checkId: 'ja1-q4',
      },
      {
        id: 'adams',
        kicker: '1825–1828',
        headline: 'Adams in trouble',
        body: [
          'John Quincy Adams was able and experienced, but he took office under a cloud, since the House had chosen him although Jackson won more votes. He proposed an ambitious program of roads, canals and a national university to build up the country. Critics called it help for a privileged few.[^ja1-1]',
          'Congress blocked much of his agenda, and he made little effort to court popular opinion. Meanwhile Jackson’s side kept saying that the 1824 election had been a corrupt bargain in which insiders overrode the people.[^ja1-2] The high tariff of 1828, which southerners named the Tariff of Abominations, added to the discontent.[^ja1-1]',
        ],
        checkId: 'ja1-q5',
      },
      {
        id: 'win',
        imageId: 'jackson-portrait',
        kicker: '1828',
        headline: 'Jackson wins',
        body: [
          'The campaign of 1828 was one of the dirtiest in American history. Jackson’s side painted Adams as an elitist living off the public. Adams’s supporters attacked Jackson’s temper and the circumstances of his marriage. His wife, Rachel, died before the inauguration, and Jackson blamed the attacks.[^ja1-3]',
          'One slogan contrasted “Adams who can write/Jackson who can fight.”[^JA02] It set a learned diplomat against a self-made military hero, though Jackson was in fact a wealthy slaveholder. Jackson won 56 percent of the popular vote and 68 percent of the electoral vote.[^ja1-2] His victory marked the end of the old politics of deference.',
        ],
        visual: { kind: 'quote', citationId: 'JA02' },
        checkId: 'ja1-q6',
      },
    ],
    debate: {
      question: 'Did the United States become a democracy in this period?',
      agreed: 'Many states dropped property rules.[^ja1-1]',
      positions: [
        {
          label: 'New majority',
          claim: 'Ordinary white men gained real power.',
          evidence: ['Property rules fell.[^ja1-1]', 'Parties courted voters.[^ja1-2]'],
        },
        {
          label: 'Old limits',
          claim: 'Large groups were still shut out.',
          evidence: ['Black men often lost the vote.[^ja1-3]', 'Women could not vote.[^ja1-3]'],
        },
      ],
    },
    evidence: ['JA01', 'JA02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'New York drops its property rule', date: '1822' },
            { label: 'The House chooses Adams', date: '1825' },
            { label: 'Adams proposes a high tariff', date: '1828' },
            { label: 'Jackson wins the presidency', date: '1828' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did more white men gain the vote?',
          starters: ['New states', 'Old states', 'Reformers'],
          checklist: ['Mentions property rules', 'Mentions new states or reformers'],
          model: 'New states set no property rules. Old states felt pressure to follow. Reformers argued that ordinary people could govern.',
        },
        {
          kind: 'explain',
          prompt: 'How did parties change campaigns?',
          starters: ['Parties', 'They used', 'As a result'],
          checklist: ['Mentions organization', 'Mentions voters'],
          model: 'Parties built networks of loyal members. They used papers and rallies. As a result, many more people took part.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA01',
          intro: 'Read this protest, then answer the questions.',
          questions: [
            {
              id: 'ja1-s1',
              question: 'The writers are asking for',
              options: ['a stronger king', 'lower tariffs', 'wider voting rights', 'a new national bank'],
              correctIndex: 2,
              rationale: 'They defend the majority’s right to govern.',
            },
            {
              id: 'ja1-s2',
              question: 'Which earlier idea does their argument build on?',
              options: [
                'That only people born to wealthy families should ever rule',
                'That judges alone may make new laws',
                'That states may ignore the Constitution',
                'That government rests on the consent of the people',
              ],
              correctIndex: 3,
              rationale: 'Republican ideas held that power comes from the people.',
            },
            {
              id: 'ja1-s3',
              question: 'A limit of the argument was that it',
              options: ['demanded votes for all women', 'called for an end to slavery', 'mainly concerned white men', 'asked to abolish the states'],
              correctIndex: 2,
              rationale: 'The reform push left others out.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA02',
          intro: 'Answer (a), (b), and (c) using the slogan and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the contrast the slogan draws.',
              model: 'It contrasts Adams as a writer with Jackson as a fighter.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason the contrast appealed to voters.',
              model: 'Many new voters admired military glory and distrusted an elite.',
            },
            { label: 'c', prompt: 'Briefly explain ONE other way parties sought votes.', model: 'They held rallies and ran partisan newspapers.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which American democracy expanded from 1815 to 1828.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far it grew and for whom.' },
            { label: 'Context', hint: 'Rule by an elite in the early republic.' },
            { label: 'Change', hint: 'Property rules fall, parties form.' },
            { label: 'Continuity', hint: 'Race and gender limits.' },
            { label: 'Complexity', hint: 'Show that gains and losses happened together.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Politics opened to many more white men and closed to many Black men.[^ja1-1] [^ja1-3]',
      'Parties learned to reach the new voters, and Jackson rode that change in 1828.[^ja1-2]',
    ],
    keyEvents: [
      { date: '1821', title: 'New York reform', detail: 'Property rules fall for white men.' },
      { date: '1825', title: 'Adams chosen', detail: 'The House decides.' },
      { date: '1828', title: 'Tariff', detail: 'A high tariff passes.' },
      { date: '1828', title: 'Election', detail: 'Jackson wins.' },
    ],
  },
  washington: {
    keyActors: ['Andrew Jackson', 'Martin Van Buren'],
    strategicObjective: 'Win power by appealing to the majority.',
    underlyingAssumptions: ['Ordinary white men should rule.[^ja1-2]'],
    internalDebates: ['How hard to attack rivals.[^ja1-3]'],
    homeFrontConstraints: ['Voting rules differed by state.[^ja1-1]'],
  },
  hanoi: {
    keyActors: ['John Quincy Adams', 'Henry Clay'],
    strategicObjective: 'Use government to build the nation.',
    underlyingAssumptions: ['A strong program helps everyone.[^ja1-1]'],
    internalDebates: ['How to answer attacks on 1824.[^ja1-2]'],
    homeFrontConstraints: ['Their plans looked elitist.[^ja1-1]'],
  },
  causalChain: {
    decision: { actor: 'Jackson’s supporters', action: 'They built a national party.', date: '1828' },
    assumption: { premise: 'Voters would reward a party that spoke for them.', blindSpot: 'Black voters and women would be left out.' },
    result: { immediate: 'Jackson won a large victory.', counterAction: 'Adams’s side organized later as a rival party.' },
    unintendedConsequence: 'A two party contest returned.',
    nextDecision: 'Who would the new government serve?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What would a president of the people do in office?', framing: 'Jackson arrived promising to clean out the old government.' },
  citations: ['JA01', 'JA02', 'JA16', 'ja1-1', 'ja1-2', 'ja1-3', 'ja1-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
