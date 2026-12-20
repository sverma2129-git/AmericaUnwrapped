import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'sixties-marches',
  number: 2,
  timeframe: '1960–1963',
  leadImageId: 'march',
  title: 'Sit-ins, rides and marches',
  subtitle: 'Lunch counters, buses, Birmingham and the March on Washington',
  summary: 'Students sat at white-only counters. Riders tested bus rules. In 1963 Birmingham and a huge march pressed leaders to act.',
  layout: 'layered',
  sideLabels: ['Patience', 'Urgency'],
  story: {
    objectives: {
      ah1: ['Explain direct action', 'Explain the freedom rides', 'Explain the March on Washington'],
      apush: ['Explain civil rights strategies (Topic 8.10)', 'Explain grassroots activism (Topic 8.10)', 'Explain federal response (Topic 8.10)'],
    },
    beats: [
      {
        id: 'sitin',
        imageId: 'sit-in',
        kicker: 'February 1960',
        headline: 'A counter',
        body: ['On February 1, 1960, four students from North Carolina Agricultural and Technical College sat down at the lunch counter in the Greensboro Woolworth’s. The counter served only white customers, and the staff refused them, as the students knew they would. They had picked Woolworth’s because it was a national chain that bad publicity could hurt. More students joined over the next few days, while some white people taunted them and poured sugar and ketchup on their heads.[^sx2-1]'],
        checkId: 'sx2-q1',
      },
      {
        id: 'power',
        kicker: 'The goal',
        headline: 'More than food',
        body: ['The sit-in lasted six months and succeeded, and within two months the tactic had spread to fifty-four cities in nine states. Ella Baker, a longtime organizer, said “the students at Woolworth’s wanted more than a hamburger.” She saw that they wanted power. She also wanted ordinary people to lead, and not to wait for experts. With her help, students formed a new group in April 1960. It was called SNCC, short for Student Nonviolent Coordinating Committee.[^SX12] [^sx2-1]'],
        visual: { kind: 'quote', citationId: 'SX12' },
        checkId: 'sx2-q2',
      },
      {
        id: 'rides',
        imageId: 'freedom-riders',
        kicker: '1961',
        headline: 'Freedom Rides',
        body: ['The Supreme Court had already banned segregation on buses that crossed state lines, but southern stations still had separate waiting rooms. In May 1961, Black and white volunteers left Washington by bus to see whether the ruling would be enforced. A mob beat John Lewis in Rock Hill, South Carolina. One bus was firebombed near Anniston, Alabama, and Klansmen attacked riders in Birmingham. In Jackson, Mississippi, police arrested those who tried to use the white waiting room.[^sx2-1]'],
        checkId: 'sx2-q3',
      },
      {
        id: 'birmingham',
        kicker: '1963',
        headline: 'Birmingham',
        body: ['In April 1963, King’s group, the Southern Christian Leadership Conference, began a campaign in Birmingham against segregation and unfair hiring. Police turned fire hoses and dogs on peaceful protesters, including children, and people around the world saw it. King was arrested. When white ministers asked him to be patient, he answered in a letter written in jail that Black Americans had waited more than three hundred years for their rights.[^sx2-1]'],
        checkId: 'sx2-q4',
      },
      {
        id: 'pressure',
        kicker: 'The aim',
        headline: 'Press the president',
        body: ['By 1963 many activists were tired of slow progress. It was one hundred years since the Emancipation Proclamation, and some took up a slogan about being free by 1963. Organizers planned a mass gathering in the capital to press President Kennedy to act on his promises about civil rights. Its full name, the March on Washington for Jobs and Freedom, shows that they wanted work as well as equal treatment.[^sx2-1]'],
        checkId: 'sx2-q5',
      },
      {
        id: 'march',
        imageId: 'march',
        kicker: 'August 1963',
        headline: 'The march',
        body: ['In August 1963 a huge crowd filled the space in front of the Lincoln Memorial and spread along the National Mall. King gave a famous speech in which he called for an end to racial injustice. The march was a high point for the movement and showed that its goals had wide support. White violence in the South did not stop, and some activists later turned away from nonviolence.[^sx2-1]'],
        checkId: 'sx2-q6',
      },
    ],
    debate: {
      question: 'Was direct action better than lawsuits?',
      agreed: 'Both worked together.[^sx2-1]',
      positions: [
        { label: 'Direct action', claim: 'It forced leaders to notice.', evidence: ['Sit-ins spread.[^sx2-1]', 'Marches drew crowds.[^sx2-1]'] },
        {
          label: 'Courts',
          claim: 'Law gave a base to stand on.',
          evidence: ['Riders tested a ruling.[^sx2-1]', 'Earlier cases cleared the way.[^sx2-1]'],
        },
      ],
    },
    evidence: ['SX12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Students sit in at Greensboro', date: '1960' },
            { label: 'Freedom Riders head south', date: '1961' },
            { label: 'Protests fill Birmingham', date: '1963' },
            { label: 'The March on Washington occurs', date: 'August 1963' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did students choose a chain store?',
          starters: ['It', 'Bad', 'So'],
          checklist: ['Mentions publicity', 'Mentions national chain'],
          model: 'It was a national chain. Bad press could hurt it. So they picked it.',
        },
        {
          kind: 'explain',
          prompt: 'How did marches press leaders?',
          starters: ['Crowds', 'Leaders', 'So'],
          checklist: ['Mentions attention', 'Mentions Kennedy'],
          model: 'Crowds drew cameras. Leaders had to respond. So the pressure grew.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'SX12',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'sx2-s1',
              question: 'The phrase suggests the protest was about',
              options: ['power and dignity', 'the price of food', 'the quality of service', 'a change in the menu'],
              correctIndex: 0,
              rationale: 'Power.',
            },
            {
              id: 'sx2-s2',
              question: 'The group that grew from such actions was',
              options: [
                'a private club for the owners of large chain stores',
                'a board of southern governors',
                'a union of bus company drivers',
                'a student committee for nonviolence',
              ],
              correctIndex: 3,
              rationale: 'SNCC.',
            },
            {
              id: 'sx2-s3',
              question: 'A later law that answered such protest was',
              options: ['the first of the Neutrality Acts passed in 1935', 'the Civil Rights Act of 1964', 'the Highway Act of 1956', 'the Taft-Hartley Act'],
              correctIndex: 1,
              rationale: '1964.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'SX12',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the writer means.', model: 'The protest sought power, not just service.' },
            { label: 'b', prompt: 'Briefly explain ONE later tactic.', model: 'Freedom rides or marches.' },
            { label: 'c', prompt: 'Briefly explain ONE response by leaders.', model: 'Attention from Kennedy and later new laws.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which nonviolent protest changed American politics from 1960 to 1963.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'Brown and Montgomery.' },
            { label: 'Tactics', hint: 'Sit-ins and rides.' },
            { label: 'Result', hint: 'Pressure and laws.' },
            { label: 'Complexity', hint: 'Weigh violence.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Young people pushed the movement faster.[^sx2-1]', 'Their actions made leaders respond.[^sx2-1]'],
    keyEvents: [
      { date: '1960', title: 'Sit-ins', detail: 'Greensboro.' },
      { date: '1961', title: 'Rides', detail: 'Buses south.' },
      { date: '1963', title: 'Birmingham', detail: 'Protests.' },
      { date: '1963', title: 'March', detail: 'Washington.' },
    ],
  },
  washington: {
    keyActors: ['Students'],
    strategicObjective: 'Act now.',
    underlyingAssumptions: ['Waiting has failed.[^sx2-1]'],
    internalDebates: ['Whether to risk arrest.[^sx2-1]'],
    homeFrontConstraints: ['Violence and jail.[^sx2-1]'],
  },
  hanoi: {
    keyActors: ['President Kennedy'],
    strategicObjective: 'Move with care.',
    underlyingAssumptions: ['Support in Congress matters.[^sx2-1]'],
    internalDebates: ['When to act.[^sx2-1]'],
    homeFrontConstraints: ['Southern resistance.[^sx2-1]'],
  },
  causalChain: {
    decision: { actor: 'Students', action: 'They sat in.', date: '1960' },
    assumption: { premise: 'Change would be slow.', blindSpot: 'It would speed up.' },
    result: { immediate: 'Sit-ins spread.', counterAction: 'Rides and marches followed.' },
    unintendedConsequence: 'Laws came next.',
    nextDecision: 'What did the laws do?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did protest become law?', framing: 'The acts of 1964 and 1965.' },
  citations: ['SX12', 'sx2-1'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
