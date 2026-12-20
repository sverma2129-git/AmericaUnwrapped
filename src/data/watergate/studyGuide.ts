import type { ApExam } from '@/types/unit';
import type { DbqPrompt, PresidencySummary, TurningPoint, WritingPrompt } from '@/types/studyGuide';

export const PRESIDENCIES: PresidencySummary[] = [
  {
    id: 'nixon',
    name: 'Richard Nixon (1969–1974)',
    doctrine: 'Win a second term, then hide the White House ties to Watergate',
    keyActions:
      'Won reelection in 1972 with 49 states. Six days after the Watergate arrests, approved a plan to have the CIA ask the FBI to stop its investigation.',
    turningPoint:
      'The June 23, 1972 tape. It proved the president himself had joined the cover-up.',
    examPitfall:
      'Watergate questions usually turn on the cover-up, not the burglary. The June 23 tape shows Nixon joining the cover-up six days after the arrests.',
  },
  {
    id: 'ford',
    name: 'Gerald Ford (1974–1977)',
    doctrine: 'Close the Nixon chapter and let the country move on',
    keyActions:
      'Took the oath on August 9, 1974, and pardoned Nixon a month later. Signed the 1974 campaign finance law. Lost to Jimmy Carter in 1976.',
    turningPoint: 'The pardon of September 8, 1974.',
    examPitfall:
      'The pardon covered offenses Nixon “may have committed.” Nixon had not been charged or tried, so do not say he was convicted.',
  },
  {
    id: 'carter',
    name: 'Jimmy Carter (1977–1981)',
    doctrine: 'Restore trust, with peace abroad and a national energy policy',
    keyActions:
      'Created the Department of Energy in 1977. Brought Sadat and Begin together at Camp David in 1978. Spoke of a crisis of confidence in 1979. Faced the Iran hostage crisis and lost to Reagan in 1980.',
    turningPoint: 'The seizure of the U.S. embassy in Tehran on November 4, 1979.',
    examPitfall:
      'The July 1979 speech is called the malaise speech, but Carter never used that word. Use “crisis of confidence.”',
  },
];

export const TURNING_POINTS: TurningPoint[] = [
  {
    date: 'June 17, 1972',
    event: 'The Watergate arrests',
    significance: 'Five men are caught in the Democratic offices. One works on security for Nixon’s campaign.',
    chapterId: 'watergate-break-in',
    presidencyId: 'nixon',
  },
  {
    date: 'June 23, 1972',
    event: 'The June 23 tape',
    significance: 'Nixon approves a plan to have the CIA slow the FBI. The recording later proves he joined the cover-up.',
    chapterId: 'watergate-break-in',
    presidencyId: 'nixon',
    highlight: true,
  },
  {
    date: 'November 1972',
    event: 'Nixon’s landslide',
    significance: 'Nixon wins 49 states. The scandal has not yet reached him in public.',
    chapterId: 'watergate-break-in',
    presidencyId: 'nixon',
  },
  { date: 'July 16, 1973', event: 'The tapes revealed', significance: 'Alexander Butterfield tells the Senate committee that Nixon taped his meetings.', chapterId: 'watergate-hearings', presidencyId: 'nixon' },
  { date: 'October 20, 1973', event: 'The Saturday Night Massacre', significance: 'Nixon has special prosecutor Archibald Cox fired. The attorney general and his deputy resign.', chapterId: 'watergate-hearings', presidencyId: 'nixon' },
  { date: 'July 24, 1974', event: 'United States v. Nixon', significance: 'The Supreme Court rules that Nixon must hand over his tapes.', chapterId: 'watergate-resignation', presidencyId: 'nixon', highlight: true },
  { date: 'August 9, 1974', event: 'Nixon resigns', significance: 'The first resignation of a president. Gerald Ford takes the oath.', chapterId: 'watergate-resignation', presidencyId: 'nixon' },
  { date: 'September 8, 1974', event: 'The pardon', significance: 'Ford pardons Nixon for any federal offenses from 1969 to 1974.', chapterId: 'watergate-ford-reforms', presidencyId: 'ford', highlight: true },
  { date: 'October 1973', event: 'The oil embargo', significance: 'Arab members of OPEC place an oil embargo on the United States. Oil prices quadruple.', chapterId: 'watergate-gas-lines', presidencyId: 'nixon' },
  { date: 'September 1978', event: 'Camp David Accords', significance: 'Carter, Sadat and Begin set up a framework for peace between Israel and Egypt.', chapterId: 'watergate-carter-hostages', presidencyId: 'carter' },
  { date: 'November 4, 1979', event: 'The embassy seized', significance: 'Iranian students seize the U.S. embassy in Tehran. The hostages are held for 444 days.', chapterId: 'watergate-carter-hostages', presidencyId: 'carter', highlight: true },
  { date: 'November 1980', event: 'Reagan wins', significance: 'Ronald Reagan beats Carter, 489 electoral votes to 49.', chapterId: 'watergate-new-right', presidencyId: 'carter' },
];

