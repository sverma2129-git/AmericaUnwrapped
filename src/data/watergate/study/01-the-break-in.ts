import { ChapterStudyData } from '@/types/study';

export const BREAK_IN_STUDY_DATA: ChapterStudyData = {
  chapterId: 'watergate-break-in',
  bigQuestion: 'How did a burglary become a White House scandal?',
  whyItMatters:
    'Six days after the arrests, the president agreed to use the CIA to slow the FBI. That choice, not the burglary, is what later ended his presidency.',
  whatYouWillLearn: [
    'Who broke into the Democratic National Committee offices at the Watergate, and how they were caught.',
    'How a phone number in an address book tied the burglars to the White House.',
    'What Nixon approved on June 23, 1972, and how it differed from what he told the public.',
  ],
  briefing: {
    summary:
      'In 1972, a spy team led by Howard Hunt and G. Gordon Liddy broke into the Democratic National Committee offices at the Watergate. On June 17, a guard named Frank Wills found a taped door and called the police, who arrested five men. One of them carried an address book with a White House phone number. On June 23, Nixon approved a plan to have the CIA ask the FBI to stop. In public he denied any White House role. In November he won 49 states. A hidden system had recorded the June 23 meeting.',
    examTakeaways: [
      'The break-in: On June 17, 1972, police caught five men in the Democratic offices at the Watergate. One was James McCord, who worked on security for Nixon’s campaign.',
      'The cover-up: On June 23, Nixon approved a plan to have the CIA tell the FBI to stop. A tape of that meeting later proved it.',
      'The election: The scandal did not stop Nixon in 1972. He won 61 percent of the vote and every state but Massachusetts.',
    ],
    keyTerms: [
      {
        id: 'watergate',
        term: 'Watergate',
        imageId: 'watergate-complex-1973',
        definition:
          'An office and hotel complex in Washington, D.C. The name now means the whole scandal: the 1972 break-in, the cover-up, and the fall of President Nixon.',
        significance: 'It became the best-known example of a president abusing his power.',
        examTip: 'Questions usually turn on the cover-up and its effect on trust in government, not on the burglary itself.',
      },
      {
        id: 'crp',
        term: 'Committee for the Re-election of the President (CRP)',
        definition: 'Nixon’s campaign organization in 1972. James McCord, one of the men arrested, helped run its security.',
        significance: 'McCord’s job tied the break-in to Nixon’s own campaign from the first day.',
        examTip: 'Link it to the question of how far up the chain of command the break-in went.',
      },
      {
        id: 'cover-up',
        term: 'Cover-up',
        definition: 'An effort to hide who was responsible for a wrongdoing. In Watergate, it meant hiding the White House and campaign ties to the burglars.',
        significance: 'The cover-up, which the president joined on June 23, 1972, was a bigger crime than the break-in.',
        examTip: 'Use it to explain why Watergate damaged trust in government so badly.',
      },
      {
        id: 'white-house-tapes',
        term: 'The White House tapes',
        imageId: 'nixon-haldeman-1972',
        definition: 'Recordings of Nixon’s own meetings, made by a hidden system in the Oval Office.',
        significance: 'The June 23, 1972 recording showed Nixon approving the plan to stop the FBI.',
        examTip: 'A strong example of how a private source can show what public statements hide.',
      },
    ],
  },
  quiz: [
    {
      id: 'w1-q1',
      question: 'How were the Watergate burglars caught on June 17, 1972?',
      options: [
        'An FBI informant warned the police the night before the break-in',
        'A Democratic Party worker heard noises and called the building’s owner',
        'A security guard found a taped door lock and called the police',
        'Washington Post reporters saw the men enter and called the police',
      ],
      correctIndex: 2,
      rationale:
        'Frank Wills, a guard at the Watergate, found tape holding back the bolt of a door. His logbook records a call to the police at 1:47 a.m.',
      citationRef: 'w1-1',
    },
    {
      id: 'w1-q2',
      question: 'What first tied the burglars to the White House?',
      options: [
        'A White House phone number in one burglar’s address book',
        'A signed letter from Nixon found in the Democratic offices',
        'A confession by one of the burglars on the night of the arrests',
        'A photo of the burglars meeting President Nixon in the Oval Office',
      ],
      correctIndex: 0,
      rationale:
        'Bernard Barker’s address book listed HH, for Howard Hunt, with a White House number. The FBI made the link within hours of the arrests.',
      citationRef: 'w1-4',
    },
    {
      id: 'w1-q3',
      question: 'What did Nixon approve in his June 23, 1972 meeting with Haldeman?',
      options: [
        'Firing the burglars’ lawyers before the trial began in January',
        'Paying the burglars to plead guilty and keep quiet in court',
        'Asking Congress to open an investigation of the break-in',
        'A plan to have the CIA ask the FBI to stop its investigation',
      ],
      correctIndex: 3,
      rationale:
        'Haldeman said the FBI was tracing the money and proposed having the CIA tell it to stop. Nixon agreed and told him what to say.',
      citationRef: 'WG03',
    },
    {
      id: 'w1-q4',
      question: 'How did the Watergate arrests affect the 1972 presidential election?',
      options: [
        'Nixon lost several states he had been expected to win easily',
        'Nixon won in a landslide, carrying 49 states',
        'Congress postponed the election until the trial was over',
        'Nixon dropped out, and the Republicans chose a new candidate',
      ],
      correctIndex: 1,
      rationale:
        'Nixon won 61 percent of the popular vote and 520 electoral votes. His opponent, George McGovern, carried only Massachusetts and Washington, D.C.',
      citationRef: 'w1-3',
    },
    {
      id: 'w1-q5',
      question: 'Which source best shows what Nixon knew about the cover-up in June 1972?',
      options: [
        'His August 29, 1972 news conference with reporters',
        'The vote totals from the November 1972 election',
        'The recording of his June 23, 1972 meeting with Haldeman',
        'The guard’s logbook from the Watergate office building',
      ],
      correctIndex: 2,
      rationale:
        'The recording captured Nixon approving the plan in private. His news conference was a public statement, made before an election.',
      citationRef: 'WG03',
    },
    {
      id: 'w1-q6',
      question: 'This page from a security guard’s log covers the night of the break-in. Why is it useful evidence?',
      imageId: 'guard-log-1972',
      options: [
        'It was written that night, so it records times as they happened',
        'It was written years later by a reporter who checked the facts',
        'It shows that Nixon ordered the break-in',
        'It names the people who paid the burglars',
      ],
      correctIndex: 0,
      rationale: 'A record made at the time is hard to change later. Its entries show when the guard called the police.',
      citationRef: 'w1-1',
    },
  ],
  flashcards: [
    {
      id: 'w1-fc1',
      term: 'Watergate break-in (June 17, 1972)',
      imageId: 'guard-log-1972',
      definition: 'Five men were arrested inside the Democratic National Committee offices at the Watergate after a guard found a taped door.',
      significance: 'One of them, James McCord, worked on security for Nixon’s campaign.',
    },
    {
      id: 'w1-fc2',
      term: 'Howard Hunt',
      imageId: 'barker-address-book-1972',
      definition: 'A White House consultant who led the break-in team with G. Gordon Liddy.',
      significance: 'His initials and White House phone number in a burglar’s address book tied the break-in to the White House.',
    },
    {
      id: 'w1-fc3',
      term: 'The June 23, 1972 tape',
      imageId: 'nixon-haldeman-1972',
      definition: 'A recording of Nixon approving a plan to have the CIA ask the FBI to stop its Watergate investigation.',
      significance: 'It proved the president joined the cover-up six days after the arrests.',
    },
    {
      id: 'w1-fc4',
      term: 'Election of 1972',
      definition: 'Nixon beat George McGovern with 61 percent of the popular vote and 520 electoral votes.',
      significance: 'The scandal had not yet hurt Nixon. That came after the 1973 hearings and the tapes.',
    },
  ],
};
