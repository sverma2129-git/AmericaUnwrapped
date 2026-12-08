import { ChapterStudyData } from '@/types/study';

export const SECESSION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-secession',
  bigQuestion: 'Why did Southern states leave the Union?',
  whyItMatters: 'People still argue about why the states left, and the states wrote their reasons down.',
  whatYouWillLearn: ['What John Brown tried to do.', 'What happened after the 1860 election.', 'What the seceding states said.'],
  briefing: {
    summary:
      'Lincoln warned in 1858 that a divided house could not stand. John Brown’s 1859 raid frightened the South. Lincoln won in 1860. Seven states then left, and their own words pointed to slavery. Lincoln refused to accept secession.',
    examTakeaways: [
      'The trigger: a Republican won in 1860.',
      'The reason: secession statements named slavery.',
      'The standoff: Lincoln would not accept that states could leave.',
    ],
    keyTerms: [
      { id: 'secession', term: 'Secession', definition: 'A state leaving the Union.', significance: 'Seven states left before Lincoln took office.', examTip: 'Four more left after the war began.' },
      { id: 'harpers-ferry', term: 'Harpers Ferry raid', imageId: 'john-brown-1859', definition: 'John Brown’s 1859 attack on a federal arsenal.', significance: 'It deepened fear and distrust.', examTip: 'Use it as a cause, not as the start of the war.' },
      { id: 'confederacy', term: 'Confederate States', definition: 'The government formed by the seceding states.', significance: 'Jefferson Davis was its president.', examTip: 'Its vice president was Alexander Stephens.' },
      { id: 'house-divided', term: 'House Divided speech', definition: 'Lincoln’s 1858 warning about the split over slavery.', significance: 'It made his view widely known.', examTip: 'He gave it while running for the Senate.' },
    ],
  },
  quiz: [
    { id: 'cw3-q1', question: 'What did Lincoln warn in 1858?', options: ['That the western lands were too large to be governed well', 'That Britain would soon try to recover its old colonies', 'That a divided house cannot stand', 'That banks would fail'], correctIndex: 2, rationale: 'He was speaking about the split over slavery.', citationRef: 'CW10' },
    { id: 'cw3-q2', question: 'What did John Brown hope his raid would do?', options: ['Force Congress to pass the Compromise of 1850 again', 'Start a slave uprising', 'Win him the Republican nomination for president', 'Capture the city of Washington and hold it'], correctIndex: 1, rationale: 'He hoped enslaved people would rise up.', citationRef: 'cw3-1' },
    { id: 'cw3-q3', question: 'What was Lincoln’s position on slavery in 1860?', options: ['He wanted to end it in every state at once by order', 'He wanted every new territory to be open to it', 'He had never said anything in public about it', 'He wanted to stop it from spreading'], correctIndex: 3, rationale: 'He did not run on ending it where it existed.', citationRef: 'CW12' },
    { id: 'cw3-q4', question: 'What did Mississippi tie its position to?', options: ['Slavery', 'The price of tariffs on goods from Europe', 'The building of a railroad to California', 'The right of the president to appoint judges'], correctIndex: 0, rationale: 'Its declaration says so in plain words.', citationRef: 'CW14' },
    { id: 'cw3-q5', question: 'What did Lincoln say in his first inaugural?', options: ['He would free all enslaved people before the year ended', 'He would let the seceding states go in peace forever', 'He would not interfere with slavery where it existed', 'He would move the capital to the North'], correctIndex: 2, rationale: 'He tried to reassure the South while rejecting secession.', citationRef: 'CW12' },
  ],
  flashcards: [
    { id: 'cw3-fc1', term: 'John Brown', imageId: 'john-brown-1859', definition: 'An abolitionist who raided Harpers Ferry.', significance: 'He was hanged in 1859.' },
    { id: 'cw3-fc2', term: 'Election of 1860', definition: 'Lincoln’s victory over a divided field.', significance: 'It set off secession.' },
    { id: 'cw3-fc3', term: 'Secession', definition: 'Leaving the Union.', significance: 'South Carolina went first.' },
    { id: 'cw3-fc4', term: 'Cornerstone Speech', definition: 'Stephens’s 1861 speech about the new government.', significance: 'It rested the Confederacy on racial inequality.' },
  ],
};
