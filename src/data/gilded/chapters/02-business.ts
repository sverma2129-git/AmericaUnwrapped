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
          'On January 2, 1882, the Standard Oil Trust was formed. Nine trustees ran all its companies as one.[^ga2-2]',
          'Firms also formed pools and made price deals to avoid competition.[^ga2-1]',
        ],
        checkId: 'ga2-q1',
      },
      {
        id: 'fittest',
        kicker: '1870s–1890s',
        headline: 'Survival of the fittest',
        body: [
          'Social Darwinism applied the idea of survival of the fittest to society. It said the rich had won a natural contest.[^ga2-4]',
          'Carnegie, Edison and Rockefeller were among the followers of its leading thinker, Herbert Spencer.[^ga2-4]',
        ],
        checkId: 'ga2-q2',
      },
      {
        id: 'gospel',
        imageId: 'carnegie-portrait',
        kicker: '1889',
        headline: 'The Gospel of Wealth',
        body: [
          'Andrew Carnegie made his fortune in iron and steel. He later gave much of it away, often to build libraries.[^ga2-5]',
          'In 1889 he wrote: “The problem of our age is the administration of wealth”.[^GA02] He meant the rich must use their money well.',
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
          'In 1890 Congress passed the Sherman Antitrust Act.[^ga2-2] It banned business deals “in restraint of trade or commerce among the several States”.[^GA03]',
          'But the law never defined its key words.[^ga2-2]',
        ],
        visual: { kind: 'quote', citationId: 'GA03' },
        checkId: 'ga2-q4',
      },
      {
        id: 'knight',
        kicker: '1895–1901',
        headline: 'Bigger than ever',
        body: [
          'In 1895 the Court ruled that a company with about 98 percent of sugar refining had not broken the law.[^ga2-3]',
          'A wave of mergers followed. In 1901 J. P. Morgan formed U.S. Steel, the first billion-dollar company.[^ga2-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga2-q5',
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
  citations: ['GA02', 'GA03', 'ga2-1', 'ga2-2', 'ga2-3', 'ga2-4', 'ga2-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
