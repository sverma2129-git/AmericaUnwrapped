import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-mass-culture',
  number: 2,
  timeframe: '1920–1929',
  leadImageId: 'lindbergh',
  title: 'Screens, radios and stars',
  subtitle: 'Movie palaces, national broadcasts, sports heroes and a flight to Paris',
  summary: 'Movies and radio gave people across the country the same shows and stars. Sports figures became national names. Charles Lindbergh flew alone to Paris in 1927.',
  layout: 'layered',
  sideLabels: ['One culture', 'Local ways'],
  story: {
    objectives: {
      ah1: ['Explain the reach of movies', 'Explain the effect of radio', 'Explain why heroes mattered'],
      apush: ['Explain the growth of mass media (Topic 7.8)', 'Explain national culture (Topic 7.8)', 'Explain stereotypes in media (Topic 7.8)'],
    },
    beats: [
      {
        id: 'movies',
        imageId: 'movie-palace',
        kicker: 'Saturday night',
        headline: 'The movie palace',
        body: [
          'In the 1920s people across the country began to enjoy the same shows at the same time. Films led the way. Theaters grew from small halls into grand movie palaces with soft seats and ornate ceilings.[^tw2-1]',
          'By 1929, ninety million tickets sold each week.[^tw2-1] A farm town and a big city could watch the same stars. Films spread fashions, slang and ideas about romance. Some parents and church groups worried about their effect.',
        ],
        checkId: 'tw2-q1',
      },
      {
        id: 'talkies',
        imageId: 'chaplin',
        kicker: '1927',
        headline: 'Films speak',
        body: [
          'Early films had no recorded speech. Music played in the theater, and words appeared on the screen. That let stars such as Charlie Chaplin be understood by people of every language.[^tw2-1]',
          'In 1927 The Jazz Singer added sound.[^tw2-1] Audiences loved it, and within a few years silent films had nearly vanished. Studios in Hollywood grew richer and more powerful. Racist forms of entertainment from earlier stage shows carried over into the new mass culture.',
        ],
        checkId: 'tw2-q2',
      },
      {
        id: 'radio',
        imageId: 'radio-family',
        kicker: 'In the parlor',
        headline: 'Radio',
        body: [
          'Radio brought the new culture into the home. The first stations went on the air around 1920, and soon there were hundreds. Textbook authors write that “radio created and pumped out American culture.”[^TW03]',
          'Families gathered to hear news, ball games, music, serial stories and speeches, all paid for by advertising.[^tw2-1] People who never left their county could hear a president or a band from a distant city. Jazz, born among Black musicians, reached new listeners. Local habits and accents began to share space with a national voice.',
        ],
        visual: { kind: 'quote', citationId: 'TW03' },
        checkId: 'tw2-q3',
      },
      {
        id: 'stereotype',
        kicker: 'A warning',
        headline: 'What the air carried',
        body: [
          'Mass culture could spread prejudice as well as pleasure. One hit show, Amos n Andy, used racist stereotypes of Black people.[^tw2-1]',
          'The show drew on the old minstrel stage, which mocked Black speech and manners. Millions of listeners tuned in. Some Black Americans enjoyed parts of the show, while others protested that it taught the public to see them as foolish. When you study a popular work, ask who made it, who it showed and who had no chance to answer.',
        ],
        checkId: 'tw2-q4',
      },
      {
        id: 'sports',
        imageId: 'babe-ruth',
        kicker: 'Heroes',
        headline: 'Sports stars',
        body: [
          'Radio, newspapers and newsreels turned athletes into national heroes. Babe Ruth hit sixty home runs in 1927, a mark that stood for decades. Crowds flocked to see him play for the New York Yankees.[^tw2-1]',
          'Gertrude Ederle swam the English Channel in 1926, the first woman to do so.[^tw2-1] Her feat was cheered as proof of what the new woman could do. Boxing, college football and golf drew huge followings too. Sport became big business, with stars who sold products as well as tickets.',
        ],
        checkId: 'tw2-q5',
      },
      {
        id: 'flight',
        imageId: 'lindbergh',
        kicker: 'May 1927',
        headline: 'To Paris alone',
        body: [
          'The greatest hero of all was a young mail pilot. On May 20, 1927, Charles Lindbergh took off from New York in a small single engine plane. He landed in Paris the next day, after about thirty three hours alone and without a stop.[^tw2-2]',
          'Textbook authors write that while others ruled sports, “only Charles Lindbergh conquered the sky.”[^TW04] Huge crowds greeted him on both sides of the ocean. After a brutal war and in a time of scandals, many people longed for a hero who seemed modest and brave. His flight also joined courage to modern machines.[^tw2-2]',
        ],
        visual: { kind: 'quote', citationId: 'TW04' },
        checkId: 'tw2-q6',
      },
    ],
    debate: {
      question: 'Did mass media unite Americans or flatten them?',
      agreed: 'Radio and film gave people shared experiences.[^tw2-1]',
      positions: [
        { label: 'United', claim: 'A common culture grew.', evidence: ['Millions saw the same films.[^tw2-1]', 'Heroes were shared.[^tw2-2]'] },
        {
          label: 'Flattened',
          claim: 'Variety and dignity could be lost.',
          evidence: ['Regional difference faded.[^tw2-1]', 'Stereotypes spread.[^tw2-1]'],
        },
      ],
    },
    evidence: ['TW03', 'TW04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Radio spreads into homes', date: 'early 1920s' },
            { label: 'Ederle swims the Channel', date: '1926' },
            { label: 'Lindbergh flies to Paris', date: 'May 1927' },
            { label: 'Movie crowds reach ninety million a week', date: '1929' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did radio change daily life?',
          starters: ['Radio', 'Families', 'This'],
          checklist: ['Mentions shared shows', 'Mentions reach'],
          model: 'Radio reached homes across the land. Families heard the same shows. This built a shared culture.',
        },
        {
          kind: 'explain',
          prompt: 'Why did people want heroes?',
          starters: ['After', 'They', 'So'],
          checklist: ['Mentions the war or change', 'Mentions a hero'],
          model: 'After the war many felt doubt. They wanted people who stood out. So Lindbergh and Ruth became idols.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW03',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'tw2-s1',
              question: 'The authors are describing',
              options: ['the spread of a mass culture', 'the decline of all advertising', 'a ban on national programs', 'the rise of the telegraph'],
              correctIndex: 0,
              rationale: 'They focus on reach.',
            },
            {
              id: 'tw2-s2',
              question: 'A likely effect was',
              options: [
                'a sudden end to all popular music and songs',
                'fewer homes with electricity',
                'less interest in sports',
                'fading of some regional differences',
              ],
              correctIndex: 3,
              rationale: 'Shared media smooth differences.',
            },
            {
              id: 'tw2-s3',
              question: 'An earlier force with a similar effect was',
              options: ['the closing of the western frontier line', 'national newspapers carried by rail', 'the Teller Amendment', 'the draft of 1917'],
              correctIndex: 1,
              rationale: 'Print and rail linked people.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW04',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Lindbergh did.', model: 'Flew alone and nonstop from New York to Paris.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason he became a hero.',
              model: 'His feat showed daring and new technology, and media spread the news.',
            },
            { label: 'c', prompt: 'Briefly explain ONE other form of mass culture.', model: 'Movies, radio or sports.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which mass media created a national culture in the 1920s.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how national it became.' },
            { label: 'Context', hint: 'Local life before.' },
            { label: 'Media', hint: 'Film, radio, sports.' },
            { label: 'Limits', hint: 'Race, region, class.' },
            { label: 'Complexity', hint: 'Weigh together.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['New machines let strangers share the same songs and heroes.[^tw2-1]', 'Some of what spread was ugly.[^tw2-1]'],
    keyEvents: [
      { date: '1926', title: 'Channel', detail: 'Ederle swims it.' },
      { date: '1927', title: 'Talkie', detail: 'The Jazz Singer.' },
      { date: '1927', title: 'Flight', detail: 'Lindbergh lands in Paris.' },
      { date: '1929', title: 'Movies', detail: 'Ninety million a week.' },
    ],
  },
  washington: {
    keyActors: ['Broadcasters'],
    strategicObjective: 'Win listeners for advertisers.',
    underlyingAssumptions: ['Wide appeal pays.[^tw2-1]'],
    internalDebates: ['What to air.[^tw2-1]'],
    homeFrontConstraints: ['Fear of offending.[^tw2-1]'],
  },
  hanoi: {
    keyActors: ['Black Americans'],
    strategicObjective: 'Be shown fairly.',
    underlyingAssumptions: ['Stereotypes harm.[^tw2-1]'],
    internalDebates: ['How to answer.[^tw2-1]'],
    homeFrontConstraints: ['Little control of the air.[^tw2-1]'],
  },
  causalChain: {
    decision: { actor: 'Radio stations', action: 'They broadcast to millions.', date: '1920s' },
    assumption: { premise: 'Each region would keep its own culture.', blindSpot: 'A shared culture would grow.' },
    result: { immediate: 'Homes tuned in.', counterAction: 'Stars became national.' },
    unintendedConsequence: 'Tastes grew more alike.',
    nextDecision: 'How did young people live?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did the young want?', framing: 'Some challenged the old rules.' },
  citations: ['TW03', 'TW04', 'tw2-1', 'tw2-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
