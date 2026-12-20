import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-rights',
  number: 4,
  timeframe: '1941–1945',
  leadImageId: 'tuskegee',
  title: 'Fighting for democracy at home',
  subtitle: 'A threatened march, the Tuskegee Airmen, code talkers, braceros and riots',
  summary: 'Black Americans pushed for fair jobs and equal treatment. Native Americans and Mexican Americans served and worked. Prejudice did not stop.',
  layout: 'layered',
  sideLabels: ['Service', 'Equality'],
  story: {
    objectives: {
      ah1: ['Explain the push for fair jobs', 'Explain service by many groups', 'Explain wartime prejudice'],
      apush: [
        'Explain debates over race in wartime (Topic 7.13)',
        'Explain civil rights activism (Topic 7.13)',
        'Explain migration and tension (Topic 7.13)',
      ],
    },
    beats: [
      {
        id: 'march',
        imageId: 'randolph',
        kicker: '1941',
        headline: 'Threaten to march',
        body: [
          'The war boom did not reach everyone equally. Many defense plants refused to hire Black workers or gave them only the lowest jobs.',
          'A. Philip Randolph, who led a union of Black railroad porters, planned a big march on Washington. He warned, “Negroes mean business about getting their rights as American citizens.”[^WW07] [^ww4-2] Tens of thousands were expected. Roosevelt did not want a large protest while he spoke of freedom abroad. The threat gave Black leaders rare power to bargain.',
        ],
        visual: { kind: 'quote', citationId: 'WW07' },
        checkId: 'ww4-q1',
      },
      {
        id: 'order',
        kicker: 'June 1941',
        headline: 'An order',
        body: [
          'In June 1941 Roosevelt gave way. He issued an order declaring that “there shall be no discrimination” in defense work, and the march was called off.[^WW08] [^ww4-1]',
          'A new body, the Fair Employment Practices Committee, was set up to enforce it. It forced some hiring but could not secure well paid posts for most.[^ww4-1] Its powers were weak. Still, this was the most important federal step for Black rights in many years. It showed that organized pressure could move a president.',
        ],
        visual: { kind: 'quote', citationId: 'WW08' },
        checkId: 'ww4-q2',
      },
      {
        id: 'serve',
        imageId: 'tuskegee',
        kicker: 'In uniform',
        headline: 'Black service',
        body: [
          'About a million Black Americans served, mostly in separate units.[^ww4-1] Many were kept to labor and supply work and faced abuse, especially at camps in the South.',
          'Some units saw combat and served with great distinction. At Tuskegee, Alabama, the army trained Black pilots, who flew escort missions over Europe.[^ww4-1] Black newspapers called for a Double V: victory over fascism abroad and over racism at home. Veterans came back determined to claim their rights, and many later joined the civil rights movement.',
        ],
        checkId: 'ww4-q3',
      },
      {
        id: 'code',
        imageId: 'code-talkers',
        kicker: 'Pacific',
        headline: 'Code talkers',
        body: [
          'Native Americans served in large numbers, some 44,000 in all.[^ww4-1] Many also left reservations for war jobs.',
          'One group gave a special service. Navajo marines sent messages in a code based on their own language, which Japan could not break.[^ww4-1] It was fast and secure and proved valuable in the Pacific. After the war many veterans returned to reservations that still had few jobs and little money.',
        ],
        checkId: 'ww4-q4',
      },
      {
        id: 'bracero',
        kicker: '1942',
        headline: 'Workers from Mexico',
        body: [
          'With so many Americans in the military or in factories, farms in the Southwest and West needed hands. In 1942 the United States and Mexico set up the bracero program.[^ww4-1]',
          'It brought Mexican farm workers to the United States on short contracts. Braceros harvested crops that fed soldiers and civilians. The contracts promised fair pay and housing, but the promises were often broken. The program lasted long after the war and shaped patterns of migration between the two countries.',
        ],
        checkId: 'ww4-q5',
      },
      {
        id: 'riots',
        imageId: 'zoot-suit',
        kicker: 'Los Angeles',
        headline: 'Zoot suit riots',
        body: [
          'Prejudice could turn violent in the war years. In Los Angeles some Mexican American youths wore zoot suits, with long coats and wide trousers. Critics saw the style as a mark of troublemakers.',
          'In June 1943 servicemen roamed the streets and attacked young men in these suits, along with other people of color. These attacks became known as the zoot suit riots.[^ww4-1] Police often arrested the victims. The events showed that a war for freedom had not ended hostility toward minority communities at home.',
        ],
        checkId: 'ww4-q6',
      },
    ],
    debate: {
      question: 'Did the war advance civil rights?',
      agreed: 'It opened some doors and left many shut.[^ww4-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'Activists won an order and gained skills.',
          evidence: ['The order banned bias.[^ww4-1]', 'Tuskegee pilots served.[^ww4-1]'],
        },
        {
          label: 'Limited',
          claim: 'Segregation and violence remained.',
          evidence: ['Units stayed separate.[^ww4-1]', 'Riots targeted youths.[^ww4-1]'],
        },
      ],
    },
    evidence: ['WW07', 'WW08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Randolph plans a march', date: 'March 1941' },
            { label: 'The order is signed', date: 'June 1941' },
            { label: 'The bracero program begins', date: '1942' },
            { label: 'Riots strike Los Angeles', date: '1943' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Randolph win the order?',
          starters: ['He', 'Roosevelt', 'So'],
          checklist: ['Mentions a march', 'Mentions defense jobs'],
          model: 'He planned a large march. Roosevelt wished to avoid it. So he signed the order.',
        },
        {
          kind: 'explain',
          prompt: 'What does Double V mean?',
          starters: ['It', 'It also', 'So'],
          checklist: ['Mentions victory abroad', 'Mentions rights at home'],
          model: 'It meant victory over enemies abroad. It also meant victory over bias at home. So service and rights were linked.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW08',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'ww4-s1',
              question: 'The order applied to',
              options: [
                'every public school throughout the southern states',
                'all seats on buses and trains',
                'the right of all adults to vote',
                'defense industry and government jobs',
              ],
              correctIndex: 3,
              rationale: 'Its scope.',
            },
            {
              id: 'ww4-s2',
              question: 'It was issued mainly because of',
              options: ['pressure from Black leaders', 'a ruling by the Supreme Court', 'a treaty signed with Britain', 'a strike by soldiers in Europe'],
              correctIndex: 0,
              rationale: 'Pressure.',
            },
            {
              id: 'ww4-s3',
              question: 'A later step in the same direction was',
              options: [
                'closing the nation to new immigrants',
                'raising the tariff on farm goods',
                'ending segregation in the military',
                'selling public lands to veterans',
              ],
              correctIndex: 2,
              rationale: 'Truman, 1948.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW07',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the demand.', model: 'Equal rights and fair jobs in war work.' },
            { label: 'b', prompt: 'Briefly explain ONE result.', model: 'The order banning bias in defense industry.' },
            { label: 'c', prompt: 'Briefly explain ONE limit of progress.', model: 'Segregated units or riots.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which World War II changed the status of minority groups.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh change against limits.' },
            { label: 'Context', hint: 'The Depression.' },
            { label: 'Change', hint: 'Jobs, service, activism.' },
            { label: 'Continuity', hint: 'Segregation and violence.' },
            { label: 'Complexity', hint: 'Compare two groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Many groups served a nation that did not treat them equally.[^ww4-1]', 'That gap fed later demands for rights.[^ww4-1]'],
    keyEvents: [
      { date: '1941', title: 'Order', detail: 'Bias banned in war work.' },
      { date: '1942', title: 'Braceros', detail: 'Workers arrive.' },
      { date: '1943', title: 'Riots', detail: 'Youths attacked.' },
      { date: '1945', title: 'Return', detail: 'Veterans come home.' },
    ],
  },
  washington: {
    keyActors: ['A. Philip Randolph'],
    strategicObjective: 'Open war jobs to Black workers.',
    underlyingAssumptions: ['Rights cannot wait.[^ww4-2]'],
    internalDebates: ['Whether to march.[^ww4-2]'],
    homeFrontConstraints: ['Resistance from employers.[^ww4-1]'],
  },
  hanoi: {
    keyActors: ['Black service members'],
    strategicObjective: 'Fight and be treated equally.',
    underlyingAssumptions: ['Service earns rights.[^ww4-1]'],
    internalDebates: ['How to answer bias.[^ww4-1]'],
    homeFrontConstraints: ['Segregated units.[^ww4-1]'],
  },
  causalChain: {
    decision: { actor: 'Randolph', action: 'He threatened a march.', date: '1941' },
    assumption: { premise: 'War jobs would stay closed.', blindSpot: 'Some would open.' },
    result: { immediate: 'An order was signed.', counterAction: 'Migration to war jobs grew.' },
    unintendedConsequence: 'Demands for equality grew.',
    nextDecision: 'Who lost their liberty?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened to Japanese Americans?', framing: 'They were forced into camps.' },
  citations: ['WW07', 'WW08', 'ww4-1', 'ww4-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
