import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-culture-war',
  number: 6,
  timeframe: '1919–1927',
  leadImageId: 'speakeasy',
  title: 'Dry laws and a monkey trial',
  subtitle: 'Prohibition, bootleggers, revival preachers and the teaching of evolution',
  summary: 'The nation banned liquor, and many ignored the ban. Gangs grew rich. Fundamentalists fought modern ideas. In 1925 a Tennessee teacher was tried for teaching evolution.',
  layout: 'layered',
  sideLabels: ['Tradition', 'Modern'],
  story: {
    objectives: {
      ah1: ['Explain the problems of prohibition', 'Explain fundamentalism', 'Explain the Scopes trial'],
      apush: ['Explain cultural conflict (Topic 7.8)', 'Explain city and country tensions (Topic 7.8)', 'Explain religion and science (Topic 7.8)'],
    },
    beats: [
      {
        id: 'ban',
        imageId: 'prohibition-raid',
        kicker: '1919',
        headline: 'A dry nation',
        body: [
          'Reformers had fought drink for many decades, blaming it for poverty, violence and broken homes. Their victory came with the Eighteenth Amendment, which banned making, selling and moving liquor.[^tw6-1]',
          'Support was strongest in small towns and among many Protestants. Opposition was strong in big cities and among many immigrants. So the ban became more than a health measure. It was a test of whose way of life would set the rules. Congress gave the government too few agents to enforce it across a vast country.',
        ],
        checkId: 'tw6-q1',
      },
      {
        id: 'speakeasy',
        imageId: 'speakeasy',
        kicker: 'Behind the door',
        headline: 'Speakeasies',
        body: [
          'Many people kept drinking. They found hidden bars called speakeasies, bought bootleg liquor or made their own. Textbook authors say of the ban that “it gave rise to a new subculture.”[^TW13]',
          'Smugglers brought liquor across the borders and by sea. Gangs, the best known led by Al Capone in Chicago, made fortunes and fought one another.[^tw6-1] Police and officials were often bribed. Respect for the law suffered. The ban split the Democratic Party between wets and drys, and it was repealed in 1933.[^tw6-1]',
        ],
        visual: { kind: 'quote', citationId: 'TW13' },
        checkId: 'tw6-q2',
      },
      {
        id: 'revival',
        imageId: 'mcpherson',
        kicker: 'Old time faith',
        headline: 'Preachers',
        body: [
          'Many Americans turned to religion to answer the changes of the age. Billy Sunday, a former ballplayer, and Aimee Semple McPherson, who used radio and stage shows, drew huge crowds.[^tw6-2]',
          'Fundamentalists held that the Bible was literally true and rejected ideas that seemed to challenge it.[^tw6-2] Other Protestants, called modernists, tried to fit faith with new science and scholarship. Notice that the traditional side was not cut off from modern life. Its preachers used the newest tools to spread an old message.',
        ],
        checkId: 'tw6-q3',
      },
      {
        id: 'butler',
        kicker: 'Tennessee',
        headline: 'A ban on a theory',
        body: [
          'The clash reached the schools. Charles Darwin’s theory of evolution held that living things, including people, had developed over long ages from earlier forms. Many believers saw this as an attack on the Bible.[^tw6-2]',
          'In 1925 Tennessee passed the Butler Act. It barred public school teachers from teaching that people came from lower animals.[^tw6-2] Supporters said that parents and voters should decide what their children learned. Critics said that the state was putting religious belief in the place of science and limiting a teacher’s freedom.',
        ],
        checkId: 'tw6-q4',
      },
      {
        id: 'trial',
        imageId: 'scopes',
        kicker: '1925',
        headline: 'The Scopes trial',
        body: [
          'The American Civil Liberties Union offered to defend any teacher who would test the law. Leaders in the town of Dayton saw a chance for publicity, and John Scopes, a young teacher, agreed to be charged.[^tw6-2]',
          'Famous lawyers arrived. William Jennings Bryan, three times a candidate for president, joined the state. Clarence Darrow led the defense and said, “Scopes isn’t on trial, civilization is on trial.”[^TW12] [^tw6-2] Reporters filled the town. It became a national argument about faith, science and who controls schools.',
        ],
        visual: { kind: 'quote', citationId: 'TW12' },
        checkId: 'tw6-q5',
      },
      {
        id: 'verdict',
        kicker: 'The result',
        headline: 'Guilty',
        body: [
          'In a famous exchange Darrow called Bryan himself to the stand and questioned him about miracles and the meaning of the Bible. Bryan struggled with some of the questions.[^tw6-2]',
          'The jury still found Scopes guilty, and he was fined 100 dollars.[^tw6-2] Both sides claimed a victory. City newspapers mocked the believers, while many of them grew more determined. The trial did not settle the dispute, which returned later in new forms.',
        ],
        checkId: 'tw6-q6',
      },
    ],
    debate: {
      question: 'Could law enforce morals?',
      agreed: 'Prohibition and the Scopes law tried to.[^tw6-1] [^tw6-2]',
      positions: [
        {
          label: 'Yes',
          claim: 'Communities may set rules for conduct.',
          evidence: ['Voters backed the amendment.[^tw6-1]', 'States could set school rules.[^tw6-2]'],
        },
        { label: 'No', claim: 'Bans bred evasion and conflict.', evidence: ['Speakeasies spread.[^tw6-1]', 'The trial split the nation.[^tw6-2]'] },
      ],
    },
    evidence: ['TW12', 'TW13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Eighteenth Amendment is adopted', date: '1919' },
            { label: 'McPherson preaches at her Angelus Temple', date: '1923' },
            { label: 'The Scopes trial is held', date: '1925' },
            { label: 'Gangs still run the liquor trade', date: 'late 1920s' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did prohibition fail to stop drinking?',
          starters: ['Many', 'Smugglers', 'So'],
          checklist: ['Mentions demand', 'Mentions illegal supply'],
          model: 'Many still wanted to drink. Smugglers and gangs supplied them. So the law was widely broken.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the Scopes trial draw such attention?',
          starters: ['It', 'Darrow', 'This'],
          checklist: ['Mentions religion or science', 'Mentions the two lawyers'],
          model: 'It set faith against science. Darrow and Bryan argued openly. This made it a national show.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW12',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'tw6-s1',
              question: 'The speaker argues that the case is about',
              options: ['the high price of new school books', 'the pay of one teacher', 'the freedom to think and teach', 'the rules of a town council'],
              correctIndex: 2,
              rationale: 'He widens the stakes.',
            },
            {
              id: 'tw6-s2',
              question: 'His opponent in the courtroom was',
              options: ['President Warren G. Harding', 'William Jennings Bryan', 'Henry Cabot Lodge', 'Marcus Garvey'],
              correctIndex: 1,
              rationale: 'Bryan prosecuted.',
            },
            {
              id: 'tw6-s3',
              question: 'The trial reflects a tension between',
              options: [
                'modern science and religious tradition',
                'organized labor and company management',
                'farmers and railroads',
                'the North and the South in war',
              ],
              correctIndex: 0,
              rationale: 'Culture clash.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW13',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the subculture the authors mean.', model: 'Smugglers, secret bars and organized liquor crime.' },
            { label: 'b', prompt: 'Briefly explain ONE reason prohibition passed.', model: 'Reformers linked drink to social harm.' },
            { label: 'c', prompt: 'Briefly explain ONE other culture conflict of the time.', model: 'The Scopes trial or immigration limits.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which conflict between rural and urban values shaped the 1920s.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how central the split was.' },
            { label: 'Context', hint: 'Urbanization.' },
            { label: 'Conflicts', hint: 'Liquor, evolution, immigration.' },
            { label: 'Limits', hint: 'Not all rural or city people agreed.' },
            { label: 'Complexity', hint: 'Weigh other divides.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Laws meant to protect old values stirred new fights.[^tw6-1]', 'A small courtroom became a national stage.[^tw6-2]'],
    keyEvents: [
      { date: '1919', title: 'Amendment', detail: 'Liquor banned.' },
      { date: '1923', title: 'Revivals', detail: 'McPherson draws crowds.' },
      { date: '1925', title: 'Scopes', detail: 'The trial.' },
      { date: '1920s', title: 'Gangs', detail: 'Illegal trade thrives.' },
    ],
  },
  washington: {
    keyActors: ['Fundamentalists'],
    strategicObjective: 'Protect the Bible’s teaching.',
    underlyingAssumptions: ['Schools shape faith.[^tw6-2]'],
    internalDebates: ['How to use the law.[^tw6-2]'],
    homeFrontConstraints: ['National ridicule.[^tw6-2]'],
  },
  hanoi: {
    keyActors: ['Civil liberties lawyers'],
    strategicObjective: 'Test the ban on teaching evolution.',
    underlyingAssumptions: ['Thought must be free.[^tw6-2]'],
    internalDebates: ['How to argue.[^tw6-2]'],
    homeFrontConstraints: ['The law was clear.[^tw6-2]'],
  },
  causalChain: {
    decision: { actor: 'Tennessee lawmakers', action: 'They banned the teaching.', date: '1925' },
    assumption: { premise: 'Schools would quietly obey.', blindSpot: 'A test case would follow.' },
    result: { immediate: 'Scopes was tried.', counterAction: 'The nation watched.' },
    unintendedConsequence: 'The split grew sharper.',
    nextDecision: 'Who ran the country meanwhile?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did Washington do in these years?', framing: 'Republicans put business first.' },
  citations: ['TW12', 'TW13', 'tw6-1', 'tw6-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
