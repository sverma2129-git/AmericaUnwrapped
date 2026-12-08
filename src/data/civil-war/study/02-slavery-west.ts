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
    ],
  },
  quiz: [
    { id: 'cw2-q1', question: 'What did the South gain in the Compromise of 1850?', options: ['A much stricter law on people who escaped', 'The right to bring slavery into every one of the free states', 'California as a new slave state with two new senators', 'An end to all debate in Congress about slavery'], correctIndex: 0, rationale: 'The package included a tougher Fugitive Slave Act.', citationRef: 'cw2-1' },
    { id: 'cw2-q2', question: 'What could an accused person not do under the 1850 law?', options: ['Be returned to another state by a federal officer', 'Be arrested in a state that had already banned slavery', 'Be held while a certificate was prepared by an official', 'Testify at the hearing'], correctIndex: 3, rationale: 'Their testimony could not be used as evidence.', citationRef: 'CW06' },
    { id: 'cw2-q3', question: 'Why did violence break out in Kansas?', options: ['Mexico tried to take the territory back by force of arms', 'Congress banned settlers from voting on any question at all', 'Both sides tried to control the vote on slavery', 'Gold was found there'], correctIndex: 2, rationale: 'The law left the choice to settlers, so both sides rushed in.', citationRef: 'cw2-2' },
    { id: 'cw2-q4', question: 'What did the Court say in the Dred Scott case?', options: ['Slavery was against the Constitution everywhere in the country', 'Congress could not ban slavery in a territory', 'Only the president could decide whether a territory had slavery', 'The Scotts were free because of where they had lived'], correctIndex: 1, rationale: 'It also said enslaved people were not citizens.', citationRef: 'cw2-4' },
    { id: 'cw2-q5', question: 'Which new party aimed to stop the spread of slavery?', options: ['The Republicans', 'The Federalists of the early republic', 'The Southern wing of the Democrats', 'The Whig Party of Henry Clay'], correctIndex: 0, rationale: 'Opponents of the Kansas-Nebraska Act helped found it.', citationRef: 'cw2-2' },
  ],
  flashcards: [
    { id: 'cw2-fc1', term: 'Compromise of 1850', definition: 'A package of laws on slavery and the West.', significance: 'It delayed a split.' },
    { id: 'cw2-fc2', term: 'Frederick Douglass', imageId: 'douglass-portrait', definition: 'A writer and speaker who had escaped slavery.', significance: 'He challenged the nation to live up to its words.' },
    { id: 'cw2-fc3', term: 'Bleeding Kansas', definition: 'Fighting between settlers over slavery.', significance: 'It showed popular sovereignty failing.' },
    { id: 'cw2-fc4', term: 'Roger Taney', definition: 'The Chief Justice in 1857.', significance: 'He wrote the Dred Scott ruling.' },
  ],
};
