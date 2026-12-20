import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cold-war-culture',
  number: 5,
  timeframe: '1946–1960',
  leadImageId: 'elvis',
  title: 'Youth, music and the screen',
  subtitle: 'Rock and roll, television, conformity and those outside the boom',
  summary: 'Television filled homes and a youth music grew from Black styles. Many people were expected to conform. Poverty and bias stayed hidden from view.',
  layout: 'layered',
  sideLabels: ['Conform', 'Rebel'],
  story: {
    objectives: {
      ah1: ['Explain mass media', 'Explain youth culture', 'Explain who was left out'],
      apush: ['Explain mass culture (Topic 8.5)', 'Explain challenges to conformity (Topic 8.5)', 'Explain poverty in an age of plenty (Topic 8.4)'],
    },
    beats: [
      {
        id: 'tv',
        imageId: 'television',
        kicker: 'The new box',
        headline: 'Television',
        body: [
          'Television changed life faster than almost any invention before it. In 1950 only 12 percent of homes had a set. By 1960 more than 87 percent did, about nine in ten.[^kw5-2]',
          'Families arranged their evenings around it. A few national networks gave people the same news, comedies and ads. Many shows pictured a cheerful white family in a suburban house. Television also brought distant events into the living room, which soon mattered greatly to the civil rights movement.',
        ],
        checkId: 'kw5-q1',
      },
      {
        id: 'norms',
        kicker: 'Expected',
        headline: 'Fitting in',
        body: [
          'The 1950s prized stability after years of depression and war. People were pushed to conform. Fear of being thought radical or odd encouraged them to fit in.[^kw5-3]',
          'Wives were told that their place was at home, but many worked.[^kw5-3] Magazines and shows praised the homemaker, while offices, schools and stores relied on women’s labor. Some writers criticized the pressure toward sameness in suburbs and large companies. Under the calm surface, questions were building that broke out in the next decade.',
        ],
        checkId: 'kw5-q2',
      },
      {
        id: 'roots',
        imageId: 'chuck-berry',
        kicker: 'New sound',
        headline: 'Black roots',
        body: [
          'Young people in the postwar years had money to spend and time of their own, and they wanted their own music. They found it on the radio and on records.',
          'Rock and roll grew out of rhythm and blues, made mostly by Black artists.[^kw5-1] It also drew on country music and gospel. Its strong beat was made for dancing. Record companies and radio stations had long sorted music by race. Young white listeners began to cross that line by seeking out what they liked.',
        ],
        checkId: 'kw5-q3',
      },
      {
        id: 'elvis',
        imageId: 'elvis',
        kicker: 'Stars',
        headline: 'A wider crowd',
        body: [
          'White singers helped carry the style to a mass market. Bill Haley and then Elvis Presley reached wide audiences, and Presley drew huge, excited crowds.[^kw5-1]',
          'Parents worried about the style, the dancing and its Black roots. Television cameras avoided showing Presley’s hips.[^kw5-1] The alarm shows how strongly many adults felt that the young were slipping out of their control.',
        ],
        checkId: 'kw5-q4',
      },
      {
        id: 'barriers',
        kicker: 'Crossing',
        headline: 'Lines blur',
        body: [
          'Youths did not stop with white performers. They sought out Black stars such as Chuck Berry and Little Richard.[^kw5-1]',
          'Authors write that the music “began to tear down color barriers.”[^KW10] [^kw5-1] Black and white teenagers sometimes danced to the same songs, and segregationists attacked the music for that reason. The change had limits. Shared taste did not end unequal laws, but it did loosen some attitudes.',
        ],
        visual: { kind: 'quote', citationId: 'KW10' },
        checkId: 'kw5-q5',
      },
      {
        id: 'outside',
        kicker: 'Left out',
        headline: 'Behind the boom',
        body: [
          'The picture of plenty left many out. Many Americans remained in poverty, in city neighborhoods and in rural areas.[^kw5-3]',
          'Race shaped where people could live and borrow. Banks and federal agencies drew red lines around Black areas on maps and held back loans there, a practice called redlining.[^kw5-2] Without loans, families could not buy homes or repair them. Since a house was the main way most families built wealth, the effects lasted for generations.',
        ],
        checkId: 'kw5-q6',
      },
    ],
    debate: {
      question: 'Was the 1950s a time of conformity or change?',
      agreed: 'It held both.[^kw5-3]',
      positions: [
        {
          label: 'Conformity',
          claim: 'Pressure to fit in was strong.',
          evidence: ['Women faced set roles.[^kw5-3]', 'Parents feared new styles.[^kw5-1]'],
        },
        {
          label: 'Change',
          claim: 'Youth and music pushed back.',
          evidence: ['Black styles reached all.[^kw5-1]', 'Television spread new images.[^kw5-2]'],
        },
      ],
    },
    evidence: ['KW10', 'KW09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Few homes own a television', date: '1950' },
            { label: 'Rock and roll gains fame', date: '1954' },
            { label: 'Presley appears on television', date: '1956' },
            { label: 'Most homes own a television', date: '1960' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did rock and roll cross lines?',
          starters: ['It', 'White', 'So'],
          checklist: ['Mentions Black artists', 'Mentions White listeners'],
          model: 'It came from Black music. White teens sought it out. So racial lines weakened.',
        },
        {
          kind: 'explain',
          prompt: 'Who was left out of the boom?',
          starters: ['Some', 'Banks', 'So'],
          checklist: ['Mentions poverty', 'Mentions redlining'],
          model: 'Some stayed poor. Banks limited loans in Black areas. So the gains were unequal.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'KW10',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'kw5-s1',
              question: 'The authors are describing',
              options: ['a law passed by Congress', 'a ruling on the use of school buses', 'a plan for new highways', 'an effect of rock and roll'],
              correctIndex: 3,
              rationale: 'Music.',
            },
            {
              id: 'kw5-s2',
              question: 'One cause of parents’ concern was',
              options: ['a sharp fall in farm prices', 'a war with a foreign power', 'a theme of rebellion', 'a ban on new radio stations'],
              correctIndex: 2,
              rationale: 'Rebellion.',
            },
            {
              id: 'kw5-s3',
              question: 'A medium that spread the music was',
              options: ['television', 'the telegraph', 'the stagecoach', 'the newsreel only'],
              correctIndex: 0,
              rationale: 'TV.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'KW10',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim.', model: 'The music weakened racial lines.' },
            { label: 'b', prompt: 'Briefly explain ONE source of the music.', model: 'Rhythm and blues by Black artists.' },
            { label: 'c', prompt: 'Briefly explain ONE limit of the change.', model: 'Bias and redlining continued.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which mass culture unified Americans in the 1950s.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it united.' },
            { label: 'Context', hint: 'Prosperity.' },
            { label: 'Media', hint: 'Television and music.' },
            { label: 'Limits', hint: 'Race and poverty.' },
            { label: 'Complexity', hint: 'Weigh rebellion.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Screens and songs gave many a shared culture.[^kw5-2]', 'That sharing had clear limits.[^kw5-2]'],
    keyEvents: [
      { date: '1950', title: 'Television', detail: 'Few homes.' },
      { date: '1954', title: 'Rock', detail: 'A new sound.' },
      { date: '1956', title: 'Elvis', detail: 'A television star.' },
      { date: '1960', title: 'Screens', detail: 'Nine in ten.' },
    ],
  },
  washington: {
    keyActors: ['Teenagers'],
    strategicObjective: 'Enjoy their own music.',
    underlyingAssumptions: ['The sound feels new.[^kw5-1]'],
    internalDebates: ['What to listen to.[^kw5-1]'],
    homeFrontConstraints: ['Parents and censors.[^kw5-1]'],
  },
  hanoi: {
    keyActors: ['Worried parents'],
    strategicObjective: 'Guard traditional values.',
    underlyingAssumptions: ['The music invites rebellion.[^kw5-1]'],
    internalDebates: ['What to forbid.[^kw5-1]'],
    homeFrontConstraints: ['The reach of radio and television.[^kw5-1]'],
  },
  causalChain: {
    decision: { actor: 'Black artists', action: 'They shaped new music.', date: '1950s' },
    assumption: { premise: 'Youth would stay apart by race.', blindSpot: 'Many would share the sound.' },
    result: { immediate: 'White singers copied it.', counterAction: 'It spread on television.' },
    unintendedConsequence: 'Parents objected.',
    nextDecision: 'Who was still fighting for equal rights?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did Black Americans fight segregation?', framing: 'In the courts and in the streets.' },
  citations: ['KW10', 'kw5-1', 'kw5-2', 'kw5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