export const WRITING_PRACTICE: WritingPrompt[] = [
  {
    question: 'How was the Watergate break-in discovered and traced to the White House?',
    chapterId: 'watergate-break-in',
    include: ['Frank Wills and the taped door', 'The arrest of five men on June 17, 1972', 'The White House phone number in Barker’s address book'],
    sample:
      'A security guard, Frank Wills, found a taped door and called the police, who arrested five men on June 17, 1972. The next day, investigators found an address book that listed Howard Hunt with a White House phone number. That tied the break-in to the White House within hours.',
  },
  {
    question: 'What did Nixon do on June 23, 1972, and why did it matter?',
    chapterId: 'watergate-break-in',
    include: ['The FBI tracing the burglars’ money', 'The plan to have the CIA ask the FBI to stop', 'The recording that later proved it'],
    sample:
      'On June 23, 1972, Haldeman told Nixon the FBI was tracing the burglars’ money. Nixon approved a plan to have the CIA ask the FBI to stop. It mattered because a hidden system recorded the meeting, and the tape later proved the president had joined the cover-up.',
  },
  {
    question: 'How did the Senate hearings and the White House tapes change the Watergate investigation?',
    chapterId: 'watergate-hearings',
    include: ['The 1973 televised hearings', 'John Dean’s testimony', 'Butterfield revealing the taping system on July 16, 1973'],
    sample:
      'In 1973, a Senate committee held televised hearings. John Dean said the president approved a cover-up, but it was his word against Nixon’s. On July 16, Alexander Butterfield revealed that Nixon taped his meetings, so a recording could settle the question.',
  },
  {
    question: 'Why did Nixon resign in August 1974?',
    chapterId: 'watergate-resignation',
    include: ['United States v. Nixon', 'The House Judiciary Committee’s articles of impeachment', 'The June 23 tape released on August 5'],
    sample:
      'On July 24, 1974, the Supreme Court ruled that Nixon had to hand over his tapes. The House Judiciary Committee voted for articles of impeachment, and on August 5 Nixon released the June 23 tape. He announced his resignation on August 8 and left office on August 9.',
  },
  {
    question: 'How did Congress try to limit presidential power after Watergate?',
    chapterId: 'watergate-ford-reforms',
    include: ['The War Powers Resolution', 'The Church Committee', 'The 1974 and 1978 election and ethics laws'],
    sample:
      'Congress passed the War Powers Resolution in 1973, which made presidents report to Congress within 48 hours of sending troops into hostilities. The Church Committee investigated the CIA, FBI and NSA. Laws in 1974 and 1978 set campaign finance rules and ethics disclosure.',
  },
  {
    question: 'How did the oil crises of the 1970s affect the American economy?',
    chapterId: 'watergate-gas-lines',
    include: ['The 1973 OPEC embargo', 'The 1979 oil shock', 'Inflation near 14.5 percent in 1980'],
    sample:
      'The 1973 embargo quadrupled oil prices and caused gas shortages. A second shock followed the Iranian Revolution in 1979. By summer 1980, inflation was near 14.5 percent and unemployment was over 7.5 percent.',
  },
  {
    question: 'What events shaped Carter’s presidency from 1977 to 1981?',
    chapterId: 'watergate-carter-hostages',
    include: ['Camp David Accords', 'The July 15, 1979 speech', 'The Iran hostage crisis'],
    sample:
      'Carter brought Sadat and Begin together for the Camp David Accords in 1978. In July 1979, he said the country faced a crisis of confidence. On November 4, 1979, Iranian students seized the U.S. embassy, and 52 Americans were held for 444 days.',
  },
  {
    question: 'How did conservatives organize in the 1970s, and what happened in 1980?',
    chapterId: 'watergate-new-right',
    include: ['Stop ERA', 'Proposition 13', 'Reagan’s win in 1980'],
    sample:
      'Phyllis Schlafly led Stop ERA, California voters passed Proposition 13 in 1978, and the Moral Majority formed in 1979. In 1980, Reagan beat Carter with 489 electoral votes to 49.',
  },
];

