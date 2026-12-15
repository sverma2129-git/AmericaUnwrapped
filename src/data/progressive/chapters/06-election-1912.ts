import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-1912',
  number: 6,
  timeframe: '1909–1912',
  leadImageId: 'bull-moose',
  title: 'Taft and the election of 1912',
  subtitle: 'A party splits, and four candidates offer different futures',
  summary: 'William Howard Taft followed Roosevelt in 1909. He broke up more trusts, but he angered progressives on tariffs and conservation. Roosevelt broke with him and formed the Bull Moose Party. In 1912 four candidates ran, and Woodrow Wilson won with 41.9 percent of the vote.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['New Nationalism', 'New Freedom'],
  story: {
    objectives: {
      ah1: [
        'Explain why Taft and Roosevelt split',
        'Compare the New Nationalism and the New Freedom',
        'Explain the results of the 1912 election',
      ],
      apush: [
        'Explain the causes of the Republican split (Topic 7.4)',
        'Compare two Progressive programs (Topic 7.4)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'taft',
        imageId: 'taft-portrait',
        kicker: '1908–1912',
        headline: 'Roosevelt’s chosen successor',
        body: [
          'In 1908, Theodore Roosevelt backed his friend William Howard Taft to follow him as president. Taft promised to carry on Roosevelt’s progressive reforms.[^pe6-7]',
          'In some ways he did. His government brought 99 antitrust cases, which were lawsuits to break up trusts. That was more than Roosevelt had brought.[^pe6-2]',
          'But Taft let progressives down on the tariff, a tax on goods from other countries. High tariffs protected big American companies from foreign competition, and progressives blamed them for helping trusts grow. Taft signed a tariff that cut rates only a little.[^pe6-6]',
        ],
        checkId: 'pe6-q1',
      },
      {
        id: 'pinchot',
        kicker: '1909–1910',
        headline: 'A fight over land',
        body: [
          'Gifford Pinchot ran the U.S. Forest Service. He was Roosevelt’s friend and had helped him protect public land.[^pe6-7]',
          'Taft’s interior secretary, Richard Ballinger, thought Roosevelt had been wrong to close so much public land to business. He reopened some of it, including rich coal lands in Alaska. Pinchot attacked Ballinger in public, and Taft fired Pinchot.[^pe6-6]',
          'Roosevelt felt betrayed. He was also angry that Taft had sued U.S. Steel, a company Roosevelt had treated as a good trust. The two old friends became bitter rivals.[^pe6-7]',
        ],
        checkId: 'pe6-q2',
      },
      {
        id: 'newnat',
        kicker: '1910',
        headline: 'The New Nationalism',
        body: [
          'Roosevelt began speaking out against Taft. In 1910 he gave a speech in Kansas. He said: “The object of government is the welfare of the people.”[^PE12]',
          'He called his plan the New Nationalism. Giant companies were here to stay, he argued. So the national government should watch over them and make them serve the public, not break them up.[^pe6-7]',
          'He also wanted direct primaries, so voters could choose candidates, and taxes that took a bigger share of large incomes and inheritances.[^pe6-7]',
        ],
        visual: { kind: 'quote', citationId: 'PE12' },
        checkId: 'pe6-q6',
      },
      {
        id: 'bullmoose',
        imageId: 'bull-moose',
        kicker: '1912',
        headline: 'The Bull Moose Party',
        body: [
          'In 1912 Roosevelt tried to take the Republican nomination from Taft. He won most of the primaries, where voters showed which candidate they wanted.[^pe6-7]',
          'But Taft’s supporters ran the party’s national committee. It decided which delegates could vote at the convention, and it seated mostly Taft delegates. Taft won the nomination.[^pe6-7]',
          'Roosevelt led his followers out and formed the Progressive Party. He said he felt as strong as a bull moose, so people called it the Bull Moose Party. Reformers rallied to him, and Jane Addams of Hull House spoke for his nomination.[^pe6-3][^pe6-4]',
        ],
        checkId: 'pe6-q3',
      },
      {
        id: 'newfreedom',
        checkId: 'pe6-q7',
        kicker: '1912',
        headline: 'Wilson’s New Freedom',
        body: [
          'The Democrats chose Woodrow Wilson, the progressive governor of New Jersey.[^pe6-7] Wilson agreed that big business had too much power, but he had a different fix.',
          'He called his plan the New Freedom. Wilson said “private monopoly is indefensible and intolerable”.[^PE13] He wanted to break up monopolies so companies would have to compete again. That, he believed, would help shoppers and small businesses.[^pe6-8]',
          'His adviser Louis Brandeis warned that giant companies would end up controlling any government that tried to regulate them. So breaking them up was safer.[^pe6-8]',
        ],
      },
      {
        id: 'vote',
        imageId: 'debs-1912',
        kicker: 'November 1912',
        headline: 'Four candidates',
        body: [
          'With the Republicans split, Wilson won. He got 41.9 percent of the vote and 435 electoral votes.[^pe6-5]',
          'Roosevelt won 27.4 percent and Taft 23 percent. Together they had more votes than Wilson, but they divided the Republican voters between them. The Socialist Eugene Debs won 6 percent.[^pe6-5]',
          'Wilson, Roosevelt and Debs together won about three of every four votes, and each promised big changes. Wilson now had his chance to put the New Freedom into practice.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe6-q4',
      },
    ],
    debate: {
      question: 'Which plan was better: New Nationalism or New Freedom?',
      agreed: 'Both plans aimed to limit the power of big business.[^pe6-4]',
      positions: [
        {
          label: 'New Nationalism',
          claim: 'Big companies were here to stay, so a strong government should regulate them.',
          evidence: ['Roosevelt put the people’s welfare first.[^PE12]', 'He wanted federal power over the economy.[^pe6-4]'],
        },
        {
          label: 'New Freedom',
          claim: 'Monopoly should be broken up so small businesses could compete.',
          evidence: ['Wilson called private monopoly intolerable.[^PE13]', 'He wanted to help small business compete.[^pe6-4]'],
        },
      ],
    },
    evidence: ['PE12', 'PE13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Taft becomes president', date: '1909' },
            { label: 'Taft fires Gifford Pinchot', date: '1910' },
            { label: 'Roosevelt gives the New Nationalism speech', date: '1910' },
            { label: 'Roosevelt forms the Progressive Party', date: '1912' },
            { label: 'Wilson wins the election', date: '1912' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Taft and Roosevelt split?',
          starters: ['Taft signed', 'He also', 'So Roosevelt'],
          checklist: ['Mentions the tariff', 'Mentions the Pinchot fight'],
          model: 'Taft signed a tariff that cut rates only a little. He also fired Gifford Pinchot. So Roosevelt decided Taft had abandoned reform.',
        },
        {
          kind: 'explain',
          prompt: 'How did the New Nationalism differ from the New Freedom?',
          starters: ['Roosevelt wanted', 'Wilson wanted', 'Both'],
          checklist: ['Describes regulation', 'Describes breaking up monopoly'],
          model: 'Roosevelt wanted a strong government to regulate big companies. Wilson wanted to break up monopoly and help small business. Both wanted to limit the power of big business.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE13',
          intro: 'Read Wilson’s words, then answer the questions.',
          questions: [
            {
              id: 'pe6-s1',
              question: 'What does Wilson say about private monopoly?',
              options: ['It is efficient', 'It cannot be defended', 'It should be regulated', 'It helps workers'],
              correctIndex: 1,
              rationale: 'He calls it indefensible.',
            },
            {
              id: 'pe6-s2',
              question: 'What was his program called?',
              options: ['The New Freedom', 'The Square Deal', 'The New Deal', 'The New Nationalism'],
              correctIndex: 0,
              rationale: 'He ran on it in 1912.',
            },
            {
              id: 'pe6-s3',
              question: 'How did Roosevelt’s program differ?',
              options: [
                'He wanted no government role',
                'He wanted to end all tariffs',
                'He wanted to regulate big companies',
                'He wanted to ban unions',
              ],
              correctIndex: 2,
              rationale: 'That was the New Nationalism.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE12',
          intro: 'Answer (a), (b), and (c) using Roosevelt’s words.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe Roosevelt’s view of government.',
              model: 'Government should work for the welfare of ordinary people.',
            },
            { label: 'b', prompt: 'Briefly explain ONE reason he broke with Taft.', model: 'Taft fired Pinchot and signed a weak tariff.' },
            { label: 'c', prompt: 'Briefly explain ONE result of the split.', model: 'With Republicans divided, Wilson won in 1912.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the relative importance of the causes of Woodrow Wilson’s victory in 1912.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the main cause.' },
            { label: 'Context', hint: 'Taft’s quarrels with progressives.' },
            { label: 'Evidence one', hint: 'Roosevelt’s third party.' },
            { label: 'Evidence two', hint: 'Wilson’s New Freedom.' },
            { label: 'Complexity', hint: 'Weigh the split against Wilson’s appeal.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The New Nationalism',
    dateline: '1910',
    location: 'Osawatomie, Kansas',
    quote: CITATION_REGISTRY.PE12.exactQuotation!,
    quoteCitationId: 'PE12',
    quoteSpeaker: 'Theodore Roosevelt',
    quoteContext: 'Roosevelt’s speech calling for a stronger national government',
  },
  whatHappened: {
    narrative: [
      'Taft angered progressives, and Roosevelt formed a new party.[^pe6-1][^pe6-3]',
      'With Republicans split, Wilson won in 1912.[^pe6-5]',
    ],
    keyEvents: [
      { date: '1910', title: 'Pinchot fired', detail: 'Taft and Roosevelt split.' },
      { date: '1910', title: 'New Nationalism', detail: 'Roosevelt lays out his plan.' },
      { date: '1912', title: 'Bull Moose Party', detail: 'Roosevelt runs on a third party.' },
      { date: '1912', title: 'Wilson elected', detail: 'He wins 435 electoral votes.' },
    ],
  },
  washington: {
    keyActors: ['Theodore Roosevelt', 'Progressive Party', 'Jane Addams'],
    strategicObjective: 'Win back power for reform.',
    underlyingAssumptions: ['A strong national government should act.[^PE12]'],
    internalDebates: ['Whether to leave the Republicans.[^pe6-3]'],
    homeFrontConstraints: ['Taft controlled the party.[^pe6-3]'],
  },
  hanoi: {
    keyActors: ['William Taft', 'Republican leaders', 'Woodrow Wilson'],
    strategicObjective: 'Hold the party or win the White House.',
    underlyingAssumptions: ['Their own plan was the right one.[^PE13]'],
    internalDebates: ['How to answer Roosevelt.[^pe6-1]'],
    homeFrontConstraints: ['The vote would be split four ways.[^pe6-5]'],
  },
  causalChain: {
    decision: { actor: 'Theodore Roosevelt', action: 'He left the Republicans and formed a new party.', date: '1912' },
    assumption: { premise: 'Voters would follow him over Taft.', blindSpot: 'The Republican vote would split.' },
    result: { immediate: 'He beat Taft but lost to Wilson.', counterAction: 'Democrats took the White House.' },
    unintendedConsequence: 'Wilson began his own reforms.',
    nextDecision: 'What did Wilson do as president?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What did Wilson do?',
    framing: 'Wilson cut tariffs, created the Federal Reserve and moved toward Roosevelt’s ideas. Chapter 7 follows him.',
  },
  citations: ['PE12', 'PE13', 'pe6-1', 'pe6-2', 'pe6-3', 'pe6-4', 'pe6-5', 'pe6-6', 'pe6-7', 'pe6-8'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
