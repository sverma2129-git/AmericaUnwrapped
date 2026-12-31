import { ChapterStudyData } from '@/types/study';

export const WAR_BEGINS_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-war-begins',
  bigQuestion: 'What was each side fighting for at the start?',
  whyItMatters: 'The war’s first goals were narrower than the ones it ended with.',
  whatYouWillLearn: ['How the war began.', 'Why it did not end quickly.', 'What Lincoln said the goal was.'],
  briefing: {
    summary:
      'The Confederacy fired on Fort Sumter in April 1861. Lincoln called for troops, and more states left. The South won at Bull Run. Shiloh and Antietam brought terrible losses in 1862. Lincoln said saving the Union came first.',
    examTakeaways: [
      'The start: Confederate guns opened fire on Fort Sumter on April 12, 1861.',
      'The balance: the North had more people, factories and railroads, but the South only had to hold out.',
      'The aim: at first, the Union fought to restore the country and not to end slavery.',
    ],
    keyTerms: [
      { id: 'fort-sumter', term: 'Fort Sumter', imageId: 'fort-sumter-1861', definition: 'A federal fort in the harbor at Charleston, South Carolina.', significance: 'Confederate guns fired on it on April 12, 1861, and the war began.', examTip: 'Add the result: Lincoln called for troops, and four more states left the Union.' },
      { id: 'bull-run', term: 'First Battle of Bull Run', definition: 'The first major battle of the war, fought in Virginia in July 1861.', significance: 'The Confederates won, and both sides saw that the war would be long.', examTip: 'It’s also called First Manassas, so watch for both names.' },
      { id: 'antietam', term: 'Antietam', definition: 'A September 1862 battle in Maryland that ended Lee’s first invasion of the North.', significance: 'About 22,700 men were killed, wounded or missing, the worst single day in American history.', examTip: 'Give the result: it gave Lincoln the victory he needed to announce emancipation.' },
      { id: 'king-cotton', term: 'King Cotton', definition: 'The Southern belief that the world needed its cotton so badly that Britain and France would back the Confederacy.', significance: 'The bet failed. Britain stayed neutral and found cotton in India and Egypt.', examTip: 'Use it to explain Confederate foreign policy and why it fell short.' },
      { id: 'trent-affair', term: 'Trent affair', definition: 'The 1861 crisis after a Union captain seized two Confederate envoys from a British ship.', significance: 'Lincoln’s government freed the envoys, and Britain stayed neutral.', examTip: 'Pair it with King Cotton to explain why Europe stayed out of the war.' },
      { id: 'border-states', term: 'Border states', definition: 'Delaware, Maryland, Missouri and Kentucky, slave states that stayed in the Union.', significance: 'Lincoln feared that losing them, above all Kentucky, could lose the war.', examTip: 'Use them to explain why Lincoln moved slowly against slavery.' },
    ],
  },
  quiz: [
    { id: 'cw4-q1', question: 'What did Lincoln do after Fort Sumter fell?', options: ['He offered to buy the freedom of enslaved people', 'He asked Congress to declare war on the Confederacy', 'He backed a compromise to restore the Missouri line', 'He called for 75,000 militia to put down the revolt'], correctIndex: 3, rationale: 'His April 15 proclamation called up the militia. He never asked for a declaration of war, since he did not treat the Confederacy as a country.', citationRef: 'CW17' },
    { id: 'cw4-q2', question: 'What did Lincoln mean when he called the war a people’s contest?', quoteId: 'CW18', options: ['A test of whether government by the people could last', 'A war that only volunteers, never draftees, would fight', 'A vote in each state on whether to stay in the Union', 'A war to free enslaved people across the South'], correctIndex: 0, rationale: 'He linked the war to whether self-government could survive.', citationRef: 'CW18' },
    { id: 'cw4-s1', question: 'What did Lincoln call for after Fort Sumter fell?', quoteId: 'CW18', options: ['A draft of every man', '75,000 militia to put down the revolt', 'A vote in each state', 'A truce with the Confederacy'], correctIndex: 1, rationale: 'His April 15 proclamation called up the militia.', citationRef: 'CW18' },
    { id: 'cw4-s2', question: 'What was one result of that call for troops?', quoteId: 'CW18', options: ['The war ended quickly', 'More states left the Union', 'Britain joined the North', 'Congress ended slavery'], correctIndex: 1, rationale: 'Lincoln called for troops, and more states left.', citationRef: 'CW18' },
    { id: 'cw4-q3', question: 'What did the Battle of Bull Run show in 1861?', options: ['That the Confederacy would collapse quickly', 'That the war would be long and costly', 'That Britain would enter the war for the South', 'That Union generals were ready to take Richmond'], correctIndex: 1, rationale: 'Both sides saw the war would be long and bloody.', citationRef: 'cw4-1' },
    { id: 'cw4-q4', question: 'What happened at Antietam in September 1862?', options: ['Grant took Vicksburg after a long siege', 'Lee won and moved on to Pennsylvania', 'Lee’s invasion of Maryland was stopped', 'Union troops captured the city of Richmond'], correctIndex: 2, rationale: 'It ended Lee’s invasion of Maryland at great cost.', citationRef: 'cw4-3' },
    { id: 'cw4-q5', question: 'Lincoln wrote this to Horace Greeley in August 1862. What did he put first?', quoteId: 'CW20', options: ['Ending slavery', 'Saving the Union', 'Winning in 1864', 'Holding the border'], correctIndex: 1, rationale: 'He called saving the Union his paramount object, above saving or destroying slavery.', citationRef: 'CW20' },
    { id: 'cw4-q6', question: 'Why did the South’s hope for British help fail?', options: ['Britain feared losing Canada and found cotton in India and Egypt', 'Britain had already joined the North in a formal alliance', 'The British government had banned all trade with the Americas', 'The Trent affair led Britain to declare war on the Confederate States'], correctIndex: 0, rationale: 'Britain did not want a war that could cost it Canada, it depended on American grain, and its mills found cotton elsewhere. The Trent crisis ended when Seward freed the envoys.', citationRef: 'cw4-5' },
    { id: 'cw4-q7', question: 'Senator James Hammond spoke these words in 1858. What did he assume?', quoteId: 'CW39', options: ['The North would soon build more cotton mills than Britain had', 'Cotton farming would soon spread into Kansas and the far western lands', 'Other nations needed Southern cotton too much to oppose the South', 'Southern planters would soon switch from cotton to wheat crops'], correctIndex: 2, rationale: 'Hammond thought Britain and other powers could not do without Southern cotton. The Confederacy built its foreign policy on that belief, and it proved wrong.', citationRef: 'CW39' },
  ],
  flashcards: [
    { id: 'cw4-fc1', term: 'Fort Sumter', imageId: 'fort-sumter-1861', definition: 'The fort in Charleston harbor where the first shots of the war were fired.', significance: 'Its garrison surrendered the next day, and Lincoln called for 75,000 troops.' },
    { id: 'cw4-fc2', term: 'Jefferson Davis', definition: 'The president of the Confederacy.', significance: 'Davis led a government that was formed to protect slavery.' },
    { id: 'cw4-fc3', term: 'Shiloh', definition: 'An April 1862 battle in Tennessee.', significance: 'It had more casualties than all of the country’s earlier wars combined.' },
    { id: 'cw4-fc4', term: 'Casualties', definition: 'Soldiers who are killed, wounded, captured or missing.', significance: 'The word covers more than deaths, so read battle numbers with care.' },
  ],
};
