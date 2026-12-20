import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-new-woman',
  number: 3,
  timeframe: '1920–1929',
  leadImageId: 'flapper',
  title: 'The new woman and the new youth',
  subtitle: 'Flappers, work and votes, and writers who rejected their parents’ world',
  summary: 'Young women cut their hair and claimed new freedoms. Some pressed for equal rights and better pay. Many women held jobs. Writers of the Lost Generation mocked middle class life.',
  layout: 'layered',
  sideLabels: ['New freedom', 'Old limits'],
  story: {
    objectives: {
      ah1: ['Explain the flapper', 'Explain women’s politics after suffrage', 'Explain the Lost Generation'],
      apush: [
        'Explain changing gender roles (Topic 7.8)',
        'Explain debates about rights (Topic 7.8)',
        'Explain literary criticism of society (Topic 7.8)',
      ],
    },
    beats: [
      {
        id: 'flapper',
        imageId: 'flapper',
        kicker: 'Style',
        headline: 'The flapper',
        body: [
          'Some young women of the 1920s broke openly with old rules. They were called flappers. They cut their hair short, wore shorter skirts and dropped the tight, heavy clothing of their mothers’ day.[^tw3-1]',
          'One wrote, “I wear bobbed hair, the badge of flapperhood.”[^TW06] [^tw3-3] The look was a statement of independence. It was also a fashion that stores and films were glad to sell. Most women did not live as flappers, especially poor and rural women, but the image shaped how the whole country talked about change.',
        ],
        visual: { kind: 'quote', citationId: 'TW06' },
        checkId: 'tw3-q1',
      },
      {
        id: 'morals',
        kicker: 'Private life',
        headline: 'New rules',
        body: [
          'Flappers often smoked, drank and went out on dates without a family member watching.[^tw3-1] The car and the movie house gave young people places of their own. Many older Americans saw this as a collapse of morals.',
          'Ideas about sex and marriage were changing too. Margaret Sanger campaigned for birth control, arguing that women should be able to decide how many children to have.[^tw3-1] Laws in many places still banned the spread of this information, and her work met strong opposition. The argument over who makes such choices continued through the century.',
        ],
        checkId: 'tw3-q2',
      },
      {
        id: 'vote',
        imageId: 'eastman',
        kicker: 'After suffrage',
        headline: 'Only a start',
        body: [
          'The Nineteenth Amendment gave women the vote in 1920, after more than seventy years of effort. The suffragist Crystal Eastman saw it as a beginning. She wrote, “Now at last we can begin.”[^TW05] [^tw3-2]',
          'Her point was that the vote alone did not bring equality. Women still faced unfair laws about property, pay and family life, and few held high office. Many people had expected women to vote as one group. They did not. They divided by party, class, race and region, much as men did. In the South, many Black women were still kept from voting.',
        ],
        visual: { kind: 'quote', citationId: 'TW05' },
        checkId: 'tw3-q3',
      },
      {
        id: 'laws',
        imageId: 'alice-paul',
        kicker: 'In Congress',
        headline: 'Clinics and rights',
        body: [
          'Women reformers kept up their work. The Sheppard-Towner Act of 1921 paid for clinics to care for mothers and babies.[^tw3-1] It was one of the first federal programs for social welfare.',
          'In 1923 Alice Paul proposed an Equal Rights Amendment, which would ban treating people differently under law because of sex.[^tw3-1] The amendment stalled. Some women opposed it because it might wipe out laws that protected female workers, such as limits on hours. The split shows that reformers could share a goal of fairness and still disagree sharply about how to reach it.',
        ],
        checkId: 'tw3-q4',
      },
      {
        id: 'work',
        kicker: 'Paychecks',
        headline: 'Work',
        body: [
          'More women took paid jobs in the 1920s. They worked in offices, stores and schools, as typists, clerks, telephone operators and teachers.[^tw3-1] A job could bring a young woman her own money and some freedom.',
          'The limits stayed clear. Most were paid less than men, and the best jobs were largely closed to them.[^tw3-1] Many employers expected a woman to quit when she married. Poor women, including many Black and immigrant women, had worked all along, often as servants or in factories. For them paid work was nothing new and was seldom glamorous.',
        ],
        checkId: 'tw3-q5',
      },
      {
        id: 'writers',
        imageId: 'hemingway',
        kicker: 'The Lost Generation',
        headline: 'Writers',
        body: [
          'A group of young writers doubted the values of the decade. Writers such as F. Scott Fitzgerald and Ernest Hemingway felt cut off from the society around them. They are often called the Lost Generation.[^tw3-1]',
          'The war had shaken their faith in grand words, and the rush for money struck many of them as empty. Fitzgerald wrote about rich and restless youth. Sinclair Lewis mocked small town and middle class life. Some writers moved to Paris. Their books are useful sources on the mood of the time, though they speak for a small and mostly privileged circle.',
        ],
        checkId: 'tw3-q6',
      },
    ],
    debate: {
      question: 'Did the 1920s free women?',
      agreed: 'Style and work changed, but law and pay lagged.[^tw3-1]',
      positions: [
        { label: 'Freed', claim: 'New manners and jobs opened.', evidence: ['Flappers broke rules.[^tw3-3]', 'More women worked.[^tw3-1]'] },
        { label: 'Limited', claim: 'Equality stayed out of reach.', evidence: ['Pay was unequal.[^tw3-1]', 'The amendment stalled.[^tw3-1]'] },
      ],
    },
    evidence: ['TW05', 'TW06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Women win the vote', date: '1920' },
            { label: 'A law funds baby clinics', date: '1921' },
            { label: 'Page writes her appeal', date: '1922' },
            { label: 'Alice Paul proposes the amendment', date: '1923' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What changed for many young women?',
          starters: ['Some', 'Others', 'Yet'],
          checklist: ['Mentions style or manners', 'Mentions work'],
          model: 'Some cut their hair and went out freely. Others took paid jobs. Yet many limits stayed.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Eastman say the fight had just begun?',
          starters: ['The vote', 'Women', 'So'],
          checklist: ['Mentions freedom or work', 'Mentions more goals'],
          model: 'The vote was one right. Women still lacked equal chances. So she urged them to go on.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW05',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'tw3-s1',
              question: 'The writer is responding to',
              options: [
                'the winning of the vote for women',
                'the start of the great war in Europe',
                'the passage of a high tariff',
                'the closing of the frontier',
              ],
              correctIndex: 0,
              rationale: 'It came after suffrage.',
            },
            {
              id: 'tw3-s2',
              question: 'A goal that followed was',
              options: ['equal rights in law and at work', 'a complete end to voting by women', 'a ban on all paid work', 'the return of prohibition'],
              correctIndex: 0,
              rationale: 'Feminists pressed on.',
            },
            {
              id: 'tw3-s3',
              question: 'A reason the movement lost force was',
              options: [
                'women had lost the right to hold any meetings',
                'many felt the main goal was already won',
                'no one had ever supported it',
                'the lawmakers stopped sitting',
              ],
              correctIndex: 1,
              rationale: 'Some dropped out.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW06',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the style the writer names.', model: 'Short bobbed hair as a sign of being a flapper.' },
            { label: 'b', prompt: 'Briefly explain ONE reason such style drew criticism.', model: 'It challenged older moral rules.' },
            { label: 'c', prompt: 'Briefly explain ONE political change for women.', model: 'The vote, clinic funding or the equal rights proposal.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which women’s lives changed in the 1920s.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how deep the change was.' },
            { label: 'Context', hint: 'The suffrage fight.' },
            { label: 'Change', hint: 'Style, work, politics.' },
            { label: 'Continuity', hint: 'Pay, home duties, stalled rights.' },
            { label: 'Complexity', hint: 'Compare groups of women.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A new style stood for a wider wish for freedom.[^tw3-1]', 'Law and pay moved much more slowly.[^tw3-1]'],
    keyEvents: [
      { date: '1920', title: 'Vote', detail: 'Women can vote.' },
      { date: '1921', title: 'Clinics', detail: 'Funds for mothers and babies.' },
      { date: '1922', title: 'Appeal', detail: 'A flapper writes.' },
      { date: '1923', title: 'ERA', detail: 'An amendment is proposed.' },
    ],
  },
  washington: {
    keyActors: ['Alice Paul'],
    strategicObjective: 'End sex discrimination in law.',
    underlyingAssumptions: ['Equal rights need a text.[^tw3-1]'],
    internalDebates: ['Whether to push for an amendment.[^tw3-1]'],
    homeFrontConstraints: ['Fading support.[^tw3-1]'],
  },
  hanoi: {
    keyActors: ['Young women'],
    strategicObjective: 'Live by their own choices.',
    underlyingAssumptions: ['Manners can change.[^tw3-3]'],
    internalDebates: ['How far to go.[^tw3-3]'],
    homeFrontConstraints: ['Family disapproval.[^tw3-3]'],
  },
  causalChain: {
    decision: { actor: 'Congress and states', action: 'They gave women the vote.', date: '1920' },
    assumption: { premise: 'Equality would follow quickly.', blindSpot: 'Progress would be uneven.' },
    result: { immediate: 'Some goals were won.', counterAction: 'The amendment stalled.' },
    unintendedConsequence: 'The movement lost force.',
    nextDecision: 'Who else claimed a new voice?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who else claimed a new identity?', framing: 'Harlem was becoming a capital of Black culture.' },
  citations: ['TW05', 'TW06', 'tw3-1', 'tw3-2', 'tw3-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
