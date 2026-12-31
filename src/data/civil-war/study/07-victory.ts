import { ChapterStudyData } from '@/types/study';

export const VICTORY_STUDY_DATA: ChapterStudyData = {
  chapterId: 'cw-victory',
  bigQuestion: 'What did the Union win, and at what cost?',
  whyItMatters: 'The war ended slavery and the claim that states could leave, and left hard questions about rights.',
  whatYouWillLearn: ['How the war ended.', 'What Lincoln hoped for.', 'What changed for good.'],
  briefing: {
    summary:
      'Sherman took Atlanta in 1864, and Lincoln won again. Lee surrendered in April 1865. Booth killed Lincoln days later. The 13th Amendment ended slavery in December. At least 620,000 soldiers had died.',
    examTakeaways: [
      'The method: Grant and Sherman wrecked farms, railroads and supplies as well as armies.',
      'The peace: Lee surrendered in April 1865, and Grant let his soldiers go home.',
      'The change: the 13th Amendment ended slavery across the country in December 1865.',
    ],
    keyTerms: [
      { id: 'march', term: 'March to the Sea', imageId: 'sherman-railroad-1864', definition: 'Sherman’s 1864 march through Georgia from Atlanta to Savannah.', significance: 'His army wrecked railroads and supplies to break the South’s ability to fight.', examTip: 'Use it as an example of hard war, which targeted supplies as well as soldiers.' },
      { id: 'second-inaugural', term: 'Second Inaugural Address', imageId: 'second-inaugural-1865', definition: 'Lincoln’s speech of March 1865, near the end of the war.', significance: 'Lincoln named slavery as the cause of the war and asked for charity toward all.', examTip: 'Compare it with his 1862 letter to Horace Greeley, which put saving the Union first.' },
      { id: 'appomattox', term: 'Appomattox', definition: 'The Virginia village where Lee surrendered to Grant on April 9, 1865.', significance: 'Grant let Lee’s men go home if they promised not to fight again.', examTip: 'Remember that other Confederate armies gave up over the following weeks.' },
      { id: 'copperheads', term: 'Copperheads', definition: 'Northern Democrats who opposed the war and wanted peace with the South at once.', significance: 'They gained strength when the war went badly, then lost ground after Atlanta fell in 1864.', examTip: 'Republicans gave them the name. Contrast them with War Democrats, who backed Lincoln.' },
      { id: 'thirteenth', term: '13th Amendment', definition: 'The 1865 change to the Constitution that ended slavery in the whole country.', significance: 'It finished what the Emancipation Proclamation had begun.', examTip: 'Note the exception for punishment of crime, which states later used to force prisoners to work.' },
    ],
  },
  quiz: [
    { id: 'cw7-q1', question: 'What did Sherman do after taking Atlanta in 1864?', options: ['He turned north to defend Washington', 'He marched his army to the sea at Savannah', 'He signed a separate peace with Georgia’s governor', 'He took his army west to fight in Texas'], correctIndex: 1, rationale: 'His army wrecked railroads and supplies on the way.', citationRef: 'cw7-1' },
    { id: 'cw7-q2', question: 'What did Lincoln call for in his second inaugural address?', quoteId: 'CW32', options: ['Harsh punishment for Confederate leaders', 'Land for every freed family in the South', 'Malice toward none and charity for all', 'Payment to former owners for freed people'], correctIndex: 2, rationale: 'He asked the country to bind up its wounds.', citationRef: 'CW32' },
    { id: 'cw7-s1', question: 'Which event of April 1865 ended the major fighting?', quoteId: 'CW32', options: ['Lee’s surrender to Grant', 'Sherman’s march to Savannah', 'The fall of Fort Sumter', 'The battle of Antietam'], correctIndex: 0, rationale: 'Lee surrendered at Appomattox, and his soldiers could go home if they promised not to fight again.', citationRef: 'CW32' },
    { id: 'cw7-s2', question: 'What happened days after Lee’s surrender?', quoteId: 'CW32', options: ['The 13th Amendment was ratified', 'Booth killed Lincoln at Ford’s Theatre', 'Sherman took Atlanta', 'Lincoln won reelection'], correctIndex: 1, rationale: 'Lincoln was shot by John Wilkes Booth, and the 13th Amendment followed in December.', citationRef: 'CW32' },
    { id: 'cw7-q3', question: 'What did Grant’s terms at Appomattox let Lee’s soldiers do?', options: ['Join the Union army and keep their old rank and pay', 'Keep fighting until Johnston surrendered', 'Stand trial for treason in federal court', 'Go home if they promised not to fight again'], correctIndex: 3, rationale: 'They could return home if they kept their paroles.', citationRef: 'CW33' },
    { id: 'cw7-q4', question: 'Who shot Lincoln at Ford’s Theatre?', options: ['John Wilkes Booth, an actor', 'Lewis Powell, a Confederate veteran', 'Jefferson Davis, the Confederate president', 'Mary Surratt, who ran a boardinghouse'], correctIndex: 0, rationale: 'Booth backed the South. Powell attacked Secretary of State Seward the same night.', citationRef: 'cw7-1' },
    { id: 'cw7-q5', question: 'What did the 13th Amendment do?', options: ['It made everyone born in the country a citizen', 'It barred states from denying votes by race', 'It ended slavery, except as punishment for crime', 'It gave each freed family forty acres of Southern land'], correctIndex: 2, rationale: 'It was ratified in December 1865. Citizenship came with the 14th Amendment and voting with the 15th.', citationRef: 'CW34' },
    { id: 'cw7-q6', question: 'In his second inaugural, Lincoln said the words above. What interest did he mean?', quoteId: 'CW31', options: ['The tariff', 'Slavery', 'States’ rights', 'Western land'], correctIndex: 1, rationale: 'He had just described slavery as a peculiar and powerful interest.', citationRef: 'CW31' },
    { id: 'cw7-q7', question: 'This picture shows Sherman’s men tearing up a railroad in 1864. What was the goal?', imageId: 'sherman-railroad-1864', options: ['To stop Northern settlers from moving south', 'To build a new line for the Union army', 'To punish Georgia for being the first state to secede', 'To destroy the South’s ability to keep fighting'], correctIndex: 3, rationale: 'Sherman wrecked railroads and supplies so the Confederacy could not feed or move its armies.', citationRef: 'cw7-1' },
    { id: 'cw7-q8', question: 'Which Union advantage mattered more and more as the war dragged on?', options: ['The North had fewer railroads to defend from raids', 'Britain sent troops and supplies to help the Union', 'Southern farms grew far more food for soldiers than Northern farms', 'The Union could replace its losses, and the South could not'], correctIndex: 3, rationale: 'The North had more than twice as many people, and immigrants kept arriving. Grant pressed on despite huge losses because he knew the Confederacy could not refill its ranks.', citationRef: 'cw7-9' },
    { id: 'cw7-q9', question: 'Why did the fall of Atlanta matter for the 1864 election?', options: ['It raised Northern hopes and weakened calls for an early peace', 'It forced McClellan to drop out of the race for president in October', 'It ended the fighting, so soldiers could go home to vote', 'It let Lincoln promise immediate peace talks with the South'], correctIndex: 0, rationale: 'Antiwar Democrats, called Copperheads, wanted peace at once. After Atlanta fell, Northerners saw the war could be won, and Lincoln carried all but three states.', citationRef: 'cw7-9' },
  ],
  flashcards: [
    { id: 'cw7-fc1', term: 'William T. Sherman', definition: 'The Union general who captured Atlanta in September 1864.', significance: 'The victory helped Lincoln win a second term, and then Sherman marched to the sea.' },
    { id: 'cw7-fc2', term: 'Appomattox', imageId: 'appomattox-surrender-print', definition: 'The village in Virginia where Lee surrendered on April 9, 1865.', significance: 'It marked the end for the Confederacy’s main army.' },
    { id: 'cw7-fc3', term: 'John Wilkes Booth', definition: 'The actor who shot Lincoln at Ford’s Theatre.', significance: 'Booth struck five days after Lee’s surrender, so Lincoln never led the peace.' },
    { id: 'cw7-fc4', term: '13th Amendment', definition: 'The amendment that ended slavery.', significance: 'The states ratified it in December 1865.' },
  ],
};
