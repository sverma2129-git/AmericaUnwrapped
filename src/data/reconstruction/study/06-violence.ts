import { ChapterStudyData } from '@/types/study';

export const VIOLENCE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-violence',
  bigQuestion: 'Why did protection fail?',
  whyItMatters: 'Terror and court rulings took back much of what the amendments promised.',
  whatYouWillLearn: ['What the Klan did.', 'How Congress and Grant responded.', 'What the Court ruled after Colfax.'],
  briefing: {
    summary:
      'The Klan used terror against voters and officeholders. The Enforcement Acts let Grant use the army, and the Klan was weakened. In 1873, many Black men were killed at Colfax. In 1876, the Court limited federal power over private attackers.',
    examTakeaways: [
      'The aim: terror to stop Black voting.',
      'The response: the Enforcement Acts and the army.',
      'The limit: United States v. Cruikshank.',
    ],
    keyTerms: [
      { id: 'rc-klan', term: 'Ku Klux Klan', imageId: 'klan-nast-1874', definition: 'A secret group that used terror against Black people and Republicans.', significance: 'It aimed to end Black political power.', examTip: 'Describe its political goal.' },
      { id: 'rc-enforcement', term: 'Enforcement Acts', imageId: 'grant-portrait', definition: 'Laws of 1870 and 1871 against political violence.', significance: 'They let the president use the army.', examTip: 'They worked for a time.' },
      { id: 'rc-colfax', term: 'Colfax Massacre', definition: 'The 1873 killing of many Black men in Louisiana.', significance: 'It was the deadliest such attack of the era.', examTip: 'Pair it with Cruikshank.' },
      { id: 'rc-cruikshank', term: 'United States v. Cruikshank', definition: 'An 1876 ruling that limited federal power.', significance: 'Private attackers were left to state courts.', examTip: 'Use it to show how courts weakened rights.' },
    ],
  },
  quiz: [
    { id: 'rc6-q1', question: 'What did the Klan become after it started in 1865?', quoteId: 'RC17', options: ['A political party that ran candidates for Congress', 'A terrorist group that attacked Republicans', 'A veterans’ group that sought pensions', 'A farmers’ group that bought supplies'], correctIndex: 1, rationale: 'It used terror against Black citizens and their white allies.', citationRef: 'RC17' },
    { id: 'rc6-q2', question: 'What were Klan members trying to stop?', options: ['Black citizens voting and holding office', 'Northern businesses opening in the South', 'Railroads being built across the South', 'Cotton sales to buyers in Britain'], correctIndex: 0, rationale: 'They attacked people for voting, running for office and serving.', citationRef: 'RC18' },
    { id: 'rc6-q3', question: 'What did Grant do in South Carolina in 1871?', options: ['He handed the state to former Confederates', 'He pulled federal officials out of the state', 'He suspended elections there for a year', 'He used federal power against the Klan'], correctIndex: 3, rationale: 'He used the 1871 law to send troops and suspend habeas corpus.', citationRef: 'rc6-2' },
    { id: 'rc6-q4', question: 'Where did a white force kill many Black men in 1873?', options: ['Memphis, Tennessee', 'New Orleans, Louisiana', 'Colfax, Louisiana', 'Hamburg, South Carolina'], correctIndex: 2, rationale: 'At least 60 and perhaps 150 men died at Colfax. Memphis and New Orleans were 1866, Hamburg 1876.', citationRef: 'rc6-3' },
    { id: 'rc6-q5', question: 'What did the Court rule about the 14th Amendment in Cruikshank?', quoteId: 'RC20', options: ['It had never been properly ratified by the states', 'It limits states, not one citizen acting against another', 'It gave the federal army full control over Southern elections', 'It protected only people born in the North'], correctIndex: 1, rationale: 'So the attackers at Colfax could not be punished under it.', citationRef: 'RC20' },
    { id: 'rc6-s1', question: 'Which event of 1873 led to this case?', quoteId: 'RC20', options: ['The killing of many Black men at Colfax', 'The Memphis riot', 'The impeachment of Johnson', 'The Compromise of 1877'], correctIndex: 0, rationale: 'At least 60 Black men died at Colfax, Louisiana, and the Court’s ruling meant the attackers could not be punished under the 14th Amendment.', citationRef: 'RC20' },
    { id: 'rc6-s2', question: 'What effect did this ruling have on Black Southerners?', quoteId: 'RC20', options: ['It gave the army full control of elections', 'It limited federal power over private attackers', 'It ended the Klan', 'It made the 14th Amendment void'], correctIndex: 1, rationale: 'The Court said the amendment limited states, not private citizens, so federal protection against attackers was weaker.', citationRef: 'RC20' },
    { id: 'rc6-q6', question: 'What was Thomas Nast’s purpose in this 1874 cartoon?', imageId: 'klan-nast-1874', options: ['To push the North to protect Black Southerners', 'To show that Reconstruction had succeeded', 'To defend the White League and its use of force at the polls', 'To call for an end to Black voting'], correctIndex: 0, rationale: 'Nast drew for Harper’s Weekly, a Republican magazine. He wanted Northern readers to see that violence was undoing freedom.', citationRef: 'rc6-1' },
  ],
  flashcards: [
    { id: 'rc6-fc1', term: 'Ku Klux Klan Act', definition: 'The 1871 law against groups that denied people their rights.', significance: 'Grant used it in South Carolina.' },
    { id: 'rc6-fc2', term: 'Habeas corpus', definition: 'The right to have a court check why you are being held.', significance: 'The 1871 law let the president suspend it.' },
    { id: 'rc6-fc3', term: 'Ulysses S. Grant', imageId: 'grant-portrait', definition: 'President from 1869 to 1877.', significance: 'He fought the Klan but did not always step in.' },
    { id: 'rc6-fc4', term: 'Disfranchise', definition: 'To take away the right to vote.', significance: 'Violence and new rules did this to many.' },
  ],
};
