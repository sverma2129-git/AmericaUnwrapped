import { ChapterStudyData } from '@/types/study';

// ─── CHAPTER 2: GENEVA & CREATION OF SOUTH VIETNAM ───────────────────────────
export const GENEVA_STUDY_DATA: ChapterStudyData = {
  chapterId: 'geneva-south-vietnam',
  bigQuestion:
    'Why were the 1956 elections never held?',
  whyItMatters:
    'Without a vote, the line at the 17th parallel hardened into a border. By 1960 Diem’s enemies in the South had formed the National Liberation Front, which Americans called the Viet Cong.',
  whatYouWillLearn: [
    'Why Ngo Dinh Diem and the United States refused to hold the 1956 elections.',
    'How Diem took control in Saigon while turning Buddhists and farmers against him.',
    'How guerrillas in the South formed the National Liberation Front (NLF) with Hanoi’s backing.',
  ],
  briefing: {
    summary:
      'The 1954 Geneva Accords called for nationwide elections in July 1956 to reunite Vietnam. But neither the United States nor the new State of Vietnam signed the final statement. Prime Minister Ngo Dinh Diem had American money and help from CIA officer Edward Lansdale. He removed Emperor Bao Dai in a rigged vote and declared the Republic of Vietnam. He refused to hold the elections, saying a fair vote was impossible in the North. Diem’s land rules, his favoring of Catholics, and his harsh Denounce the Communists campaigns turned villages against him. Armed resistance grew in the South and organized as the National Liberation Front (the Viet Cong) in December 1960.',
    examTakeaways: [
      'Diem refused to hold the 1956 vote, and the United States backed him. Ho Chi Minh was widely expected to win a nationwide election.',
      'Diem lost the countryside. He gave land back to the old landlords and replaced elected village chiefs with Catholic loyalists.',
      'The National Liberation Front formed in December 1960. Its members were southerners, armed and reinforced from the North.',
    ],
    keyTerms: [
      {
        id: 'ngo-dinh-diem',
        term: 'Ngo Dinh Diem',
        imageId: 'diem-eisenhower-1957',
        phonetic: 'NOH DIN ZEE-em',
        definition:
          'A strongly anti-communist Catholic politician. He was president of the Republic of Vietnam (South Vietnam) from 1955 until he was killed in a military coup in 1963.',
        significance:
          'He was the leader America chose to build a non-communist South. His harsh rule and his reliance on his own family weakened his government.',
        examTip: 'Shows up often. He is central to questions about building South Vietnam and about the 1963 Buddhist Crisis.',
      },
      {
        id: 'viet-cong-nlf',
        term: 'National Liberation Front (NLF / Viet Cong)',
        phonetic: 'VYET KONG',
        definition:
          'The communist-led rebel organization formed in South Vietnam in December 1960. Its goals were to overthrow Diem’s government and reunite the country.',
        significance:
          'It fought a guerrilla war in villages across South Vietnam, with heavy support from North Vietnam down the Ho Chi Minh Trail.',
        examTip: 'The name Viet Cong, short for Vietnamese Communist, was an insulting label from Diem’s government. Members called themselves the NLF.',
      },
      {
        id: 'passage-to-freedom',
        term: 'Operation Passage to Freedom (1954–1955)',
        imageId: 'passage-to-freedom-1954',
        phonetic: 'PAS-ij too FREE-dum',
        definition:
          'The move of about 900,000 refugees, most of them Catholic, from North Vietnam to the South after the Geneva partition. The U.S. Navy helped carry them.',
        significance:
          'It gave Diem a loyal Catholic base of support in the South. It also raised tension with the Buddhist majority.',
        examTip: 'Many of these refugees became officials and army officers in Diem’s government.',
      },
    ],
  },
  quiz: [
    {
      id: 'c2-q1',
      question:
        'Why did Ngo Dinh Diem refuse to hold the nationwide elections set for July 1956?',
      options: [
        'The Soviet Union blocked the vote in the United Nations Security Council',
        'He and his U.S. backers expected Ho Chi Minh to win a nationwide vote',
        'North Vietnam announced it would boycott any election held in the South',
        'The Geneva Accords had been cancelled when France left the conference',
      ],
      correctIndex: 1,
      rationale:
        'Diem said a fair vote was impossible in the communist North, but Ho was widely seen as the likely winner. Eisenhower later wrote that during the French war, possibly 80% would have chosen Ho over Bao Dai.',
      citationRef: 'c2-1',
    },
    {
      id: 'c2-q2',
      question:
        'Which of Diem’s policies made South Vietnam’s farmers angriest?',
      options: [
        'Forcing rural families to hand over most of their rice harvest to the national army',
        'Opening South Vietnam’s villages to Chinese merchants and military advisers',
        'Banning traditional village festivals and ancestor worship in the countryside',
        'Taking back land the Viet Minh had given peasants and restoring landlords’ rents',
      ],
      correctIndex: 3,
      rationale:
        'During the war against France, the Viet Minh gave French-held farmland to poor farmers. Diem’s policy made them give the land back to wealthy absentee landlords and pay rent they had missed. That drove thousands to join the rebels.',
      citationRef: 'c2-2',
    },
    { id: 'c2-q3', question: 'Why did southern communists led by Le Duan push Hanoi to approve armed struggle in 1959?', options: ['Diem’s anticommunist campaign was destroying their network', 'The Soviet Union and China had urged Hanoi to attack at once', 'American combat troops had begun landing in South Vietnam', 'The 1956 elections had given the South to Diem by a wide margin'], correctIndex: 0, rationale: 'Le Duan argued that waiting while Diem hunted down southern communists would destroy them. The Soviet Union and China urged patience, and no 1956 election was held. Resolution 15 approved armed struggle in January 1959.', citationRef: 'c2-3' },
    {
      id: 'c2-q4',
      imageId: 'diem-eisenhower-1957',
      question:
        'The 1957 welcome in the photograph best shows which U.S. policy?',
      options: [
        'Backing an anticommunist government in South Vietnam',
        'Supporting the nationwide elections promised at Geneva',
        'Withdrawing American aid and advisers from Southeast Asia',
        'Recognizing Ho Chi Minh’s government as Vietnam’s only one',
      ],
      correctIndex: 0,
      rationale:
        'President Eisenhower welcomed Ngo Dinh Diem to Washington in person in May 1957. The United States had backed Diem’s government in South Vietnam since 1954 as a barrier to communism.',
    },
    { id: 'c2-q5', question: 'About 890,000 people moved south during the 300 days when anyone could cross the Geneva line. What does the movement in the photograph suggest?', imageId: 'passage-to-freedom-1954', options: ['Many, mostly Catholics, feared living under communist rule', 'Most Vietnamese expected the North to lose the 1956 elections', 'France was forcing its old supporters to leave the North', 'The North was sending its army south disguised as refugees'], correctIndex: 0, rationale: 'Most of the people who moved south were Catholics, government workers and families who opposed the communists. They chose to leave rather than live under Ho Chi Minh’s government.' },
    { id: 'c2-q7', question: 'Eisenhower wrote in his memoirs, years later, that Ho Chi Minh might have won about 80 percent of a wartime vote. What should a historian keep in mind about this source?', options: ['It was a secret estimate that Eisenhower never meant to publish', 'It is one leader’s later judgment about a vote never held', 'It is an official count from the elections held in 1956', 'It comes from Ho Chi Minh’s own government records'], correctIndex: 1, rationale: 'A memoir is written after the fact, and this figure is Eisenhower’s guess about an election that never took place. It is still strong evidence, because it comes from the president who backed Diem.', citationRef: 'c2-1' },
    {
      id: 'c2-q8',
      question: 'In January 1959 Hanoi’s leaders passed Resolution 15. What did it approve?',
      options: [
        'A peace treaty with Diem’s government',
        'Land reform in the South',
        'Armed struggle in the South',
        'Chinese troops entering Vietnam',
      ],
      correctIndex: 2,
      rationale: 'Resolution 15 approved armed struggle in the South. Group 559 then began building the Ho Chi Minh Trail, and the National Liberation Front formed in December 1960.',
      citationRef: 'c2-1',
    },
    { id: 'c2-q9', question: 'This CIA map shows the line that split Vietnam in 1954. Why did the United States back a separate South Vietnam below it?', imageId: 'dmz-map-1957', options: ['It had promised France to defend the line forever', 'The Geneva accords required it to guard the line', 'It saw a united Vietnam under Ho as a loss', 'It expected southern voters to choose Ho Chi Minh'], correctIndex: 2, rationale: 'Washington decided that a divided Vietnam was better than a united one under Ho Chi Minh, which it counted as a Cold War loss. So it built up a non-communist state in the South with money and advisers.' },
    { id: 'c2-q10', question: 'The Geneva conference’s final declaration, quoted above, describes the line at the 17th parallel. What did the conference mean it to be?', quoteId: 'Q026', options: ['The permanent border between two countries', 'A line the United States had promised France it would defend', 'A temporary military line, not a political border', 'The edge of the zone France would keep'], correctIndex: 2, rationale: 'The declaration called the line provisional and said it was not a political or territorial boundary. Nationwide elections in 1956 were supposed to reunite the country.', citationRef: 'Q026' },
    { id: 'c2-s1', question: 'What did the 1954 declaration say was supposed to reunite Vietnam?', quoteId: 'Q026', options: ['A treaty signed in Washington', 'Nationwide elections in 1956', 'A merger of the two armies', 'A vote of the Security Council'], correctIndex: 1, rationale: 'Nationwide elections in 1956 were meant to reunite the country, but they were never held.', citationRef: 'Q026' },
    { id: 'c2-q11', question: 'The declaration was a compromise among many countries. What was its main weakness, as events after 1954 showed?', quoteId: 'Q026', options: ['Nobody would enforce the vote it called for', 'It handed Ho Chi Minh control of the whole country', 'It required American troops to guard the line', 'It banned the French from leaving Vietnam'], correctIndex: 0, rationale: 'Neither the United States nor the Soviet Union was willing to enforce a vote, and no neutral body existed to run one. When Diem refused to talk with Hanoi in 1956, nothing made him.', citationRef: 'Q026' },
  ],
  flashcards: [
    {
      id: 'c2-fc1',
      term: 'Ngo Dinh Nhu',
      phonetic: 'NOH DIN NYOO',
      definition:
        'President Diem’s younger brother and closest adviser. He ran the secret police and the Strategic Hamlet Program.',
      significance:
        'His crackdowns on Buddhist monks and on critics in 1963 set off the crisis that led Washington to accept a coup against Diem.',
      examTip: 'His wife, Madame Nhu, mocked the monks who burned themselves in protest, dismissing the deaths as barbecues.',
    },
    {
      id: 'c2-fc2',
      term: 'Law 10/59',
      phonetic: 'LAW TEN FIFTY-NINE',
      definition:
        'A 1959 decree from Diem that set up traveling military courts. They could execute anyone suspected of communist ties, sometimes by guillotine.',
      significance:
        'It spread fear in the countryside. It also convinced former Viet Minh members that peaceful opposition was impossible, which pushed them toward armed struggle.',
      examTip: 'It helped lead Hanoi to approve armed struggle in the South in 1959 (Resolution 15).',
    },
    {
      id: 'c2-fc3',
      term: 'SEATO',
      phonetic: 'SEE-toh',
      definition:
        'The Southeast Asia Treaty Organization. Secretary of State John Foster Dulles created this defense alliance in September 1954.',
      significance:
        'The U.S. government used it as the legal basis for protecting South Vietnam, Laos and Cambodia.',
      examTip: 'The Gulf of Tonkin Resolution cites SEATO as a treaty duty that required the U.S. to act.',
    },
    {
      id: 'c2-fc4',
      term: 'Resolution 15 (January 1959)',
      definition:
        'The decision by Hanoi’s leaders to approve armed struggle in the South.',
      significance:
        'It turned a political fight against Diem into a war.',
      examTip: 'Compare it with the 1956 elections that never happened.',
    },
    {
      id: 'c2-fc5',
      term: 'The 1956 elections',
      definition:
        'Nationwide votes set by the Geneva agreement to reunite Vietnam. They were never held.',
      significance:
        'When Diem refused them, the temporary dividing line became a lasting border.',
      examTip: 'Give more than one reason they failed.',
    },
    {
      id: 'c2-fc6',
      term: 'Bao Dai',
      definition:
        'The emperor under whom Diem first served as prime minister. A rigged vote removed him in 1955.',
      significance:
        'His removal let Diem declare the Republic of Vietnam.',
      examTip: 'Use him to explain how Diem gained power.',
    },
  ],
};
