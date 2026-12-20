import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-backlash',
  number: 7,
  timeframe: '1968–1972',
  leadImageId: 'nixon',
  title: 'Counterculture and a turn to the right',
  subtitle: 'Hippies, Woodstock, the 1968 election and the silent majority',
  summary: 'Some young people rejected old ways and gathered at Woodstock. Many voters wanted order. Nixon won in 1968 by appealing to them.',
  layout: 'layered',
  sideLabels: ['New ways', 'Old order'],
  story: {
    objectives: {
      ah1: ['Explain the counterculture', 'Explain the 1968 campaign', 'Explain the silent majority'],
      apush: ['Explain the counterculture (Topic 8.13)', 'Explain conservative reaction (Topic 8.14)', 'Explain the 1968 election (Topic 8.14)'],
    },
    beats: [
      {
        id: 'hippies',
        kicker: 'Late 1960s',
        headline: 'Dropping out',
        body: [
          'Some young people rejected politics as well as the values of their parents. These hippies “rejected the conventions of traditional society.”[^SX14] [^sx7-1]',
          'They wore long hair and bright clothes, experimented with drugs and new attitudes toward sex and praised peace and love. Some moved to farms to live as a group, called communes.[^sx7-1] Rock music was central to their world. This way of life is often called the counterculture. Its styles spread far beyond the small number who lived it fully.',
        ],
        visual: { kind: 'quote', citationId: 'SX14' },
        checkId: 'sx7-q1',
      },
      {
        id: 'woodstock',
        kicker: 'August 1969',
        headline: 'Woodstock',
        body: [
          'In August 1969 nearly 400,000 people came to a rock festival in New York known as Woodstock.[^sx7-1]',
          'Rain turned the fields to mud, and food ran short, but the crowd stayed largely peaceful. For many it showed that a generation could live by its own values. Critics saw drugs, disorder and contempt for work and country. The same event could stand for hope or for decline, depending on who was looking.',
        ],
        checkId: 'sx7-q2',
      },
      {
        id: 'chicago',
        imageId: 'chicago',
        kicker: '1968',
        headline: 'Chicago',
        body: [
          'In August 1968 the Democrats met in Chicago to choose a candidate. The party was bitterly split over Vietnam. Thousands of antiwar protesters came to the city.[^sx7-2]',
          'Outside the hall, police and protesters clashed, and officers beat demonstrators, reporters and bystanders in front of television cameras. Inside, delegates chose Vice President Hubert Humphrey, who was tied to Johnson’s war policy. Many viewers concluded that the Democrats could not keep order in their own house.',
        ],
        checkId: 'sx7-q3',
      },
      {
        id: 'silent',
        imageId: 'nixon',
        kicker: '1968',
        headline: 'Silent majority',
        body: [
          'Richard Nixon set out to win voters who were upset by riots, protests and rapid change. He called them the silent majority.[^sx7-2]',
          'He used the phrase most famously in a 1969 speech on Vietnam. He said he meant to speak for such people, “to acknowledge their belief that their voices were seldom heard.”[^SX13] [^sx7-2] His appeal reached many blue collar workers who had long voted Democratic. It praised hard work, law and order and patriotism.',
        ],
        visual: { kind: 'quote', citationId: 'SX13' },
        checkId: 'sx7-q4',
      },
      {
        id: 'south',
        kicker: '1968',
        headline: 'Southern strategy',
        body: [
          'Race was part of the new politics. Many white southerners were angry at the Democrats for passing civil rights laws.',
          'Nixon appealed to them in what is called the southern strategy.[^sx7-2] He did not defend segregation openly. He spoke of law and order, opposed busing to integrate schools and promised judges who would not stretch the law. George Wallace, a third party candidate, competed for the same voters in 1968. Over time the South moved toward the Republicans.',
        ],
        checkId: 'sx7-q5',
      },
      {
        id: 'win',
        kicker: '1968',
        headline: 'Victory',
        body: [
          'Nixon won the presidency in 1968. His support was strong in the growing suburbs, where many voters were tired of disorder and doubtful about new federal programs.[^sx7-2]',
          'He had promised to speak for people who did not march or protest, and to restore order. The result showed how the conflicts of the decade had broken up the coalition that elected Lyndon Johnson only four years earlier.[^sx7-2]',
        ],
        checkId: 'sx7-q6',
      },
    ],
    debate: {
      question: 'Was the backlash a reaction to disorder or to civil rights gains?',
      agreed: 'Both played a part.[^sx7-2]',
      positions: [
        {
          label: 'Disorder',
          claim: 'Riots and protest worried voters.',
          evidence: ['Protest hit Chicago.[^sx7-2]', 'Voters sought order.[^sx7-2]'],
        },
        {
          label: 'Race',
          claim: 'Some resented civil rights change.',
          evidence: ['A southern strategy was used.[^sx7-2]', 'White southerners shifted.[^sx7-2]'],
        },
      ],
    },
    evidence: ['SX14', 'SX13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Protests hit Chicago', date: 'August 1968' },
            { label: 'Nixon wins', date: 'November 1968' },
            { label: 'Woodstock is held', date: 'August 1969' },
            { label: 'Native activists occupy Alcatraz', date: 'November 1969' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Who was the silent majority?',
          starters: ['They', 'Many', 'So'],
          checklist: ['Mentions workers or suburbs', 'Mentions feeling ignored'],
          model: 'They were ordinary voters. Many felt unheard. So Nixon spoke to them.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the counterculture alarm some?',
          starters: ['It', 'Its', 'So'],
          checklist: ['Mentions norms', 'Mentions drugs or dress'],
          model: 'It rejected old rules. Its styles shocked elders. So many wanted order.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX13',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'sx7-s1',
              question: 'The authors describe a group that felt',
              options: ['honored by everyone', 'ignored', 'eager to protest', 'ready to leave the country'],
              correctIndex: 1,
              rationale: 'Unheard.',
            },
            {
              id: 'sx7-s2',
              question: 'The politician who courted them was',
              options: ['Lyndon Johnson', 'Richard Nixon', 'Robert Kennedy', 'Eugene McCarthy'],
              correctIndex: 1,
              rationale: 'Nixon.',
            },
            {
              id: 'sx7-s3',
              question: 'One cause of their concern was',
              options: ['a lack of television', 'the end of highways', 'a ban on cars', 'protest and unrest'],
              correctIndex: 3,
              rationale: 'Unrest.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX14',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the behavior.', model: 'Rejecting usual dress, work and family norms.' },
            { label: 'b', prompt: 'Briefly explain ONE reaction.', model: 'Voters sought order.' },
            { label: 'c', prompt: 'Briefly explain ONE political effect.', model: 'Nixon’s victory in 1968.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which 1968 marked a turning point in American politics.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how sharp.' },
            { label: 'Context', hint: 'New Deal coalition.' },
            { label: 'Change', hint: 'Suburbs and South.' },
            { label: 'Continuity', hint: 'Cold War policy.' },
            { label: 'Complexity', hint: 'Weigh race and order.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A youth culture challenged old ways.[^sx7-1]', 'Many voters answered by choosing order.[^sx7-2]'],
    keyEvents: [
      { date: '1968', title: 'Chicago', detail: 'Clashes.' },
      { date: '1968', title: 'Nixon', detail: 'Elected.' },
      { date: '1969', title: 'Woodstock', detail: 'Festival.' },
      { date: '1969', title: 'Apollo', detail: 'Era continues.' },
    ],
  },
  washington: {
    keyActors: ['Richard Nixon'],
    strategicObjective: 'Win voters who want order.',
    underlyingAssumptions: ['Many feel unheard.[^sx7-2]'],
    internalDebates: ['Whom to court.[^sx7-2]'],
    homeFrontConstraints: ['A divided party system.[^sx7-2]'],
  },
  hanoi: {
    keyActors: ['Young hippies'],
    strategicObjective: 'Live differently.',
    underlyingAssumptions: ['Old rules do not fit.[^sx7-1]'],
    internalDebates: ['How far to drop out.[^sx7-1]'],
    homeFrontConstraints: ['Social disapproval.[^sx7-1]'],
  },
  causalChain: {
    decision: { actor: 'Voters', action: 'They feared unrest.', date: '1968' },
    assumption: { premise: 'Liberal rule would continue.', blindSpot: 'A turn to the right would follow.' },
    result: { immediate: 'Nixon campaigned.', counterAction: 'He won.' },
    unintendedConsequence: 'Politics shifted.',
    nextDecision: 'What came in the 1970s?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened to trust in government after 1972?', framing: 'Watergate.' },
  citations: ['SX14', 'SX13', 'sx7-1', 'sx7-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
