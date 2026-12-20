import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-voting',
  number: 3,
  timeframe: '1964–1965',
  leadImageId: 'signing',
  title: 'Laws for equality and the vote',
  subtitle: 'The Civil Rights Act, Freedom Summer, Selma and the Voting Rights Act',
  summary: 'A 1964 law banned discrimination in public places and jobs. Activists faced violence in Mississippi. In 1965 a new law protected the vote.',
  layout: 'layered',
  sideLabels: ['Protest', 'Law'],
  story: {
    objectives: {
      ah1: ['Explain the Civil Rights Act', 'Explain the fight for the vote', 'Explain the Voting Rights Act'],
      apush: [
        'Explain federal civil rights laws (Topic 8.10)',
        'Explain the struggle for the vote (Topic 8.10)',
        'Analyze a primary source (Topic 8.10)',
      ],
    },
    beats: [
      {
        id: 'act',
        imageId: 'signing',
        kicker: 'July 1964',
        headline: 'A landmark law',
        body: [
          'Kennedy had sent Congress a civil rights bill, and Johnson made it his own. Southern senators tried to talk it to death with a long filibuster, but supporters from both parties broke it.',
          'The Civil Rights Act of 1964 was broad.[^sx3-1] One part said that “No person in the United States shall, on the ground of race, color, or national origin, be excluded from participation in” programs that received federal money.[^SX05] [^sx3-1] The threat of losing that money gave the government a powerful tool against segregated schools and hospitals.',
        ],
        visual: { kind: 'quote', citationId: 'SX05' },
        checkId: 'sx3-q1',
      },
      {
        id: 'jobs',
        kicker: 'Scope',
        headline: 'Jobs and places',
        body: [
          'The law also banned discrimination in public places, such as hotels, restaurants and theaters, and in hiring. It set up the Equal Employment Opportunity Commission to hear complaints.[^sx3-1]',
          'The job section banned bias because of sex as well as race. That gave women a new legal weapon, though officials were at first slow to use it. The signs that said whites only began to come down. The act did not by itself protect the right to vote, so that fight went on.',
        ],
        checkId: 'sx3-q2',
      },
      {
        id: 'summer',
        kicker: 'Summer 1964',
        headline: 'Freedom Summer',
        body: [
          'In much of the Deep South, Black citizens were kept from voting by tests, taxes, threats and violence. In 1964 civil rights groups organized Freedom Summer in Mississippi.',
          'Volunteers, many of them white college students, came to sign up Black voters and to run schools.[^sx3-2] Early in the summer three workers, James Chaney, Michael Schwerner and Andrew Goodman, were killed.[^sx3-2] Their deaths drew national attention, in part because two of the men were white. Local Black residents had faced such danger for years with far less notice.',
        ],
        checkId: 'sx3-q3',
      },
      {
        id: 'hamer',
        kicker: 'A voice',
        headline: 'Hamer',
        body: [
          'Fannie Lou Hamer was a sharecropper who had been beaten for trying to vote. She helped form the Mississippi Freedom Democratic Party, open to all races.',
          'In 1964 it asked to be seated at the Democratic convention in place of the all white state delegation. Hamer told the party, “I question America.”[^SX03] [^sx3-3] Johnson, fearing the loss of southern votes, offered only a small compromise. The group refused it. Many activists came away doubting that white liberals could be relied on, a doubt that fed later calls for Black Power.',
        ],
        visual: { kind: 'quote', citationId: 'SX03' },
        checkId: 'sx3-q4',
      },
      {
        id: 'selma',
        imageId: 'selma',
        kicker: '1965',
        headline: 'Selma',
        body: [
          'In early 1965 activists pressed for voting rights in Selma, Alabama. On March 7, marchers crossing a bridge toward the state capital were attacked by troopers with clubs and tear gas. Television showed the nation what happened.',
          'After the violence in Selma, Johnson spoke to American lawmakers. He called for a voting bill and said “it is all of us, who must overcome the crippling legacy of bigotry and injustice.”[^SX04] [^sx3-4] He ended with the words of the movement’s anthem. Under federal protection the march then went on to Montgomery.',
        ],
        visual: { kind: 'quote', citationId: 'SX04' },
        checkId: 'sx3-q5',
      },
      {
        id: 'vote',
        kicker: 'August 1965',
        headline: 'Voting Rights Act',
        body: [
          'Congress passed the Voting Rights Act in August 1965. It outlawed literacy tests and allowed federal officials to register voters where discrimination had been worst.[^sx3-1] The Twenty-Fourth Amendment had already banned poll taxes in federal elections.[^sx3-1]',
          'The effect was large and quick. A quarter of a million Black Americans registered.[^sx3-1] Over time, Black voters elected many more officials and changed southern politics. It was one of the clearest victories of the movement. It did not end poverty or unequal treatment, which now moved to the center of the struggle.',
        ],
        checkId: 'sx3-q6',
      },
    ],
    debate: {
      question: 'Did the laws finish the job?',
      agreed: 'They ended legal barriers but not all inequality.[^sx3-1]',
      positions: [
        {
          label: 'Major change',
          claim: 'Law now protected rights.',
          evidence: ['Bias was banned in many places.[^sx3-1]', 'Registration rose.[^sx3-1]'],
        },
        {
          label: 'Not enough',
          claim: 'Violence and poverty remained.',
          evidence: ['Workers were killed.[^sx3-2]', 'Hamer’s group was not seated.[^sx3-3]'],
        },
      ],
    },
    evidence: ['SX05', 'SX04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Civil Rights Act passes', date: 'July 1964' },
            { label: 'Hamer testifies', date: 'August 1964' },
            { label: 'Johnson addresses Congress', date: 'March 1965' },
            { label: 'The Voting Rights Act passes', date: 'August 1965' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the voting law help?',
          starters: ['It', 'Then', 'So'],
          checklist: ['Mentions tests', 'Mentions registration'],
          model: 'It banned literacy tests. Then many people registered. So power shifted.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Selma matter?',
          starters: ['The violence', 'Johnson', 'So'],
          checklist: ['Mentions violence', 'Mentions Congress'],
          model: 'The violence shocked the nation. Johnson asked Congress to act. So a law followed.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX04',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'sx3-s1',
              question: 'The speaker says the problem belongs to',
              options: ['the whole nation', 'only the southern states', 'only the federal courts', 'only Black voters themselves'],
              correctIndex: 0,
              rationale: 'All of us.',
            },
            {
              id: 'sx3-s2',
              question: 'The speech asked Congress for',
              options: ['a voting rights law', 'a new tax on farm goods', 'a plan for a space station', 'a ban on foreign travel'],
              correctIndex: 0,
              rationale: 'Vote.',
            },
            {
              id: 'sx3-s3',
              question: 'An event that prompted it was',
              options: ['the Bay of Pigs landing', 'violence in Selma', 'the launch of Sputnik', 'the Berlin airlift'],
              correctIndex: 1,
              rationale: 'Selma.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX05',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the rule.', model: 'No exclusion by race in funded programs.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of the law.', model: 'Protest, marches and attention.' },
            { label: 'c', prompt: 'Briefly explain ONE later law.', model: 'The Voting Rights Act of 1965.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which federal laws of 1964 and 1965 changed American society.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how deep.' },
            { label: 'Context', hint: 'Segregation.' },
            { label: 'Change', hint: 'Rights and vote.' },
            { label: 'Continuity', hint: 'Violence and poverty.' },
            { label: 'Complexity', hint: 'Weigh both.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Protest and tragedy built pressure for law.[^sx3-2]', 'Two laws reshaped public life.[^sx3-1]'],
    keyEvents: [
      { date: '1964', title: 'Act', detail: 'Bias banned.' },
      { date: '1964', title: 'Summer', detail: 'Voter drive.' },
      { date: '1965', title: 'Selma', detail: 'Violence.' },
      { date: '1965', title: 'Vote', detail: 'New law.' },
    ],
  },
  washington: {
    keyActors: ['Fannie Lou Hamer'],
    strategicObjective: 'Win seats and the vote.',
    underlyingAssumptions: ['We have a right to be seated.[^sx3-3]'],
    internalDebates: ['Whether to speak out.[^sx3-3]'],
    homeFrontConstraints: ['Party leaders.[^sx3-3]'],
  },
  hanoi: {
    keyActors: ['Lyndon Johnson'],
    strategicObjective: 'Pass a voting law.',
    underlyingAssumptions: ['This is the nation’s cause.[^sx3-4]'],
    internalDebates: ['How fast to act.[^sx3-4]'],
    homeFrontConstraints: ['Southern opposition.[^sx3-1]'],
  },
  causalChain: {
    decision: { actor: 'Activists', action: 'They marched and registered.', date: '1964–1965' },
    assumption: { premise: 'Barriers would stay.', blindSpot: 'They would fall.' },
    result: { immediate: 'Violence drew notice.', counterAction: 'Johnson asked for a law.' },
    unintendedConsequence: 'The vote grew.',
    nextDecision: 'What else did Johnson build?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What was the Great Society?', framing: 'A wide set of programs against poverty.' },
  citations: ['SX05', 'SX03', 'SX04', 'sx3-1', 'sx3-2', 'sx3-3', 'sx3-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