export const DBQ_PROMPTS: DbqPrompt[] = [
  {
    number: 1,
    theme: 'Trust in government, 1972–1980',
    prompt:
      'Evaluate the extent to which the Watergate scandal weakened Americans’ trust in the federal government in the period from 1972 to 1980.',
    thesis:
      'Watergate did more than any other single event to weaken trust, because it showed a president lying to the public. At first the scandal barely touched Nixon, who won 49 states in 1972. Once the hearings and the tapes showed the cover-up, distrust spread, and it was deepened by the economic and foreign crises that followed.',
    evidence: [
      'The June 23, 1972 tape, in which Nixon approves a plan to slow the FBI',
      'Nixon’s August 29, 1972 statement that no one working for him was involved',
      'Nixon’s 1972 landslide, months after the arrests',
      'The 1973 Senate hearings: a month in, 67 percent of those who had heard of Watergate believed Nixon took part in the cover-up',
    ],
    commonErrors: [
      'Telling the story of the break-in without explaining its effect on trust',
      'Treating Watergate as the only cause, without weighing the economy and foreign crises',
      'Forgetting that Nixon won easily in 1972, before the cover-up came out',
    ],
    documents: [{ citationId: 'WG11' }, { citationId: 'WG12' }, { citationId: 'WG14' }, { citationId: 'WG17' }, { citationId: 'WG24' }, { citationId: 'WG30' }, { imageId: 'nixon-transcripts-1974' }],
  },
  {
    number: 2,
    theme: 'Presidential power, 1973–1978',
    prompt:
      'Evaluate the extent to which the Watergate scandal changed the balance of power between the executive and legislative branches from 1973 to 1978.',
    thesis:
      'Watergate led to real limits on the president, such as the War Powers Resolution and the Church Committee’s oversight, but presidents kept wide power in foreign policy.',
    evidence: [
      'United States v. Nixon (1974): the Court ruled a president has no absolute privilege against a criminal trial',
      'The House Judiciary Committee’s articles of impeachment, July 1974',
      'The War Powers Resolution of 1973',
      'The Church Committee and the Senate’s intelligence committee, 1975–1976',
    ],
    commonErrors: [
      'Saying Nixon was impeached or convicted',
      'Forgetting the Gulf of Tonkin Resolution as context',
      'Listing reforms without judging how far they went',
    ],
    documents: [{ citationId: 'WG10' }, { citationId: 'WG13' }, { citationId: 'WG19' }, { citationId: 'WG18' }, { citationId: 'WG15' }, { imageId: 'ford-pardon-signing-1974' }, { citationId: 'WG14' }],
  },
  {
    number: 3,
    theme: 'Economy and trust, 1973–1980',
    prompt:
      'Evaluate the extent to which economic challenges and foreign policy crises, as well as political scandals, led to a decline in Americans’ trust in the federal government in the 1970s.',
    thesis:
      'Watergate began the decline, but the oil crises, inflation and the Iran hostage crisis kept trust low through 1980.',
    evidence: [
      'Trust in government fell from 77 percent in 1964 to 36 percent in 1974 and about 25 percent in 1980',
      'The 1973 oil embargo and the 1979 oil shock',
      'Inflation near 14.5 percent and unemployment over 7.5 percent in summer 1980',
      'The hostage crisis: 52 Americans held for 444 days',
    ],
    commonErrors: [
      'Giving only one cause',
      'Not using dates and figures',
      'Calling Camp David a failure',
    ],
    documents: [{ citationId: 'WG20' }, { citationId: 'WG21' }, { citationId: 'WG22' }, { citationId: 'WG24' }, { citationId: 'WG29' }, { imageId: 'gas-shortage-1973' }, { imageId: 'desert-one-wrecks-1980' }],
  },
];

