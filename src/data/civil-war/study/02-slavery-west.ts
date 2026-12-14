import { ChapterStudyData } from '@/types/study';

export const SLAVERY_WEST_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-slavery-west',
  bigQuestion: 'Why did each compromise make things worse?',
  whyItMatters: 'The fights of the 1850s broke old parties and old deals before the war began.',
  whatYouWillLearn: ['What the Compromise of 1850 did.', 'Why Kansas turned violent.', 'What the Dred Scott ruling said.'],
  briefing: {
    summary:
      'The Compromise of 1850 included a tough Fugitive Slave Act. The Kansas-Nebraska Act of 1854 let settlers decide on slavery, and they fought. In 1857, the Supreme Court said Black people could not be citizens. It also said Congress could not ban slavery in territories.',
    examTakeaways: [
      'The 1850 deal: California came in free, and the South got a strict fugitive law.',
      'The 1854 law: popular sovereignty led to Bleeding Kansas.',
      'The 1857 ruling: Dred Scott struck at limits on slavery in the West.',
    ],
    keyTerms: [
      { id: 'popular-sovereignty', term: 'Popular sovereignty', definition: 'Letting the people of a territory decide about slavery.', significance: 'It led both sides to rush into Kansas.', examTip: 'Tie it to Stephen Douglas.' },
      { id: 'fugitive-act', term: 'Fugitive Slave Act', definition: 'The 1850 law for capturing people who had escaped slavery.', significance: 'It made free states take part.', examTip: 'Use it to show growing Northern anger.' },
      { id: 'dred-scott', term: 'Dred Scott v. Sandford', imageId: 'dred-scott-portrait', definition: 'The 1857 ruling that denied the Scotts their freedom.', significance: 'It said Congress could not ban slavery in territories.', examTip: 'The 13th and 14th Amendments later overturned it.' },
      { id: 'republican-party', term: 'Republican Party', definition: 'A new party that opposed the spread of slavery.', significance: 'It grew from anger at the 1854 law.', examTip: 'Do not call it an abolition party.' },
      { id: 'know-nothing-party', term: 'Know-Nothings', definition: 'An anti-immigrant, anti-Catholic party of the 1850s, also called the American Party.', significance: 'It rose as the Whigs fell apart, then split over slavery in 1856.', examTip: 'Use it as an example of nativism, the fear of immigrants.' },
      { id: 'uncle-toms-cabin', term: 'Uncle Tom’s Cabin', definition: 'Harriet Beecher Stowe’s 1852 novel about slavery.', significance: 'It got many Northerners talking about slavery.', examTip: 'Pair it with the Fugitive Slave Act as a cause of Northern anger.' },
    ],
  },
  quiz: [
    { id: 'cw2-q1', question: 'What did the South gain in the Compromise of 1850?', options: ['A ban on slavery in the District of Columbia', 'The admission of California as a free state', 'A stricter law to return people who escaped', 'The repeal of the Missouri Compromise line'], correctIndex: 2, rationale: 'The package included a tougher Fugitive Slave Act. California as a free state was a Northern gain, and the Missouri line fell in 1854.', citationRef: 'cw2-1' },
    { id: 'cw2-q2', question: 'Under the Fugitive Slave Act of 1850, what could an accused person not do?', quoteId: 'CW06', options: ['Be taken before a federal commissioner', 'Be arrested in a state that banned slavery', 'Be returned to the person who claimed them', 'Testify at the hearing in their own defense'], correctIndex: 3, rationale: 'The law said their testimony could not be admitted as evidence.', citationRef: 'CW06' },
    { id: 'cw2-q3', question: 'Why did violence break out in Kansas after 1854?', options: ['Congress had banned slavery there, and the South resisted', 'The army tried to remove settlers from Native land', 'Settlers would vote on slavery, so both sides rushed in', 'Mexico disputed the territory’s southern border'], correctIndex: 2, rationale: 'The Kansas-Nebraska Act left slavery to a vote of settlers, so both sides sent people to win it.', citationRef: 'cw2-2' },
    { id: 'cw2-q4', question: 'What did the Supreme Court rule in the Dred Scott case?', options: ['Settlers in each territory could vote on slavery', 'Congress could not ban slavery in a territory', 'Slavery was legal only south of the 36°30′ line', 'Scott was free because he had lived on free soil'], correctIndex: 1, rationale: 'The Court also said enslaved people were not citizens.', citationRef: 'cw2-4' },
    { id: 'cw2-q5', question: 'Which party formed in 1854 to stop the spread of slavery?', options: ['The Free Soil Party', 'The Liberty Party', 'The Republican Party', 'The Know-Nothing Party'], correctIndex: 2, rationale: 'Opponents of the Kansas-Nebraska Act founded it. The Free Soil (1848) and Liberty (1840) parties came earlier, and the Know-Nothings opposed immigrants.', citationRef: 'cw2-2' },
    { id: 'cw2-q6', question: 'In the 1857 ruling above, what did the Court decide about Black Americans?', quoteId: 'CW09', options: ['They could not be citizens of the United States', 'They could vote only in the free states', 'They became free as soon as they entered a free state', 'They could sue in federal court once freed'], correctIndex: 0, rationale: 'Taney wrote that Black Americans, free or enslaved, were not citizens.', citationRef: 'cw2-4' },
    { id: 'cw2-q7', question: 'This 1856 Northern cartoon shows Preston Brooks beating Senator Charles Sumner. What did the attack show?', imageId: 'sumner-caning-1856', options: ['Northern and Southern leaders were near agreement', 'Most Southerners condemned Brooks for the attack', 'Sumner had called for war against the South', 'Violence over slavery had reached Congress itself'], correctIndex: 3, rationale: 'Brooks beat Sumner at his desk in the Senate after a speech against slavery in Kansas. Many Southerners praised Brooks.', citationRef: 'cw2-3' },
    { id: 'cw2-q8', question: 'What did William Lloyd Garrison’s newspaper, The Liberator, call for?', options: ['Freeing all enslaved people right away', 'A slow end to slavery, paid for by the government', 'Sending freed people to settle in Africa', 'Keeping slavery out of the western lands only'], correctIndex: 0, rationale: 'Garrison called for immediate emancipation and Black citizenship. In the 1820s he had backed a slow end to slavery and sending freed people abroad, but he gave up both ideas.', citationRef: 'cw2-8' },
    { id: 'cw2-q9', question: 'Why did the Know-Nothings grow in the early 1850s?', options: ['Southern voters wanted to annex Cuba', 'Workers wanted an eight-hour day by law', 'Farmers wanted the government to coin silver', 'Many Americans feared Catholic immigrants'], correctIndex: 3, rationale: 'The party grew from fear of Irish and German Catholic newcomers. It wanted immigrants to wait 21 years for citizenship, then split over slavery in 1856.', citationRef: 'cw2-5' },
  ],
  flashcards: [
    { id: 'cw2-fc1', term: 'Compromise of 1850', definition: 'A package of laws on slavery and the West.', significance: 'It delayed a split.' },
    { id: 'cw2-fc2', term: 'Frederick Douglass', imageId: 'douglass-portrait', definition: 'A writer and speaker who had escaped slavery.', significance: 'He challenged the nation to live up to its words.' },
    { id: 'cw2-fc3', term: 'Bleeding Kansas', definition: 'Fighting between settlers over slavery.', significance: 'It showed popular sovereignty failing.' },
    { id: 'cw2-fc4', term: 'Roger Taney', definition: 'The Chief Justice in 1857.', significance: 'He wrote the Dred Scott ruling.' },
    { id: 'cw2-fc5', term: 'Harriet Tubman', definition: 'A woman who escaped slavery in 1849 and went back about 13 times to lead others out.', significance: 'A guide on the Underground Railroad, she later said she never lost anyone she led.' },
    { id: 'cw2-fc6', term: 'The Liberator', definition: 'William Lloyd Garrison’s antislavery newspaper, started in 1831.', significance: 'It called for ending slavery at once.' },
  ],
};
