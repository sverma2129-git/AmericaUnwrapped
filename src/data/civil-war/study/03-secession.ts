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
    { id: 'cw3-q1', question: 'What did Lincoln mean in 1858 by the words above?', quoteId: 'CW10', options: ['The Union should let the Southern states leave', 'Popular sovereignty would settle the issue in time', 'The country could not stay half slave and half free', 'The Supreme Court should decide slavery for all'], correctIndex: 2, rationale: 'He was warning that the split over slavery could not last forever.', citationRef: 'CW10' },
    { id: 'cw3-q2', question: 'What did John Brown hope his 1859 raid would do?', options: ['Force Congress to repeal the 1850 law', 'Start an uprising of enslaved people', 'Seize Kansas for the free-state side', 'Win support for Lincoln’s campaign'], correctIndex: 1, rationale: 'He hoped to arm a slave uprising. It did not happen.', citationRef: 'cw3-1' },
    { id: 'cw3-q3', question: 'What was Lincoln’s position on slavery in 1860?', options: ['End slavery in every state as soon as possible', 'Let settlers in each territory vote on slavery', 'Protect slavery in every territory by federal law', 'Stop slavery from spreading to new territories'], correctIndex: 3, rationale: 'He did not run on ending slavery where it existed. The other answers match the other 1860 positions: abolitionists, Douglas and Breckinridge.', citationRef: 'CW12' },
    { id: 'cw3-q4', question: 'In its declaration of secession, what did Mississippi say its position was tied to?', quoteId: 'CW14', options: ['The institution of slavery', 'High tariffs on imported goods', 'The rights of states in general', 'Federal spending on railroads'], correctIndex: 0, rationale: 'Its declaration says so in plain words.', citationRef: 'CW14' },
    { id: 'cw3-q5', question: 'What did Lincoln say in his first inaugural address?', options: ['He would let states leave if their voters approved it', 'He would free enslaved people in the seceded states', 'He would not interfere with slavery where it existed', 'He would call up troops to invade the South at once'], correctIndex: 2, rationale: 'He tried to reassure the South while saying secession was not legal.', citationRef: 'CW12' },
    { id: 'cw3-q6', question: 'Confederate Vice President Alexander Stephens said the words above in March 1861. What does the speech show?', quoteId: 'CW15', options: ['The Confederacy was formed mainly to lower tariffs', 'Confederate leaders openly tied their cause to slavery', 'Southern leaders planned to end slavery gradually', 'The South left mainly to protect states’ rights in general'], correctIndex: 1, rationale: 'Stephens said the new government rested on slavery and white supremacy.', citationRef: 'CW15' },
    { id: 'cw3-q7', question: 'South Carolina’s 1860 declaration gave what reason for leaving the Union?', quoteId: 'CW13', options: ['Federal taxes on cotton exports', 'Northern hostility to slavery', 'Lincoln’s plan to end slavery at once', 'The loss of Southern seats in Congress'], correctIndex: 1, rationale: 'The declaration blamed the free states’ growing hostility to slavery. Lincoln had no plan to end slavery where it existed.', citationRef: 'CW13' },
  ],
  flashcards: [
    { id: 'cw3-fc1', term: 'John Brown', imageId: 'john-brown-1859', definition: 'An abolitionist who raided Harpers Ferry.', significance: 'He was hanged in 1859.' },
    { id: 'cw3-fc2', term: 'Election of 1860', definition: 'Lincoln’s victory over a divided field.', significance: 'It set off secession.' },
    { id: 'cw3-fc3', term: 'Secession', definition: 'Leaving the Union.', significance: 'South Carolina went first.' },
    { id: 'cw3-fc4', term: 'Cornerstone Speech', definition: 'Stephens’s 1861 speech about the new government.', significance: 'It rested the Confederacy on racial inequality.' },
  ],
};
