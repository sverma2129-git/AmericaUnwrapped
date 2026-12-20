import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-business',
  number: 2,
  timeframe: '1870–1901',
  leadImageId: 'carnegie-portrait',
  title: 'Big business and its defenders',
  subtitle: 'Carnegie, Rockefeller, trusts and the Sherman Act',
  summary: 'Owners joined companies together to avoid competition. Rockefeller’s Standard Oil formed a trust in 1882. Some people defended great wealth with ideas such as social Darwinism. Carnegie said the rich should give their money away. In 1890 Congress passed a law against trusts, but it was weak at first.',
  layout: 'layered',
  sideLabels: ['The case for big business', 'The case against'],
  story: {
    objectives: {
      ah1: [
        'Explain how trusts and mergers created giant firms',
        'Compare social Darwinism and the Gospel of Wealth',
        'Explain what the Sherman Act tried to do',
      ],
      apush: [
        'Explain how businesses grew through new methods of organization (Topic 6.6)',
        'Explain how ideas were used to defend great wealth (Topic 6.6)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'trust',
        imageId: 'rockefeller-portrait',
        kicker: '1882',
        headline: 'The trust',
        body: [
          'By the 1870s factories could make far more than customers would buy, so companies slashed prices to win sales. Owners called these price wars cutthroat competition. They tried pools, deals to split up markets and keep prices up, but the deals often broke down.[^ga2-1][^ga2-6]',
          'John D. Rockefeller’s Standard Oil went further. Railroads gave it rebates, money back on its shipping costs, so it could undersell rivals. By 1880 it refined 90 to 95 percent of the nation’s oil.[^ga2-8] In 1882 Rockefeller formed the Standard Oil Trust: the owners of dozens of oil companies handed their shares to nine trustees, who ran them all as one.[^ga2-2][^ga2-7] It was now a monopoly, a single company that controls a whole market, and other industries copied the trust.[^ga2-7]',
          'Rockefeller grew in two directions. He bought up rival refineries, a strategy called horizontal integration. He also bought the businesses that served his refineries, from barrel makers to pipelines and tank cars, a strategy called vertical integration. When an Ohio court ordered the trust broken up, he turned to a holding company, one corporation that owned most of the stock of the others.[^ga2-9]',
        ],
        checkId: 'ga2-q1',
      },
      {
        id: 'barons',
        kicker: '1870s–1900',
        headline: 'Robber barons or captains of industry',
        body: [
          'Americans called the new tycoons captains of industry or robber barons, depending on how they saw them.[^ga2-12] Robber baron was the insult. It meant a rich man who cheated workers and bent the law. Midwest farmers used it for the railroad owners who charged them high rates. Jay Gould, who controlled more than 10,000 miles of track, was one of the first to get the label.[^ga2-9]',
          'Admirers pointed to what the same men built. Cornelius Vanderbilt joined small railroads into the New York Central and linked New York City to Chicago. Rockefeller crushed his rivals, but he also cut the price of kerosene by as much as 80 percent.[^ga2-9]',
          'Horatio Alger wrote popular novels about poor boys who got rich through luck and pluck. Carnegie, who started work at 13 changing spools of thread in a Pittsburgh factory, seemed to prove the story. But historians say lives like his were rare, and the rags-to-riches story was more myth than fact.[^ga2-9]',
        ],
        checkId: 'ga2-q8',
      },
      {
        id: 'fittest',
        kicker: '1870s–1890s',
        headline: 'Survival of the fittest',
        body: [
          'Many of the rich defended their fortunes with social Darwinism, which applied Charles Darwin’s idea of survival of the fittest to people and businesses.[^ga2-4] The British writer Herbert Spencer argued that the fittest proved themselves by getting rich, and that helping the poor only kept the weak alive. His books sold nearly 400,000 copies in the United States.[^ga2-6][^ga2-4]',
          'The idea gave business leaders a reason to tell the government to stay out of the economy, a policy called laissez-faire.[^ga2-6][^ga2-10] Laissez-faire drew on the Scottish economist Adam Smith. In The Wealth of Nations, published in 1776, Smith explained how people pursuing their own interest in a free market could make a whole economy richer.[^ga2-11] The same leaders still welcomed government help when it came as land grants or a tariff.[^ga2-6]',
        ],
        checkId: 'ga2-q2',
      },
      {
        id: 'gospel',
        imageId: 'carnegie-portrait',
        kicker: '1889',
        headline: 'The Gospel of Wealth',
        body: [
          'Andrew Carnegie, an immigrant from Scotland, built his fortune selling steel to the railroads.[^ga2-5] He believed great wealth came with a duty. In 1889 he wrote that “The problem of our age is the administration of wealth”.[^GA02] By administration he meant management, so his question was what the rich should do with fortunes that big.',
          'His answer was that a rich man should act as a trustee for the poor and spend his money to help the whole community. Carnegie gave away most of his fortune, most famously to build public libraries.[^ga2-5] Critics noted that Carnegie, not the steelworkers who earned his money, decided how it was spent.[^ga2-6]',
        ],
        visual: { kind: 'quote', citationId: 'GA02' },
        checkId: 'ga2-q3',
      },
      {
        id: 'sherman',
        imageId: 'bosses-senate',
        kicker: '1890',
        headline: 'A law against trusts',
        body: [
          'By the late 1880s many Americans wanted the trusts stopped. In 1890 Congress passed the Sherman Antitrust Act almost without opposition.[^ga2-7] It outlawed any combination “in restraint of trade or commerce among the several States”.[^GA03] Restraint of trade meant any deal that limited competition.[^ga2-7]',
          'The law had a weakness. Congress never defined its key words, such as trust and monopoly, so judges would decide what it meant.[^ga2-7]',
        ],
        visual: { kind: 'quote', citationId: 'GA03' },
      },
      {
        id: 'knight',
        kicker: '1895–1901',
        headline: 'Bigger than ever',
        body: [
          'The first big test came in 1895, in United States v. E. C. Knight. The American Sugar Refining Company controlled about 98 percent of the country’s sugar refining. The Supreme Court ruled that it had not broken the law, because refining sugar was manufacturing, and the Sherman Act covered only trade between states.[^ga2-3][^ga2-7]',
          'The ruling seemed to end federal action against trusts for years, and a wave of mergers followed.[^ga2-7][^ga2-6] In 1901 the banker J. P. Morgan combined eight steel companies into U.S. Steel, the first company worth a billion dollars.[^ga2-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga2-q4',
      },
    ],
    debate: {
      question: 'Were the great industrialists builders or robber barons?',
      agreed: 'They built huge firms and huge fortunes.[^ga2-1]',
      positions: [
        {
          label: 'Builders',
          claim: 'They organized industry on a vast scale, and some gave fortunes back.',
          evidence: ['Carnegie funded libraries.[^ga2-5]', 'Big firms produced on a national scale.[^ga2-1]'],
        },
        {
          label: 'Robber barons',
          claim: 'They crushed competition and used ideas to excuse inequality.',
          evidence: ['Trusts were built to avoid competition.[^ga2-2]', 'Social Darwinism treated the poor as unfit.[^ga2-4]'],
        },
      ],
    },
    evidence: ['GA02', 'GA03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Standard Oil Trust is formed', date: '1882' },
            { label: 'Carnegie writes the Gospel of Wealth', date: '1889' },
            { label: 'Congress passes the Sherman Act', date: '1890' },
            { label: 'The Court rules in the E. C. Knight case', date: '1895' },
            { label: 'Morgan forms U.S. Steel', date: '1901' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did businesses form trusts?',
          starters: ['Competition', 'A trust', 'This let'],
          checklist: ['Mentions avoiding competition', 'Mentions control by a few'],
          model: 'Competition cut prices and profits. A trust put many companies under one board. This let a few people control a whole industry.',
        },
        {
          kind: 'explain',
          prompt: 'How did Carnegie’s view differ from social Darwinism?',
          starters: ['Social Darwinism said', 'Carnegie agreed that', 'But he argued'],
          checklist: ['Describes social Darwinism', 'Mentions giving wealth away'],
          model: 'Social Darwinism said the rich had won a natural contest. Carnegie agreed that wealth was natural. But he argued the rich must use it for the public good.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA03',
          intro: 'Read this part of the Sherman Act, then answer the questions.',
          questions: [
            {
              id: 'ga2-s1',
              question: 'What does the law make illegal?',
              options: ['All private businesses', 'Combinations that restrain trade', 'Labor unions only', 'Foreign imports'],
              correctIndex: 1,
              rationale: 'It targets restraint of trade.',
            },
            {
              id: 'ga2-s2',
              question: 'Which business form was it aimed at?',
              options: ['Trusts like Standard Oil', 'Family farms', 'Small shops', 'Railroad workers'],
              correctIndex: 0,
              rationale: 'Trusts were the main concern.',
            },
            {
              id: 'ga2-s3',
              question: 'Why did the law do little at first?',
              options: ['Congress repealed it', 'No one owned trusts', 'Courts read it narrowly', 'It applied only to Canada'],
              correctIndex: 2,
              rationale: 'The E. C. Knight ruling weakened it.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA02',
          intro: 'Answer (a), (b), and (c) using Carnegie’s statement.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Carnegie’s main claim.', model: 'The rich must use their wealth to keep rich and poor together.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way Carnegie acted on his view.',
              model: 'He gave away much of his fortune, often to build libraries.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE criticism of great fortunes in this era.',
              model: 'Critics said trusts crushed competition and kept workers poor.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the federal government limited big business from 1870 to 1901.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it limited business.' },
            { label: 'Context', hint: 'The rise of trusts.' },
            { label: 'Evidence one', hint: 'The Sherman Act of 1890.' },
            { label: 'Evidence two', hint: 'The E. C. Knight ruling and the merger wave.' },
            { label: 'Complexity', hint: 'Weigh law against results.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Trusts and mergers built giant firms.[^ga2-1][^ga2-2]',
      'Congress tried to limit trusts, but the law was weak at first.[^ga2-3]',
    ],
    keyEvents: [
      { date: '1882', title: 'Standard Oil Trust', detail: 'Nine trustees control the company.' },
      { date: '1889', title: 'Gospel of Wealth', detail: 'Carnegie defends giving.' },
      { date: '1890', title: 'Sherman Act', detail: 'Trusts are declared illegal.' },
      { date: '1901', title: 'U.S. Steel', detail: 'The first billion-dollar company.' },
    ],
  },
  washington: {
    keyActors: ['Industrialists', 'Bankers', 'Defenders of wealth'],
    strategicObjective: 'Control markets and protect profits.',
    underlyingAssumptions: ['Competition was wasteful and the strong deserved to win.[^ga2-4]'],
    internalDebates: ['How far to combine rival firms.[^ga2-1]'],
    homeFrontConstraints: ['Laws against trusts were weak.[^ga2-3]'],
  },
  hanoi: {
    keyActors: ['Congress', 'Small competitors', 'Reformers'],
    strategicObjective: 'Restore competition.',
    underlyingAssumptions: ['Breaking trusts would help ordinary people.[^ga2-2]'],
    internalDebates: ['How strong to make the law.[^ga2-2]'],
    homeFrontConstraints: ['Courts read the law narrowly.[^ga2-3]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed a law against trusts.', date: '1890' },
    assumption: { premise: 'Banning trusts would restore competition.', blindSpot: 'The law left key words undefined.' },
    result: { immediate: 'Courts read it narrowly.', counterAction: 'Firms merged instead of forming trusts.' },
    unintendedConsequence: 'Even larger companies by 1901.',
    nextDecision: 'How did workers respond to these giant firms?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did workers fight back?',
    framing: 'Workers struck and formed unions, and the fights turned violent. Chapter 3 follows them.',
  },
  citations: ['GA02', 'GA03', 'ga2-1', 'ga2-2', 'ga2-3', 'ga2-4', 'ga2-5', 'ga2-6', 'ga2-7', 'ga2-8', 'ga2-9', 'ga2-10', 'ga2-11', 'ga2-12'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
