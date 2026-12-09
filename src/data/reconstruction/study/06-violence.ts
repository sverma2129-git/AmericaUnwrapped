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
    { id: 'rc6-q1', question: 'What did the Klan become after starting as a club?', options: ['A farmers’ trading group', 'A terrorist organization', 'A veterans’ pension office', 'A national political party'], correctIndex: 1, rationale: 'It attacked voters, teachers and leaders.', citationRef: 'RC17' },
    { id: 'rc6-q2', question: 'What were Klan members trying to stop?', options: ['The building of railroads across the South', 'The sale of cotton to buyers in Europe', 'Black citizens voting and holding office', 'Northern businesses from opening stores'], correctIndex: 2, rationale: 'Terror was aimed at political rights.', citationRef: 'RC18' },
    { id: 'rc6-q3', question: 'What did Grant do in South Carolina in 1871?', options: ['Used federal power against the Klan', 'Gave control of the state to former Confederates', 'Removed all federal officials from the state', 'Ended voting there for one full year'], correctIndex: 0, rationale: 'The new law let him act with force.', citationRef: 'rc6-2' },
    { id: 'rc6-q4', question: 'Where did a white force kill many Black men in 1873?', options: ['Memphis, Tennessee', 'Richmond, Virginia', 'Savannah, Georgia', 'Colfax, Louisiana'], correctIndex: 3, rationale: 'The attack followed a disputed election.', citationRef: 'rc6-3' },
    { id: 'rc6-q5', question: 'What did the Court say about the 14th Amendment in Cruikshank?', options: ['It had never been properly approved by the states', 'It limits states, not one citizen against another', 'It gave the army control of all elections', 'It applied only to people born in the North'], correctIndex: 1, rationale: 'This left private violence to state courts.', citationRef: 'RC20' },
  ],
  flashcards: [
    { id: 'rc6-fc1', term: 'Ku Klux Klan Act', definition: 'The 1871 law against groups that denied people their rights.', significance: 'Grant used it in South Carolina.' },
    { id: 'rc6-fc2', term: 'Habeas corpus', definition: 'The right to have a court check why you are being held.', significance: 'The 1871 law let the president suspend it.' },
    { id: 'rc6-fc3', term: 'Ulysses S. Grant', imageId: 'grant-portrait', definition: 'President from 1869 to 1877.', significance: 'He fought the Klan but did not always step in.' },
    { id: 'rc6-fc4', term: 'Disfranchise', definition: 'To take away the right to vote.', significance: 'Violence and new rules did this to many.' },
  ],
};
