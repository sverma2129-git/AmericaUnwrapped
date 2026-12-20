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
    { id: 'cw1-q1', question: 'What did believers in Manifest Destiny think?', options: ['Europe should found no new colonies in the Americas', 'The country was meant to spread across the continent', 'New western states should all ban slavery', 'The country should avoid alliances with Europe'], correctIndex: 1, rationale: 'It was the belief that the United States should spread to the Pacific.', citationRef: 'cw1-1' },
    { id: 'cw1-q2', question: 'Why did some Americans doubt Polk’s claim that Mexico started the war?', options: ['The fighting took place on land both countries claimed', 'The fighting began before Texas joined the Union', 'Mexican troops had been ordered into Louisiana', 'American ships had fired first at Veracruz'], correctIndex: 0, rationale: 'The first fighting was between the Nueces River and the Rio Grande, land Mexico also claimed.', citationRef: 'CW02' },
    { id: 'cw1-q3', question: 'What did the 1848 Treaty of Guadalupe Hidalgo do?', options: ['Mexico kept California but gave up Texas', 'Mexico sold southern Arizona for $10 million', 'The border was set at the Nueces River', 'Mexico gave up 55 percent of its territory'], correctIndex: 3, rationale: 'The United States gained California and most of the Southwest. The $10 million sale was the Gadsden Purchase of 1853.', citationRef: 'CW04' },
    { id: 'cw1-q4', question: 'What did the Wilmot Proviso propose?', options: ['Let settlers in new land vote on slavery', 'Extend the Missouri line to the Pacific', 'Ban slavery in any land won from Mexico', 'Pay Mexico for land instead of fighting'], correctIndex: 2, rationale: 'Wilmot wanted no slavery in the new territory. Letting settlers vote and extending the Missouri line were rival plans.', citationRef: 'CW03' },
    { id: 'cw1-q5', question: 'Why did the new land worry both North and South?', options: ['Britain still claimed the northern half of it', 'New states could tip the balance in Congress', 'New states would have to pay off the war debt', 'Settlers there could not vote for president'], correctIndex: 1, rationale: 'Each new slave or free state would change the balance of power in Congress.', citationRef: 'cw1-2' },
    { id: 'cw1-q6', question: 'The proposal above was most directly a response to which development?', quoteId: 'CW03', options: ['The rise of cotton farming in the Deep South', 'The war with Mexico and the land it might add', 'The 1846 treaty with Britain dividing Oregon', 'The growth of factories in New England towns'], correctIndex: 1, rationale: 'Wilmot offered it as an amendment to a bill paying for the war, so it applied to land won from Mexico.', citationRef: 'CW03' },
    { id: 'cw1-s1', question: 'Why did this proposal alarm many Southern leaders?', quoteId: 'CW03', options: ['It would keep slavery out of the new land and upset the balance in Congress', 'It would end slavery in the Southern states at once', 'It would give Mexico back its land', 'It would end the war with Mexico early'], correctIndex: 0, rationale: 'New slave or free states would change the balance of power in Congress, so the fight over the land became a fight over slavery.', citationRef: 'CW03' },
    { id: 'cw1-s2', question: 'Which rival plan would have let settlers vote on slavery themselves?', quoteId: 'CW03', options: ['The Treaty of Guadalupe Hidalgo', 'Popular sovereignty', 'The Emancipation Proclamation', 'The Gadsden Purchase'], correctIndex: 1, rationale: 'Letting settlers vote on slavery and extending the Missouri line were rival plans to the Wilmot Proviso.', citationRef: 'CW03' },
    { id: 'cw1-q7', question: 'A New York printmaker made this picture of the Battle of Buena Vista in 1847. How does it show the war?', imageId: 'buena-vista-1847', options: ['As a war to free enslaved people', 'As a costly defeat to mourn', 'As a proud national victory', 'As a crime against Mexico'], correctIndex: 2, rationale: 'It shows the Mexican army running. Prints like it sold the war at home as a string of victories, though some Americans opposed it.', citationRef: 'CW02' },
  ],
  flashcards: [
    { id: 'cw1-fc1', term: 'James K. Polk', imageId: 'polk-portrait', definition: 'President from 1845 to 1849.', significance: 'He led the country into war with Mexico.' },
    { id: 'cw1-fc2', term: 'Manifest Destiny', definition: 'The belief that the country should spread west.', significance: 'It helped justify expansion.' },
    { id: 'cw1-fc3', term: 'Wilmot Proviso', definition: 'A plan to ban slavery in land from Mexico.', significance: 'It failed but sharpened the split.' },
    { id: 'cw1-fc4', term: 'Treaty of Guadalupe Hidalgo', definition: 'The 1848 peace treaty.', significance: 'It added California and the Southwest.' },
  ],
};
