import { ChapterStudyData } from '@/types/study';

export const PV_SLAVERY_STUDY_DATA: ChapterStudyData = {
  chapterId: 'provincial-slavery',
  bigQuestion: 'How did slavery shape the colonies in the 1700s?',
  whyItMatters: 'By the 1700s slavery was built into the laws, economies and fears of every colony, North and South.',
  whatYouWillLearn: ['How the slave trade grew after 1689.', 'How slavery differed in Virginia, South Carolina and the North.', 'How enslaved people resisted and how colonists responded.'],
  briefing: {
    summary: 'After the Royal African Company lost its monopoly in 1689, English merchants carried far more captives to the colonies, and about one in five died on the Middle Passage. Virginia’s 1705 code made slavery a matter of race and protected enslavers who killed. South Carolina was the only mainland colony with an enslaved majority. There people grew rice under the task system and kept African ways alive. The Stono Rebellion of 1739 led to the harsh Negro Act of 1740. Slavery was legal in the North too, where New York executed many people after the 1741 fires.',
    examTakeaways: [
      'Trade: the end of the monopoly in 1689 opened the slave trade to all English merchants.',
      'Regions: gangs on tobacco farms, tasks on rice plantations and slavery in northern ports.',
      'Resistance: revolts like Stono led colonists to write harsher slave codes.',
    ],
    keyTerms: [
      {
        id: 'pv-middle-passage',
        term: 'Middle Passage',
        imageId: 'brookes-ship',
        definition: 'The voyage that carried captive Africans across the Atlantic to the Americas.',
        significance: 'About one captive in five died on the way.',
        examTip: 'Use Equiano’s account as primary evidence.',
      },
      {
        id: 'pv-slave-codes',
        term: 'Slave codes',
        definition: 'Colonial laws, such as Virginia’s of 1705 and South Carolina’s of 1740, that defined slavery and controlled enslaved people.',
        significance: 'They tied slavery to race and gave enslavers nearly total power.',
        examTip: 'Show how codes grew harsher after revolts.',
      },
      {
        id: 'pv-task-system',
        term: 'Task system',
        definition: 'A way of organizing enslaved labor on rice plantations, where workers who finished set tasks could tend their own gardens.',
        significance: 'It gave enslaved people in the Lowcountry a little more control over their time.',
        examTip: 'Contrast it with the gang system in Virginia.',
      },
      {
        id: 'pv-gullah',
        term: 'Gullah',
        imageId: 'old-plantation',
        definition: 'A language and culture of enslaved people in the Lowcountry of South Carolina and Georgia that kept many African words and ways.',
        significance: 'It shows how enslaved Africans kept their culture alive.',
        examTip: 'Link it to the large number of new arrivals from Africa.',
      },
      {
        id: 'pv-stono',
        term: 'Stono Rebellion',
        definition: 'The 1739 revolt in which about eighty enslaved people in South Carolina marched toward Spanish Florida.',
        significance: 'It led to the Negro Act of 1740.',
        examTip: 'Use it as the leading example of resistance to slavery before 1763.',
      },
    ],
  },
  quiz: [
    { id: 'pv2-q1', question: 'Why did the number of captives brought to the English colonies rise after 1689?', options: ['Parliament began paying planters to buy captives', 'More merchants could join once the monopoly ended', 'African kings stopped selling captives to the Dutch', 'The colonies banned indentured servants by law'], correctIndex: 1, rationale: 'When the Royal African Company lost its monopoly, many more English merchants entered the trade.', citationRef: 'pv2-1' },
    { id: 'pv2-q2', question: 'What does Equiano’s description suggest about why so many captives died?', options: ['Crowding and heat spread sickness below deck', 'Captives were rarely given any work to do', 'Ships were too slow to reach land', 'Sailors fought battles with pirates on every voyage'], correctIndex: 0, rationale: 'Equiano describes a hold so crowded and hot that captives could barely breathe.', citationRef: 'PV05' },
    { id: 'pv2-q3', question: 'How did Virginia’s 1705 code change what it meant for an enslaved person to convert?', options: ['Baptism now freed any enslaved person in Virginia', 'Only Christian planters could own enslaved people', 'Enslaved people were barred from every church', 'Becoming Christian no longer brought freedom'], correctIndex: 3, rationale: 'The law said that later conversion to Christianity would not free a slave.', citationRef: 'pv2-3' },
    { id: 'pv2-q4', question: 'Why did enslaved people in South Carolina keep more African culture than those in Virginia?', options: ['The law required planters to teach African languages', 'Most enslaved people there were born in Virginia', 'Absent planters and new arrivals from Africa', 'Rice fields were worked only by free Black families'], correctIndex: 2, rationale: 'Planters often lived in Charleston, and new Africans kept arriving, so African ways survived.', citationRef: 'pv2-2' },
    { id: 'pv2-q5', question: 'Why did the Stono rebels march south?', options: ['To join the French army in Canada', 'To reach Florida, where Spain promised freedom', 'To find work on the rice farms of Georgia', 'To board ships in Charleston that would take them back home to Africa'], correctIndex: 1, rationale: 'Spain offered freedom at Fort Mose to people who escaped English slavery.', citationRef: 'pv2-2' },
    { id: 'pv2-q6', question: 'What does the 1741 panic in New York show?', options: ['Northern colonies had no enslaved people at all', 'Enslaved New Yorkers won their freedom in court', 'The city had banned the slave trade by then', 'Fear of revolt led to killings without proof'], correctIndex: 3, rationale: 'Authorities executed at least seventeen people, though little evidence shows a plot existed.', citationRef: 'pv2-1' },
    { id: 'pv2-q7', question: 'What does this section of the law suggest about servants and slaves by 1705?', quoteId: 'PV04', options: ['Servants and slaves had the same legal rights', 'Slaves could take masters to court for abuse', 'Masters had far more power over slaves than servants', 'Servants could be killed in punishment without penalty'], correctIndex: 2, rationale: 'The same law barred masters from whipping a Christian white servant naked without a justice’s order, but excused killing a slave.', citationRef: 'pv2-3' },
    { id: 'pv2-s1', question: 'Whom did this part of the law protect?', quoteId: 'PV04', options: ['Enslaved people who were beaten', 'Free Black workers in Virginia', 'Enslavers who killed a person while punishing them', 'Servants who ran away from their masters'], correctIndex: 2, rationale: 'The code excused a master whose punishment killed an enslaved person, which shows how little legal protection they had.', citationRef: 'PV04' },
    { id: 'pv2-s2', question: 'Which later event shows enslaved people resisting a system like this one?', quoteId: 'PV04', options: ['The Stono Rebellion of 1739', 'The Negro Act of 1740', 'The end of the monopoly in 1689', 'The Georgia ban on slavery'], correctIndex: 0, rationale: 'The Stono rebels marched toward Florida, where Spain offered freedom. The Negro Act of 1740 was a harsher response to them.', citationRef: 'PV04' },
  ],
  flashcards: [
    { id: 'pv2-fc1', term: 'Royal African Company', definition: 'The English company that held a monopoly on the slave trade until 1689.', significance: 'Its end opened the trade to many merchants.' },
    { id: 'pv2-fc2', term: 'Olaudah Equiano', definition: 'A man carried across the Atlantic as a boy who described the Middle Passage in 1789.', significance: 'His book helped the fight against the slave trade.' },
    { id: 'pv2-fc3', term: 'Negro Act of 1740', definition: 'South Carolina’s law passed after the Stono Rebellion.', significance: 'It barred enslaved people from gathering, growing food and learning to write.' },
    { id: 'pv2-fc4', term: 'Fort Mose', definition: 'A free Black settlement in Spanish Florida.', significance: 'Spain offered freedom there to people who fled English slavery.' },
  ],
};
