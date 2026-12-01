import { HISTORY, historicalGrowth, type ForceRule } from '@/lib/desk';

/**
 * "The President's desk": four real decisions Lyndon Johnson faced.
 *
 * Writing rules for this file:
 * - `briefing`, `advice`, `johnson` and `then` are history. Each decision lists
 *   the records behind them in `sources`.
 * - `estimate` is our guess about a choice, and the page labels it that way.
 * - No quotation marks: everything here is in our own words.
 */

export interface DeskOption {
  id: string;
  label: string;
  detail: string;
  /** True for the road Johnson actually took. */
  johnson?: boolean;
  /** Our guess about what this choice might lead to. */
  estimate: string;
  forces: ForceRule[];
  /** This choice ends the simulation early. */
  ends?: boolean;
}

export interface DeskDecision {
  id: string;
  date: string;
  title: string;
  /** Registered photo shown across the top, with the part to keep in view when cropped. */
  photo: { imageId: string; focus: string };
  briefing: string[];
  advice: { from: string; says: string }[];
  question: string;
  options: DeskOption[];
  /** What Johnson did. */
  johnson: string;
  /** What followed in real history. */
  then: string;
  /** Share of Americans who told Gallup that sending troops was a mistake. */
  poll?: { when: string; mistake: number };
  sources: { label: string; url: string }[];
}

const FRUS = 'https://history.state.gov/historicaldocuments/frus1964-68';
const GALLUP = {
  label: 'Gallup, polls on whether sending troops was a mistake',
  url: 'https://news.gallup.com/vault/191828/gallup-vault-hawks-doves-vietnam.aspx',
};

