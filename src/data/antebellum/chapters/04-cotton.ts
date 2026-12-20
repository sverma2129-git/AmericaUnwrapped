import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-cotton',
  number: 4,
  timeframe: '1793–1860',
  leadImageId: 'cotton-plantation',
  title: 'The cotton South',
  subtitle: 'A crop that ruled the region, a small planter elite and a defense of slavery',
  summary: 'Cotton became the South’s great crop. It enriched a small group of planters and drove the sale of enslaved people westward. Most white families held no one in bondage. Defenders called slavery good.',
  layout: 'layered',
  sideLabels: ['Planter wealth', 'Human cost'],
  story: {
    objectives: {
      ah1: ['Explain why cotton spread', 'Describe southern white society', 'Explain the proslavery argument'],
      apush: [
        'Explain how the South’s economy developed (Topic 4.13)',
        'Explain southern society (Topic 4.13)',
        'Explain how slavery was defended (Topic 4.13)',
      ],
    },
    beats: [
      {
        id: 'gin',
        kicker: '1793',
        headline: 'The cotton gin',
        body: [
          'Short staple cotton grew well across much of the South, but its sticky seeds had to be removed from the fiber, and doing this by hand was very slow. In 1793 Eli Whitney’s cotton gin made the job quick.[^ab4-1]',
          'The bottleneck was gone, so the limit became how much cotton could be grown and picked. Planters rushed to plant more, and they forced enslaved people to do the work. A labor saving machine increased the demand for enslaved labor.[^ab4-1]',
        ],
        checkId: 'ab4-q1',
      },
      {
        id: 'king',
        imageId: 'cotton-plantation',
        kicker: 'A leading crop',
        headline: 'Cotton rules',
        body: [
          'Cotton became the South’s leading crop. Demand from mills in Britain and New England kept growing, and planters moved onto new land in Alabama, Mississippi and beyond. By 1860 the South grew two thirds of the world’s cotton.[^ab4-1]',
          'Exports soared from 150,000 bales in 1815 to more than 4.5 million in 1859. The profits did not stay in the South alone. Northern mills used the fiber, and northern bankers, insurers and shippers earned money from the trade.[^ab4-2]',
        ],
        checkId: 'ab4-q2',
      },
      {
        id: 'trade',
        kicker: 'Forced movement',
        headline: 'The domestic slave trade',
        body: [
          'After Congress banned the import of enslaved Africans in 1808, planters in the newer cotton states bought people from the Upper South. Between 1790 and 1860 traders and owners moved about one million enslaved people to the Lower South.[^ab4-2]',
          'Many were marched or shipped hundreds of miles. Sales routinely separated husbands from wives and parents from children.[^ab4-2] The trade made enslaved people a huge part of southern wealth, so that owners had a strong financial reason to defend slavery and to spread it.',
        ],
        checkId: 'ab4-q3',
      },
      {
        id: 'society',
        kicker: 'White society',
        headline: 'Who held people',
        body: [
          'Southern white society was very unequal. In 1860 only about 3 percent of white people held more than fifty people, yet this planter elite held much of the wealth and political power.[^ab4-3]',
          'Yet “two-thirds of White households in the South did not enslave any people at all.”[^AB08] Many of these households were yeoman farmers who owned small plots and grew much of their own food. Others were poor and owned no land.[^ab4-3]',
        ],
        visual: { kind: 'quote', citationId: 'AB08' },
        checkId: 'ab4-q4',
      },
      {
        id: 'hope',
        kicker: 'Why they stayed loyal',
        headline: 'A ladder to climb',
        body: [
          'Why would white people who held no one support slavery? Some hoped to buy enslaved people one day, since that was the clearest path to wealth and standing in the region. Others rented enslaved workers or depended on planters for credit and markets.[^ab4-3]',
          'Slavery also gave every white person a rank above the enslaved. Many poor whites valued that sense of status and feared what freedom for millions might mean for them. Race helped hold together a society with wide gaps in wealth.[^ab4-3]',
        ],
        checkId: 'ab4-q5',
      },
      {
        id: 'defense',
        kicker: '1850s',
        headline: 'Slavery defended',
        body: [
          'Earlier southerners had often called slavery a necessary evil. As attacks on it grew, leading defenders argued that it was a positive good.[^ab4-3]',
          'George Fitzhugh went further and questioned the ideals of free society itself, writing that “liberty and equality have not conduced to enhance the comfort or the happiness of the people.”[^AB07] He said free workers had it worse than enslaved ones. That claim ignored what enslaved people said and did.',
        ],
        visual: { kind: 'quote', citationId: 'AB07' },
        checkId: 'ab4-q6',
      },
    ],
    debate: {
      question: 'Was the cotton South a modern or a backward economy?',
      agreed: 'It was rich in cotton and built on forced labor.[^ab4-1] [^ab4-3]',
      positions: [
        {
          label: 'Modern',
          claim: 'It sold to world markets and drew investment.',
          evidence: ['It grew most of the world’s cotton.[^ab4-1]', 'Northern finance took part.[^ab4-2]'],
        },
        {
          label: 'Limited',
          claim: 'Wealth was narrow and rested on slavery.',
          evidence: ['A few held great wealth.[^ab4-3]', 'Many white people were landless.[^ab4-3]'],
        },
      ],
    },
    evidence: ['AB07', 'AB08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Whitney builds a cotton gin', date: '1793' },
            { label: 'Cotton exports climb', date: '1815 to 1859' },
            { label: 'Fitzhugh defends slavery', date: '1854' },
            { label: 'The South grows most of the world’s cotton', date: '1860' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did cotton spread west?',
          starters: ['The gin', 'Demand', 'So'],
          checklist: ['Mentions demand', 'Mentions land'],
          model: 'The gin made cotton pay. Demand from mills was high. So planters moved to new land.',
        },
        {
          kind: 'explain',
          prompt: 'Why did many poor whites support slavery?',
          starters: ['They', 'Some', 'Also'],
          checklist: ['Mentions hope', 'Mentions status'],
          model: 'They hoped to rise. Some expected to own people. Also, slavery gave them a place above the enslaved.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB07',
          intro: 'Read this claim, then answer the questions.',
          questions: [
            {
              id: 'ab4-s1',
              question: 'The author’s purpose is to',
              options: [
                'call for immediate abolition',
                'praise northern factory life',
                'argue that women should have the right to vote',
                'defend slavery by attacking free society',
              ],
              correctIndex: 3,
              rationale: 'He says liberty did not bring comfort.',
            },
            {
              id: 'ab4-s2',
              question: 'Which group would reject the claim most sharply?',
              options: ['Abolitionists', 'Proslavery planters', 'Cotton brokers', 'Slave traders'],
              correctIndex: 0,
              rationale: 'Abolitionists held that freedom was good.',
            },
            {
              id: 'ab4-s3',
              question: 'A historian would treat the claim as',
              options: ['proof that slaves were content', 'a neutral economic survey', 'evidence of proslavery thought', 'a federal law'],
              correctIndex: 2,
              rationale: 'It shows an argument, not facts about the enslaved.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB08',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the claim says.', model: 'Most white households in the South held no one in slavery.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason non-slaveholders supported the system.',
              model: 'They hoped to hold people someday or valued racial rank.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way cotton linked North and South.',
              model: 'Northern mills and banks profited from southern cotton.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which cotton shaped southern society from 1793 to 1860.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how strong cotton’s influence was.' },
            { label: 'Context', hint: 'Earlier tobacco and rice economy.' },
            { label: 'Effects', hint: 'Slave trade, planter power, proslavery ideas.' },
            { label: 'Other factors', hint: 'Geography, politics, race.' },
            { label: 'Complexity', hint: 'Many whites held no one yet supported it.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Cotton made fortunes on the backs of the enslaved.[^ab4-1] [^ab4-2]',
      'A small elite led a region that increasingly defended slavery as good.[^ab4-3]',
    ],
    keyEvents: [
      { date: '1793', title: 'Cotton gin', detail: 'Cleaning speeds up.' },
      { date: '1815', title: 'Export boom', detail: 'Cotton shipments rise.' },
      { date: '1854', title: 'Fitzhugh', detail: 'A proslavery argument.' },
      { date: '1860', title: 'World leader', detail: 'Two thirds of the world’s cotton.' },
    ],
  },
  washington: {
    keyActors: ['Planters'],
    strategicObjective: 'Grow cotton and keep control.',
    underlyingAssumptions: ['Slavery is profitable.[^ab4-3]'],
    internalDebates: ['Whether to move west.[^ab4-2]'],
    homeFrontConstraints: ['Dependence on one crop.[^ab4-1]'],
  },
  hanoi: {
    keyActors: ['Yeoman farmers'],
    strategicObjective: 'Keep land and independence.',
    underlyingAssumptions: ['Rank matters.[^ab4-3]'],
    internalDebates: ['Whether to back planters.[^ab4-3]'],
    homeFrontConstraints: ['Little wealth or power.[^ab4-3]'],
  },
  causalChain: {
    decision: { actor: 'Planters', action: 'They bought land and people for cotton.', date: '1830s' },
    assumption: { premise: 'Profits would keep rising.', blindSpot: 'Prices could swing hard.' },
    result: { immediate: 'Cotton spread west.', counterAction: 'Sales of people grew.' },
    unintendedConsequence: 'The South tied its future to slavery.',
    nextDecision: 'What did this mean for the enslaved?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did enslaved people live and resist?', framing: 'Their families and faith were the answer to bondage.' },
  citations: ['AB07', 'AB08', 'ab4-1', 'ab4-2', 'ab4-3', 'ab4-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
