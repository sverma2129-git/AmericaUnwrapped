import { ChapterStudyData } from '@/types/study';

export const EXPANSION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-expansion',
  bigQuestion: 'Why did a bigger country become a more divided one?',
  whyItMatters: 'The land won from Mexico set off the fight that led toward the Civil War.',
  whatYouWillLearn: ['Why Americans pushed west.', 'How the war with Mexico began and ended.', 'Why new land raised the question of slavery.'],
  briefing: {
    summary:
      'Texas joined the Union in 1845. A fight over its border led to war with Mexico in 1846. The 1848 treaty gave the United States California and much of the Southwest. North and South then argued over slavery in the new land.',
    examTakeaways: [
      'The idea: Manifest Destiny held that the country should spread west.',
      'The result: Mexico gave up more than half its land in 1848.',
      'The problem: the new land reopened the fight over slavery.',
    ],
    keyTerms: [
      { id: 'manifest-destiny', term: 'Manifest Destiny', definition: 'The belief that the United States was meant to spread across the continent.', significance: 'It built support for taking new land.', examTip: 'Use it as a cause of expansion.' },
      { id: 'wilmot', term: 'Wilmot Proviso', definition: 'A plan to ban slavery in land won from Mexico.', significance: 'It split Congress by section, not just by party.', examTip: 'It never became law.' },
      { id: 'guadalupe', term: 'Treaty of Guadalupe Hidalgo', definition: 'The 1848 treaty that ended the war with Mexico.', significance: 'It added a huge area to the United States.', examTip: 'Link it to the Compromise of 1850.' },
      { id: 'disputed-border', term: 'Disputed border', definition: 'The land between the Nueces River and the Rio Grande.', significance: 'The war’s first fighting happened there.', examTip: 'Use it to question Polk’s claim.' },
    ],
  },
  quiz: [
    { id: 'cw1-q1', question: 'What did people mean by Manifest Destiny?', options: ['That slavery would end without any law being passed', 'That the country was meant to spread west', 'That the United States should stay out of Europe', 'That each state could leave the Union when it wished'], correctIndex: 1, rationale: 'It was the belief in spreading across the continent.', citationRef: 'cw1-1' },
    { id: 'cw1-q2', question: 'Where did the first fighting of the war take place?', options: ['In Mexico City, near the center of the Mexican government', 'In California, where gold had just been found by settlers', 'In land that both countries claimed', 'In Louisiana'], correctIndex: 2, rationale: 'It was between the Nueces River and the Rio Grande.', citationRef: 'CW02' },
    { id: 'cw1-q3', question: 'What did the 1848 treaty do?', options: ['It gave the United States much of Mexico’s land', 'It returned Texas to Mexico in exchange for a large payment', 'It banned slavery everywhere west of the Mississippi River', 'It made the Rio Grande part of Mexico’s interior'], correctIndex: 0, rationale: 'Mexico gave up 55 percent of its territory.', citationRef: 'CW04' },
    { id: 'cw1-q4', question: 'What did the Wilmot Proviso try to do?', options: ['Open all of the new western land to slavery for good', 'End the war before American troops reached the capital', 'Buy California from Mexico instead of fighting for it', 'Ban slavery in land won from Mexico'], correctIndex: 3, rationale: 'Wilmot wanted no slavery in the new territory.', citationRef: 'CW03' },
    { id: 'cw1-q5', question: 'Why did the new land worry both North and South?', options: ['It had no people living in it at all', 'New states could shift power in Congress', 'The treaty required the country to give it back within ten years', 'Britain claimed that it owned most of the area'], correctIndex: 1, rationale: 'Slave or free states would change the balance.', citationRef: 'cw1-2' },
  ],
  flashcards: [
    { id: 'cw1-fc1', term: 'James K. Polk', imageId: 'polk-portrait', definition: 'President from 1845 to 1849.', significance: 'He led the country into war with Mexico.' },
    { id: 'cw1-fc2', term: 'Manifest Destiny', definition: 'The belief that the country should spread west.', significance: 'It helped justify expansion.' },
    { id: 'cw1-fc3', term: 'Wilmot Proviso', definition: 'A plan to ban slavery in land from Mexico.', significance: 'It failed but sharpened the split.' },
    { id: 'cw1-fc4', term: 'Treaty of Guadalupe Hidalgo', definition: 'The 1848 peace treaty.', significance: 'It added California and the Southwest.' },
  ],
};