export const DESK_DECISIONS: DeskDecision[] = [
  {
    id: 'bombing',
    date: 'February 1965',
    title: 'An attack at Pleiku',
    photo: { imageId: 'rolling-thunder-1966', focus: 'center 45%' },
    briefing: [
      'On February 7, the Viet Cong attack American positions at Pleiku, in the highlands of South Vietnam. Americans are dead and wounded.',
      'South Vietnam’s government is weak, and the Viet Cong are gaining ground. Congress gave you wide power to respond after the Gulf of Tonkin reports last August.',
    ],
    advice: [
      {
        from: 'McGeorge Bundy, your national security adviser',
        says: 'Hit North Vietnam, and keep hitting it as long as the Viet Cong attacks go on. One strike at a time will not change anything.',
      },
      {
        from: 'The case for caution',
        says: 'A bombing campaign is easy to start and hard to stop. If it fails, the next request will be for soldiers.',
      },
    ],
    question: 'What is your order?',
    options: [
      {
        id: 'bomb',
        label: 'Start steady bombing of the North',
        detail: 'A campaign with no set end date.',
        johnson: true,
        estimate: 'This follows history. The air bases used for bombing will need guards, and the first guards will be U.S. Marines.',
        forces: [],
      },
      {
        id: 'once',
        label: 'Strike back once, then stop',
        detail: 'Answer this attack and wait.',
        estimate: 'You might avoid a wider war for now. Our guess is that South Vietnam keeps losing ground, and the same choice returns within months.',
        forces: [],
      },
      {
        id: 'talk',
        label: 'Look for a way out through talks',
        detail: 'Hold your fire and seek a settlement.',
        estimate: 'North Vietnam had little reason to give up much while its side was gaining. A deal might have meant a communist role in the South, and critics at home would have called it surrender.',
        forces: [],
      },
    ],
    johnson: 'Johnson chose steady bombing. Operation Rolling Thunder began on March 2, 1965, and went on for more than three years.',
    then: 'U.S. Marines came ashore at Da Nang in March to guard an air base. By summer, commanders were asking for many more troops.',
    sources: [
      { label: 'Bundy’s memo to Johnson, February 7, 1965', url: `${FRUS}v02/d84` },
    ],
  },
  {
    id: 'troops',
    date: 'July 1965',
    title: 'The generals want an army',
    photo: { imageId: 'da-nang-1965', focus: 'center 28%' },
    briefing: [
      'About 75,000 Americans are in Vietnam or ordered there. South Vietnam is still losing.',
      'Your commanders say that without a much larger U.S. force, the South may fall.',
    ],
    advice: [
      {
        from: 'Robert McNamara, secretary of defense',
        says: 'Send a much larger force and call up the reserves. Without it, we are likely to lose.',
      },
      {
        from: 'George Ball, undersecretary of state',
        says: 'Cut our losses now. This would be a long, costly war, and the public will turn against it as the dead come home.',
      },
    ],
    question: 'How far will you go?',
    options: [
      {
        id: 'build',
        label: 'Send a large and growing force',
        detail: '125,000 now, with more as commanders ask.',
        johnson: true,
        estimate: 'This follows history. The war becomes an American war.',
        forces: [
          { year: 1965, troops: HISTORY[1965].troops },
          { year: 1966, troops: HISTORY[1966].troops },
        ],
      },
      {
        id: 'hold',
        label: 'Hold at about 75,000',
        detail: 'Defend key places and send no more.',
        estimate: 'Fewer Americans would likely die. Our guess is that South Vietnam’s position gets worse, and pressure to send more, or to leave, builds every month.',
        forces: [
          { year: 1965, troops: 75000 },
          { year: 1966, troops: 75000 },
        ],
      },
      {
        id: 'leave',
        label: 'Start bringing them home',
        detail: 'Take Ball’s advice.',
        estimate: 'Many American lives would likely be saved. Our guess is that South Vietnam falls or makes a deal within a few years. Historians disagree about what that would have meant for the rest of Asia, and for you at the next election.',
        forces: [
          { year: 1965, troops: 15000 },
          { year: 1966, troops: 0 },
        ],
        ends: true,
      },
    ],
    johnson: 'On July 28, Johnson announced that the force would rise from 75,000 to 125,000, with more to follow as needed. He raised the draft and did not call up the reserves.',
    then: 'By the end of 1966, about 385,000 Americans were in Vietnam. North Vietnam sent more of its own soldiers south.',
    poll: { when: 'Late August 1965', mistake: 24 },
    sources: [
      { label: 'Notes of the July 21, 1965, meeting with Ball and McNamara', url: `${FRUS}v03/d71` },
      { label: 'Johnson’s news conference, July 28, 1965', url: 'https://www.presidency.ucsb.edu/documents/the-presidents-news-conference-1038' },
      { label: 'Editorial note on Johnson’s July 28 announcement', url: `${FRUS}v03/d97` },
      GALLUP,
    ],
  },
  {
    id: 'more',
    date: 'Summer 1967',
    title: 'They ask again',
    photo: { imageId: 'lbj-cam-ranh-1966', focus: 'center 30%' },
    briefing: [
      'After two years of heavy fighting, commanders report progress, but North Vietnam keeps replacing its losses.',
      'General William Westmoreland and Admiral U. S. Grant Sharp have asked for about 200,000 more troops.',
    ],
    advice: [
      {
        from: 'General Westmoreland and Admiral Sharp',
        says: 'More troops and more air power will wear the enemy down faster.',
      },
      {
        from: 'Robert McNamara, who has changed his mind',
        says: 'Add no more than about 30,000 and cut back the bombing. Granting the full request would be a disaster.',
      },
    ],
    question: 'How many more will you send?',
    options: [
      {
        id: 'large',
        label: 'Approve a very large increase',
        detail: 'Give the commanders most of what they want.',
        estimate: 'You would probably have to call up the reserves. Our guess is that deaths rise on both sides, protests grow faster, and North Vietnam still finds ways to keep fighting.',
        forces: [{ year: 1967, growth: 560000 / HISTORY[1966].troops }],
      },
      {
        id: 'middle',
        label: 'Approve a smaller increase',
        detail: 'Give them part of it and set a ceiling.',
        johnson: true,
        estimate: 'This is Johnson’s middle road: neither the generals nor the doubters get what they asked for.',
        forces: [{ year: 1967, growth: historicalGrowth(1967) }],
      },
      {
        id: 'cap',
        label: 'Add only a little and cut back bombing',
        detail: 'Take McNamara’s advice.',
        estimate: 'Fewer Americans would likely die this year. Our guess is that the fighting stays stuck, with no clear way to win or to leave.',
        forces: [{ year: 1967, growth: 450000 / HISTORY[1966].troops }],
      },
    ],
    johnson: 'Johnson held the increase down. In July, officials settled on a ceiling of 525,000 troops.',
    then: 'About 486,000 Americans were in Vietnam at the end of 1967. In public, leaders said the war was going well.',
    poll: { when: 'July 1967', mistake: 41 },
    sources: [
      { label: 'McNamara’s draft memo to Johnson, May 19, 1967', url: `${FRUS}v05/d177` },
      { label: 'Editorial note on the 525,000 ceiling', url: `${FRUS}v05/d233` },
      GALLUP,
    ],
  },
  {
    id: 'tet',
    date: 'March 1968',
    title: 'After Tet',
    photo: { imageId: 'embassy-saigon-1968', focus: 'center 45%' },
    briefing: [
      'In late January, communist forces struck cities and bases across South Vietnam in the Tet Offensive. They took heavy losses, but Americans saw that the war was far from over.',
      'The military has put forward a request for about 206,000 more troops. It is an election year.',
    ],
    advice: [
      {
        from: 'The military request',
        says: 'The enemy has been hurt. With many more troops, we can strike while it is weak.',
      },
      {
        from: 'Clark Clifford, your new secretary of defense',
        says: 'Set limits. Stop much of the bombing and try to get talks started.',
      },
    ],
    question: 'What do you tell the country?',
    options: [
      {
        id: 'escalate',
        label: 'Send most of the new troops',
        detail: 'Call up reserves and press the attack.',
        estimate: 'Our guess is that deaths climb, opposition at home grows sharply, and your chance of winning your party’s support for another term shrinks.',
        forces: [{ year: 1968, growth: 1.25 }],
      },
      {
        id: 'limit',
        label: 'Send a few, limit bombing and offer talks',
        detail: 'Try to start ending the war.',
        johnson: true,
        estimate: 'This is the road Johnson took. Talks begin, but the fighting goes on.',
        forces: [{ year: 1968, growth: historicalGrowth(1968) }],
      },
      {
        id: 'withdraw',
        label: 'Announce a withdrawal',
        detail: 'Begin bringing troops home this year.',
        estimate: 'American deaths would likely fall. Our guess is that South Vietnam is left to fight sooner than it did in real history, with an uncertain result.',
        forces: [{ year: 1968, growth: 0.8 }],
      },
    ],
    johnson: 'On March 31, Johnson limited the bombing of the North, offered talks and announced about 13,500 more support troops. He also said he would not run for another term.',
    then: 'Talks opened in Paris in May. The war went on for seven more years, and 1968 was the deadliest year of it for Americans.',
    poll: { when: 'August 1968', mistake: 53 },
    sources: [
      { label: 'Johnson’s address to the nation, March 31, 1968', url: 'https://www.presidency.ucsb.edu/node/238065' },
      { label: 'General Wheeler’s report to Johnson, February 27, 1968 (about 205,000 more troops)', url: `${FRUS}v06/d90` },
      { label: 'Editorial note on the 206,000 figure, which Westmoreland later disputed', url: `${FRUS}v06/d159` },
      GALLUP,
    ],
  },
];

export const FIGURE_SOURCES: { label: string; url: string }[] = [
  { label: 'Americans killed each year: National Archives', url: 'https://www.archives.gov/research/vietnam-war/casualty-statistics' },
  { label: 'Troops at the end of 1966: U.S. Army Center of Military History', url: 'https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/Vietnam/' },
  { label: 'Troops in 1965: Wikipedia, 1965 in the Vietnam War', url: 'https://en.wikipedia.org/wiki/1965_in_the_Vietnam_War' },
  { label: 'Troops in 1967: Wikipedia, 1967 in the Vietnam War', url: 'https://en.wikipedia.org/wiki/1967_in_the_Vietnam_War' },
  { label: 'Troops in 1968: Wikipedia, 1968 in the Vietnam War', url: 'https://en.wikipedia.org/wiki/1968_in_the_Vietnam_War' },
];
