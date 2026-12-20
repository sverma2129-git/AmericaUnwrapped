import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-deal-culture',
  number: 3,
  timeframe: '1929–1940',
  leadImageId: 'movie-crowd',
  title: 'Stories for hard years',
  subtitle: 'Movies, novels, photographs and government art',
  summary: 'People turned to movies for escape and hope. Books and photographs showed suffering. The government paid artists to work.',
  layout: 'layered',
  sideLabels: ['Escape', 'Witness'],
  story: {
    objectives: {
      ah1: ['Explain why movies mattered', 'Explain documentary work', 'Explain public art'],
      apush: [
        'Explain culture in the Depression (Topic 7.9)',
        'Explain the role of government in the arts (Topic 7.10)',
        'Analyze images as sources (Topic 7.9)',
      ],
    },
    beats: [
      {
        id: 'movies',
        imageId: 'movie-crowd',
        kicker: 'A refuge',
        headline: 'The movies',
        body: [
          'Even in hard times people found money for entertainment. Box office sales fell at first and then quickly recovered, with tickets about twenty five cents.[^nd3-1] Many families had a radio at home as well.',
          'Textbook authors write that “Movies offered a way for Americans to think of better times.”[^ND04] [^nd3-1] Comedies and musicals showed wealth and glamour. Other films let audiences face danger from a safe seat. For an hour or two, a theater gave warmth and escape.',
        ],
        visual: { kind: 'quote', citationId: 'ND04' },
        checkId: 'nd3-q1',
      },
      {
        id: 'community',
        kicker: 'A new theme',
        headline: 'Community',
        body: [
          'The crisis also changed the stories people told. The 1920s had often praised the self made individual. Now many works put “a new emphasis on the welfare of the whole” and on neighbors helping one another.[^ND03]',
          'The hero was less often a lone striver and more often a family, a town or a group of workers. This mood fit the politics of the New Deal, which argued that people shared a duty to each other. It did not erase older beliefs. Many Americans still prized self reliance and disliked taking relief.',
        ],
        visual: { kind: 'quote', citationId: 'ND03' },
        checkId: 'nd3-q2',
      },
      {
        id: 'capra',
        kicker: '1939',
        headline: 'The little man',
        body: [
          'The director Frank Capra made some of the most popular films of the era. His heroes were plain, honest people who stood up to greedy bankers, bosses or politicians.[^nd3-1]',
          'In Mr. Smith Goes to Washington, released in 1939, a young senator fights a corrupt machine.[^nd3-1] The film suggests that ordinary decency can save democracy. It criticizes powerful interests without calling for a new system. That balance helped such films reach a wide audience, including people who disagreed about politics.',
        ],
        checkId: 'nd3-q3',
      },
      {
        id: 'novel',
        imageId: 'steinbeck',
        kicker: '1939',
        headline: 'The Grapes of Wrath',
        body: [
          'John Steinbeck published The Grapes of Wrath in 1939. It follows the Joad family, driven off their Oklahoma land, on the long road to California.[^nd3-2] A film followed in 1940.[^nd3-1]',
          'The book shows hunger, abuse and the power of large growers, and it argues that the poor survive by standing together. Some readers praised it as truthful, while others attacked it as unfair. A novel is not a record of one real family, but it shows what many Americans feared and felt.',
        ],
        checkId: 'nd3-q4',
      },
      {
        id: 'photo',
        imageId: 'lange',
        kicker: '1936',
        headline: 'Seeing suffering',
        body: [
          'A federal agency, the Farm Security Administration, hired photographers to record rural poverty. In 1936, at a camp in Nipomo, California, Dorothea Lange photographed a tired mother with her children.[^nd3-2]',
          'The picture, known as Migrant Mother, became one of the most famous images of the century.[^nd3-2] It helped city readers feel for people they would never meet and built support for aid. The photograph was made for a purpose. A historian asks what the photographer chose to show and what was left outside the frame.',
        ],
        checkId: 'nd3-q5',
      },
      {
        id: 'artists',
        imageId: 'wpa-mural',
        kicker: 'Federal Project One',
        headline: 'Paid to create',
        body: [
          'The government put artists to work too. A program under the Works Progress Administration, called Federal Project Number One, employed about forty thousand people in theater, art, music and writing.[^nd3-3]',
          'They painted murals in post offices and schools, staged plays, gave concerts and wrote guidebooks. Writers also collected oral histories, including the memories of formerly enslaved people.[^nd3-3] Critics called some of the work wasteful or too political. Much of it survives and remains a rich source on the time.',
        ],
        checkId: 'nd3-q6',
      },
    ],
    debate: {
      question: 'Did Depression culture help people escape or face reality?',
      agreed: 'It did both.[^nd3-1] [^nd3-2]',
      positions: [
        { label: 'Escape', claim: 'Films offered relief.', evidence: ['Tickets were cheap.[^nd3-1]', 'Audiences returned.[^nd3-1]'] },
        { label: 'Face', claim: 'Art showed hardship.', evidence: ['Steinbeck told of migrants.[^nd3-2]', 'Lange photographed them.[^nd3-2]'] },
      ],
    },
    evidence: ['ND03', 'ND04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Lange photographs a migrant mother', date: '1936' },
            { label: 'The Grapes of Wrath is published', date: '1939' },
            { label: 'Capra releases Mr. Smith Goes to Washington', date: 'late 1939' },
            { label: 'The film of The Grapes of Wrath appears', date: '1940' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why were photographs powerful?',
          starters: ['A photo', 'People', 'So'],
          checklist: ['Mentions a real person or scene', 'Mentions effect on viewers'],
          model: 'A photo showed a real face. People could not look away easily. So it built support for help.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the government pay artists?',
          starters: ['Artists', 'The program', 'So'],
          checklist: ['Mentions jobs', 'Mentions public works of art'],
          model: 'Artists were out of work too. The program paid them. So the public got new art.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'ND04',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'nd3-s1',
              question: 'The authors present film as',
              options: [
                'a source of hope',
                'a threat to the safety of every home',
                'a tool used only to sell farm goods',
                'a way to hide news from foreign states',
              ],
              correctIndex: 0,
              rationale: 'Films offered hope.',
            },
            {
              id: 'nd3-s2',
              question: 'One sign of wide appeal was that',
              options: [
                'ticket sales bounced back',
                'theaters were closed by a federal order',
                'no one under thirty was allowed inside',
                'films were shown without any payment',
              ],
              correctIndex: 0,
              rationale: 'Sales recovered.',
            },
            {
              id: 'nd3-s3',
              question: 'A later film of the era stressed',
              options: [
                'the joys of life among the very rich',
                'ordinary people against power',
                'the glory of a war in a distant land',
                'the rules for buying stock on margin',
              ],
              correctIndex: 1,
              rationale: 'Capra’s theme.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'ND03',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the theme.', model: 'Concern for the community over the individual.' },
            { label: 'b', prompt: 'Briefly explain ONE work that fits.', model: 'Capra’s films or The Grapes of Wrath.' },
            { label: 'c', prompt: 'Briefly explain ONE federal role in culture.', model: 'The arts project paid artists to work.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Depression changed American culture.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'The 1920s media.' },
            { label: 'Change', hint: 'Community themes, public art.' },
            { label: 'Continuity', hint: 'Movies and stars endured.' },
            { label: 'Complexity', hint: 'Escape and witness.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Screens offered hope while writers and photographers showed pain.[^nd3-1] [^nd3-2]', 'The government became a sponsor of art.[^nd3-3]'],
    keyEvents: [
      { date: '1936', title: 'Photo', detail: 'Migrant Mother.' },
      { date: '1939', title: 'Novel', detail: 'Steinbeck’s book.' },
      { date: '1939', title: 'Film', detail: 'Capra’s Mr. Smith.' },
      { date: '1940', title: 'Movie', detail: 'The Grapes of Wrath.' },
    ],
  },
  washington: {
    keyActors: ['Filmmakers'],
    strategicObjective: 'Draw audiences in hard times.',
    underlyingAssumptions: ['Hope and humor sell.[^nd3-1]'],
    internalDebates: ['Whether to raise hard themes.[^nd3-1]'],
    homeFrontConstraints: ['Lost income early on.[^nd3-1]'],
  },
  hanoi: {
    keyActors: ['Federal artists'],
    strategicObjective: 'Earn a living and record America.',
    underlyingAssumptions: ['Art is real work.[^nd3-3]'],
    internalDebates: ['What to portray.[^nd3-3]'],
    homeFrontConstraints: ['Limited funds.[^nd3-3]'],
  },
  causalChain: {
    decision: { actor: 'The government', action: 'It hired artists.', date: '1935' },
    assumption: { premise: 'Art would stop during hard times.', blindSpot: 'New public art would appear.' },
    result: { immediate: 'Murals and plays spread.', counterAction: 'People saw their own lives.' },
    unintendedConsequence: 'Support for the New Deal grew.',
    nextDecision: 'What had Hoover done?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the president respond?', framing: 'Hoover trusted voluntary action.' },
  citations: ['ND03', 'ND04', 'nd3-1', 'nd3-2', 'nd3-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
