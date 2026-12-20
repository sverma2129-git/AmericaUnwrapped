import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-reform',
  number: 6,
  timeframe: '1800–1850',
  leadImageId: 'drunkards-progress',
  title: 'Revivals and reform',
  subtitle: 'Religious awakening, temperance, care for the ill and new communities',
  summary: 'A great religious revival told people they could choose salvation and improve the world. Many joined reforms against drinking and for better care of the sick. Writers praised the individual, and some built new communities.',
  layout: 'layered',
  sideLabels: ['Self control', 'Social change'],
  story: {
    objectives: {
      ah1: ['Explain the Second Great Awakening', 'Connect revival to reform', 'Compare reform movements'],
      apush: [
        'Explain how religion shaped society (Topic 4.10)',
        'Explain reform movements (Topic 4.11)',
        'Explain new ideas about the individual (Topic 4.9)',
      ],
    },
    beats: [
      {
        id: 'awakening',
        imageId: 'camp-revival',
        kicker: '1800–1835',
        headline: 'A great revival',
        body: [
          'A wave of religious revivals swept the country in the early nineteenth century, known as the Second Great Awakening. Preachers held emotional meetings, some lasting for days, and urged listeners to repent and be saved.[^ab6-1]',
          'The effects were large. Church membership doubled between 1800 and 1835, with especially rapid gains for Methodists and Baptists.[^ab6-1] Revivals spread through frontier camp meetings and through growing towns, including the region of western New York touched so often by revival that people called it the burned over district. Women made up a large share of converts.',
        ],
        checkId: 'ab6-q1',
      },
      {
        id: 'finney',
        kicker: 'Free choice',
        headline: 'Salvation by choice',
        body: [
          'Older Calvinist teaching held that God had already chosen who would be saved. Many revival preachers said instead that each person was free to accept or refuse salvation.[^ab6-1]',
          'Charles Finney, the best known of them, preached that “Sinners make their own wicked hearts.”[^AB11] [^ab6-5] If people caused their own sin, they could also turn away from it. Finney taught that converts should then work to improve the world around them. This gave a religious reason for reform, since a society could be changed in the same way a single heart could.',
        ],
        visual: { kind: 'quote', citationId: 'AB11' },
        checkId: 'ab6-q2',
      },
      {
        id: 'temperance',
        imageId: 'drunkards-progress',
        kicker: 'Drink',
        headline: 'Temperance',
        body: [
          'Americans of the early 1800s drank heavily. Reformers linked liquor to poverty, violence in the home, lost wages and disorderly politics. Since a husband controlled family money, his drinking could ruin a wife and children who had little legal protection.[^ab6-3]',
          'The minister Lyman Beecher preached against drink, and the American Temperance Society formed in 1826. At first many urged moderation, but by the 1830s many asked members to give up all liquor. In 1840 working men formed the Washingtonians to help one another stay sober.[^ab6-3] Some states later tried to ban sales, and critics often saw the campaign as aimed at immigrants.',
        ],
        checkId: 'ab6-q3',
      },
      {
        id: 'asylum',
        kicker: '1843',
        headline: 'Care for the ill',
        body: [
          'Reformers also built places meant to cure or improve people. They set up homes for orphans, clinics and hospitals. They also rethought prisons. Eastern State Penitentiary in Philadelphia tried to change inmates, not just punish them. Each one lived alone and had time to reflect.[^ab6-4]',
          'Dorothea Dix found people with mental illness held in jails and poorhouses. Some were in chains and had no heat. She wrote down what she saw and took it to Massachusetts lawmakers. She told them, “I come to present the strong claims of suffering humanity.”[^AB12] Her work led several states to build or enlarge hospitals.[^ab6-6]',
        ],
        visual: { kind: 'quote', citationId: 'AB12' },
        checkId: 'ab6-q4',
      },
      {
        id: 'ideas',
        kicker: 'The individual',
        headline: 'Writers and thinkers',
        body: [
          'New ideas moved alongside the revivals. Transcendentalists, led by writers in New England such as Ralph Waldo Emerson, urged people to trust their own inner sense and to value the individual over habit and conformity.[^ab6-1]',
          'Others tried to build a better society on a small scale. As the market economy grew, groups formed experimental communities that sought equality and harmony, some religious and some not. The movement peaked in the 1840s.[^ab6-2] Most communities did not last, but they questioned common assumptions about property, work and the roles of men and women.',
        ],
        checkId: 'ab6-q5',
      },
      {
        id: 'link',
        kicker: 'Why reform',
        headline: 'Faith and change',
        body: [
          'These movements shared a hopeful idea. If individuals could overcome sin, then drink, ignorance, cruelty and other social wrongs might also be overcome. Many Americans who were converted in revivals went on to join reform societies.[^ab6-1] [^ab6-4]',
          'Reformers built networks of meetings, pamphlets and petitions that reached across towns and states. Their efforts could be generous, and they could also try to impose middle class habits on the poor and on immigrants. The same methods and many of the same people soon took up the most divisive causes of the age, the end of slavery and the rights of women.[^ab6-4]',
        ],
        checkId: 'ab6-q6',
      },
    ],
    debate: {
      question: 'Were reformers helping people or controlling them?',
      agreed: 'Reforms aimed to improve lives.[^ab6-3] [^ab6-4]',
      positions: [
        {
          label: 'Helping',
          claim: 'They relieved real suffering.',
          evidence: ['Dix sought better care.[^ab6-6]', 'Asylums and orphanages were built.[^ab6-4]'],
        },
        {
          label: 'Controlling',
          claim: 'They pushed their own morals.',
          evidence: ['Temperance demanded abstinence.[^ab6-3]', 'Ministers led early groups.[^ab6-3]'],
        },
      ],
    },
    evidence: ['AB11', 'AB12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The American Temperance Society forms', date: '1826' },
            { label: 'Finney preaches on choice', date: '1836' },
            { label: 'The Washingtonians organize', date: '1840' },
            { label: 'Dix petitions Massachusetts', date: '1843' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did revival lead to reform?',
          starters: ['Revival', 'If', 'So'],
          checklist: ['Mentions choice', 'Mentions society'],
          model: 'Revival taught that people choose. If people can improve, society can too. So believers took up reform.',
        },
        {
          kind: 'explain',
          prompt: 'Why was temperance popular?',
          starters: ['Many', 'Reformers', 'Also'],
          checklist: ['Mentions drinking', 'Mentions family or work'],
          model: 'Many Americans drank heavily. Reformers linked drink to poverty. Also, owners wanted sober workers.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB12',
          intro: 'Read this line from Dix, then answer the questions.',
          questions: [
            {
              id: 'ab6-s1',
              question: 'The writer is addressing',
              options: ['revival crowds', 'factory owners', 'lawmakers', 'cotton buyers'],
              correctIndex: 2,
              rationale: 'She presented it to the legislature.',
            },
            {
              id: 'ab6-s2',
              question: 'Her effort fits which movement?',
              options: ['the policy of Indian removal', 'Antebellum social reform', 'Nullification', 'Canal building'],
              correctIndex: 1,
              rationale: 'It sought to help the ill.',
            },
            {
              id: 'ab6-s3',
              question: 'A likely result of such appeals was',
              options: ['new or better asylums', 'the end of all taxes', 'war with Britain', 'the closing of churches'],
              correctIndex: 0,
              rationale: 'Reformers built institutions.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB11',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Finney’s view of sin.', model: 'People make their own sinful hearts by choosing.' },
            { label: 'b', prompt: 'Briefly explain ONE reform that grew from revival ideas.', model: 'Temperance, asylum or prison reform.' },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other source of new ideas about the self.',
              model: 'Transcendentalism stressed individual insight.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which religion drove reform from 1800 to 1850.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how important religion was.' },
            { label: 'Context', hint: 'A changing market society.' },
            { label: 'Religion', hint: 'Revival and free choice.' },
            { label: 'Other causes', hint: 'Social disruption and class interests.' },
            { label: 'Complexity', hint: 'Weigh both.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Revival preaching told people they could change.[^ab6-1]',
      'Many carried that hope into temperance, asylums and new communities.[^ab6-3] [^ab6-2]',
    ],
    keyEvents: [
      { date: '1826', title: 'Temperance Society', detail: 'A national group forms.' },
      { date: '1836', title: 'Finney', detail: 'A sermon on choice.' },
      { date: '1840', title: 'Washingtonians', detail: 'Workers join temperance.' },
      { date: '1843', title: 'Dix', detail: 'A petition on the ill.' },
    ],
  },
  washington: {
    keyActors: ['Revivalists'],
    strategicObjective: 'Save souls and improve society.',
    underlyingAssumptions: ['People can choose good.[^ab6-5]'],
    internalDebates: ['How far to push reforms.[^ab6-5]'],
    homeFrontConstraints: ['Old doctrines and habits.[^ab6-1]'],
  },
  hanoi: {
    keyActors: ['Temperance societies', 'Dorothea Dix'],
    strategicObjective: 'Remove specific evils.',
    underlyingAssumptions: ['Law and pledges can help.[^ab6-3]'],
    internalDebates: ['Whether to demand total abstinence.[^ab6-3]'],
    homeFrontConstraints: ['Disagreement within movements.[^ab6-3]'],
  },
  causalChain: {
    decision: { actor: 'Temperance leaders', action: 'They moved to demand total abstinence.', date: '1830s' },
    assumption: { premise: 'A stricter goal would succeed.', blindSpot: 'It would split supporters.' },
    result: { immediate: 'The movement lost momentum.', counterAction: 'Washingtonians revived it in 1840.' },
    unintendedConsequence: 'Temperance stayed a force.',
    nextDecision: 'Should reform aim at law or hearts?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What about reformers who attacked slavery?', framing: 'Abolition and women’s rights went further than any other reform.' },
  citations: ['AB11', 'AB12', 'ab6-1', 'ab6-2', 'ab6-3', 'ab6-4', 'ab6-5', 'ab6-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