/** Practice in the AP exam format used from May 2027. */
export const AP_EXAM: ApExam = {
  saqs: [
    {
      kind: 'saq',
      source: 'secondary',
      citationIds: ['WG32'],
      intro: 'Read the historian’s argument, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the historians’ claim about the oil embargo.', model: 'They say it hurt an American economy that had come to depend on foreign oil.' },
        { label: 'b', prompt: 'Briefly explain ONE effect of the embargo on Americans.', model: 'Gas prices jumped, drivers waited in long lines, and some states rationed gas by license plate number.' },
        { label: 'c', prompt: 'Briefly explain ONE way the federal government responded.', model: 'Nixon announced a plan to make the country able to meet its own energy needs by 1980.' },
      ],
    },
    {
      kind: 'saq',
      source: 'primary',
      citationIds: ['WG24'],
      intro: 'Read the source, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe the problem Carter named in July 1979.', model: 'He said Americans had lost confidence in the future and in their government.' },
        { label: 'b', prompt: 'Briefly explain ONE cause of that loss of confidence.', model: 'Watergate, the loss in Vietnam and high inflation had all hurt trust.' },
        { label: 'c', prompt: 'Briefly explain ONE way this mood helped Ronald Reagan in 1980.', model: 'Reagan promised tax cuts and a stronger military, and he asked voters if they were better off than four years before.' },
      ],
    },
    {
      kind: 'saq',
      source: 'visual',
      imageId: 'gas-oddeven-1974',
      intro: 'Look at the picture, then answer (a), (b) and (c).',
      parts: [
        { label: 'a', prompt: 'Briefly describe what the picture shows.', model: 'A driver reads about a plan to ration gas by license plate number in January 1974.' },
        { label: 'b', prompt: 'Briefly explain ONE cause of the problem the picture shows.', model: 'Arab oil producers cut off oil to the United States in October 1973 for helping Israel in war.' },
        { label: 'c', prompt: 'Briefly explain ONE way the problem affected the economy in the 1970s.', model: 'Higher oil prices fed inflation, and prices and unemployment rose together.' },
      ],
    },
  ],
  leq: {
    kind: 'leq',
    intro: 'From 1945 to 1980, Americans’ trust in their government rose and then fell.',
    prompt: 'Evaluate the extent to which Americans’ trust in the federal government changed from 1945 to 1980.',
    reasoning: 'Continuity and change',
    scaffold: [
      { label: 'Thesis', hint: 'Say how much trust changed, and what changed it most.' },
      { label: 'Before', hint: 'Trust after World War II and in the early 1960s.' },
      { label: 'Causes of decline', hint: 'Vietnam, the Pentagon Papers and Watergate.' },
      { label: 'Results', hint: 'Reforms after Watergate and the rise of the New Right.' },
      { label: 'Complexity', hint: 'Compare how different groups lost trust for different reasons.' },
    ],
  },
};
