import { ChapterStudyData } from '@/types/study';

export const RV_INDEPENDENCE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-independence',
  bigQuestion: 'Why did the colonies declare independence?',
  whyItMatters: 'The reasons Congress gave in 1776 became the ideals Americans have argued over ever since.',
  whatYouWillLearn: ['How Congress moved from petition to independence.', 'What Common Sense argued.', 'What the Declaration promised and left out.'],
  briefing: {
    summary: 'In 1775 Congress raised an army and still asked the king for peace. The king declared a rebellion. Common Sense attacked monarchy in January 1776. Congress voted for independence on July 2 and approved the Declaration on July 4.',
    examTakeaways: [
      'Independence came more than a year after fighting began.',
      'Common Sense turned anger at Parliament against the king.',
      'The Declaration drew on natural rights and government by consent.',
    ],
    keyTerms: [
      {
        id: 'rv-olive-branch',
        term: 'Olive Branch Petition',
        definition: 'Congress’s 1775 request that the king restore harmony.',
        significance: 'Its failure weakened those who wanted to make peace.',
        examTip: 'Use it to show that independence was not the first goal.',
      },
      {
        id: 'rv-common-sense',
        term: 'Common Sense',
        imageId: 'common-sense-1776',
        definition: 'Thomas Paine’s 1776 pamphlet calling for an independent republic.',
        significance: 'It made the case in words ordinary people could follow.',
        examTip: 'Cite it as a cause of the shift in opinion.',
      },
      {
        id: 'rv-declaration',
        term: 'Declaration of Independence',
        imageId: 'declaration-trumbull',
        definition: 'The 1776 statement explaining why the colonies were leaving the empire.',
        significance: 'It set out rights and government by consent.',
        examTip: 'Know both its ideals and its limits.',
      },
      {
        id: 'rv-natural-rights',
        term: 'Natural rights',
        definition: 'Rights people have by nature, which a government does not grant and may not take.',
        significance: 'They went beyond the rights of British subjects.',
        examTip: 'Connect them to Locke.',
      },
      {
        id: 'rv-republic',
        term: 'Republic',
        definition: 'A state without a king, governed by elected representatives.',
        significance: 'It was the form of government Paine urged.',
        examTip: 'Contrast it with monarchy.',
      },
    ],
  },
  quiz: [
    { id: 'rv5-q1', question: 'Why did Congress send a petition while raising an army?', options: ['The king had already agreed to make peace', 'Delegates were split between war and peace', 'The army had no commander to lead it', 'France required the petition before giving aid'], correctIndex: 1, rationale: 'Some wanted bold action and others another try at peace, so Congress did both.', citationRef: 'rv5-2' },
    { id: 'rv5-q2', question: 'What did Bunker Hill show?', options: ['Militia could make victory costly', 'The British army could not take any high ground', 'The war would be over within a few weeks', 'The colonies had a navy stronger than Britain’s'], correctIndex: 0, rationale: 'The British took the hill but lost heavily.', citationRef: 'rv5-1' },
    { id: 'rv5-q3', question: 'How did Common Sense change the argument?', options: ['It blamed the quarrel only on colonial merchants', 'It asked for seats in the House of Commons', 'It attacked the king and monarchy itself', 'It urged colonists to wait until the king replied'], correctIndex: 2, rationale: 'Paine turned from complaints about Parliament to a case against monarchy.', citationRef: 'rv5-1' },
    { id: 'rv5-q4', question: 'Why did the vote on independence take weeks?', options: ['The British army had captured Congress', 'Washington refused to allow a vote', 'The king asked for more time to answer the delegates', 'Delegates needed new instructions from home'], correctIndex: 3, rationale: 'Delegations went back to their colonies before voting.', citationRef: 'rv5-2' },
    { id: 'rv5-q5', question: 'According to the Declaration, where does just power come from?', options: ['The right of kings to rule', 'The consent of the people governed', 'The wealth of those who own the most land', 'The strength of an army in the field'], correctIndex: 1, rationale: 'The document said governments derive their just powers from consent.', citationRef: 'RV13' },
    { id: 'rv5-q6', question: 'Why is the Declaration called a promise with limits?', options: ['Many people did not gain equal rights', 'It expired after the war ended in victory', 'It applied only to people born in Britain', 'Congress never voted to approve its final text'], correctIndex: 0, rationale: 'Slavery continued, and women and Native nations were left out.', citationRef: 'RV12' },
    { id: 'rv5-q7', question: 'The phrase in this source is an argument that government depends on', quoteId: 'RV13', options: ['the approval of a king', 'a written treaty with a foreign power', 'the agreement of those it rules', 'the control of trade by a single empire'], correctIndex: 2, rationale: 'Consent of the governed is the basis it names.', citationRef: 'RV13' },
    { id: 'rv5-s1', question: 'Which pamphlet of January 1776 helped make independence a popular idea?', quoteId: 'RV13', options: ['Letters from a Farmer in Pennsylvania', 'Common Sense', 'The Declaratory Act', 'A Modell of Christian Charity'], correctIndex: 1, rationale: 'Paine’s Common Sense attacked the king and monarchy itself, not only Parliament.', citationRef: 'RV13' },
    { id: 'rv5-s2', question: 'Whose rights did this promise leave out in practice?', quoteId: 'RV13', options: ['Enslaved people, women and Native nations', 'Only British officials in the colonies', 'Only landowners in Virginia', 'Only members of Congress'], correctIndex: 0, rationale: 'The promise had limits. Slavery continued, and women and Native nations did not gain equal rights.', citationRef: 'RV13' },
  ],
  flashcards: [
    { id: 'rv5-fc1', term: 'Richard Henry Lee', definition: 'The Virginian who moved for independence in June 1776.', significance: 'His motion passed on July 2.' },
    { id: 'rv5-fc2', term: 'Thomas Jefferson', definition: 'The main writer of the Declaration.', significance: 'Congress changed his draft before approving it.' },
    { id: 'rv5-fc3', term: 'Breed’s Hill', definition: 'The hill outside Boston where the Battle of Bunker Hill was mostly fought.', significance: 'British losses there were heavy.' },
    { id: 'rv5-fc4', term: 'Fort Ticonderoga', definition: 'A New York fort captured in May 1775.', significance: 'Its cannons helped force the British out of Boston.' },
  ],
};
