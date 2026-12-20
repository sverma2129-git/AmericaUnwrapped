import { ChapterStudyData } from '@/types/study';

export const RV_TOWNSHEND_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-townshend',
  bigQuestion: 'How did resistance grow between 1767 and 1773?',
  whyItMatters: 'Colonists built the habits and networks they would later use to govern themselves.',
  whatYouWillLearn: ['What the Townshend duties taxed.', 'How the Boston Massacre was told.', 'Why committees of correspondence mattered.'],
  briefing: {
    summary: 'The Townshend Acts of 1767 taxed imported goods to pay royal officials. Colonists boycotted, and women made homespun cloth. Troops in Boston fired on a crowd in 1770. Parliament kept only the tea duty, and colonists formed committees of correspondence.',
    examTakeaways: [
      'Colonists judged a duty by its purpose.',
      'Boycotts drew women and families into politics.',
      'Pictures and committees spread the news from one colony to the next.',
    ],
    keyTerms: [
      {
        id: 'rv-townshend',
        term: 'Townshend Acts',
        definition: 'The 1767 laws putting duties on glass, paint, lead, paper and tea and tightening enforcement.',
        significance: 'They revived the boycott and the argument over consent.',
        examTip: 'Note that the revenue paid governors and judges.',
      },
      {
        id: 'rv-republicanism',
        term: 'Republicanism',
        definition: 'The belief that power corrupts and that free people need virtue and watchfulness.',
        significance: 'It made colonists read new laws as threats to liberty.',
        examTip: 'Use it to explain the ideas behind resistance.',
      },
      {
        id: 'rv-homespun',
        term: 'Homespun',
        definition: 'Cloth spun and woven at home in place of British imports.',
        significance: 'It made women’s work a political act.',
        examTip: 'Use it as evidence of wider participation.',
      },
      {
        id: 'rv-massacre',
        term: 'Boston Massacre',
        imageId: 'bloody-massacre-1770',
        definition: 'The shooting of March 5, 1770, in which soldiers killed five people.',
        significance: 'It became a symbol of British tyranny.',
        examTip: 'Analyze Revere’s engraving as propaganda.',
      },
      {
        id: 'rv-committees',
        term: 'Committees of correspondence',
        definition: 'Groups that shared news and arguments among towns and colonies.',
        significance: 'They linked resistance across a wide area.',
        examTip: 'Connect them to the First Continental Congress.',
      },
    ],
  },
  quiz: [
    { id: 'rv3-q1', question: 'Why did it matter that the duties would pay governors and judges?', options: ['Those officials would stop coming to the colonies', 'Assemblies would lose a source of control', 'Colonists would have to elect the judges', 'The money would go to fight France in Europe'], correctIndex: 1, rationale: 'Assemblies had used salaries to hold influence over royal officials.', citationRef: 'rv3-2' },
    { id: 'rv3-q2', question: 'How did Dickinson tell a lawful duty from an unlawful tax?', options: ['By whether it was meant to raise money', 'By how large the payment was each year', 'By whether the goods came from a British colony', 'By which court heard cases about it'], correctIndex: 0, rationale: 'He accepted duties that regulated trade but not those for revenue.', citationRef: 'RV07' },
    { id: 'rv3-q3', question: 'Why did the boycott widen who took part in politics?', options: ['Parliament gave women the right to vote', 'Only wealthy merchants were allowed to join it', 'It depended on what households bought', 'Soldiers forced every family to sign'], correctIndex: 2, rationale: 'A boycott of goods needs the people who buy and make them.', citationRef: 'rv3-2' },
    { id: 'rv3-q4', question: 'Why did Revere’s engraving matter?', options: ['It was an exact record of what happened', 'It persuaded soldiers to leave Boston that night', 'It was used in court to convict every soldier', 'It spread a one-sided view that stirred anger'], correctIndex: 3, rationale: 'The picture was propaganda, and it was reprinted widely.', citationRef: 'rv3-2' },
    { id: 'rv3-q5', question: 'What did Adams ask the jury to rely on?', options: ['The anger of the town', 'Facts and law, not feelings', 'The wishes of the king and his ministers', 'The reports printed in London newspapers'], correctIndex: 1, rationale: 'He said facts could not be changed by wishes or passions.', citationRef: 'RV08' },
    { id: 'rv3-q6', question: 'What did committees of correspondence make possible?', options: ['A shared response across many places', 'The collection of the tea duty by colonists', 'Trials for British officers in colonial courts', 'A standing army paid for by the towns'], correctIndex: 0, rationale: 'They carried news and arguments between towns and colonies.', citationRef: 'rv3-3' },
    { id: 'rv3-q7', question: 'Dickinson’s argument in this passage most directly challenges', quoteId: 'RV07', options: ['the right of colonies to elect assemblies', 'the use of boycotts to change a law', 'duties laid on the colonies for revenue', 'the settlement of land west of the mountains'], correctIndex: 2, rationale: 'He called such duties taxes like the Stamp Act.', citationRef: 'RV07' },
    { id: 'rv3-s1', question: 'Which kind of duty did Dickinson accept as lawful?', quoteId: 'RV07', options: ['Any duty collected by soldiers', 'Duties meant to regulate trade', 'Duties used to pay royal governors', 'Duties set by the king alone'], correctIndex: 1, rationale: 'He accepted duties that regulated trade but not those meant to raise money.', citationRef: 'RV07' },
    { id: 'rv3-s2', question: 'How did many colonists answer the Townshend duties?', quoteId: 'RV07', options: ['They elected new members of Parliament', 'They paid the duties without complaint', 'They asked France for troops', 'They boycotted British goods'], correctIndex: 3, rationale: 'Colonists boycotted imports, and women made homespun cloth to replace British cloth.', citationRef: 'RV07' },
  ],
  flashcards: [
    { id: 'rv3-fc1', term: 'John Dickinson', definition: 'The author of the letters from a Pennsylvania farmer.', significance: 'He argued against duties meant to raise money.' },
    { id: 'rv3-fc2', term: 'Crispus Attucks', definition: 'A dockworker of Wampanoag and African descent, killed in 1770.', significance: 'He was the first to die in the Boston Massacre.' },
    { id: 'rv3-fc3', term: 'Writs of assistance', definition: 'General warrants that let officials search for smuggled goods.', significance: 'They raised fears about private property.' },
    { id: 'rv3-fc4', term: 'Gaspée', definition: 'A British customs ship burned by Rhode Islanders in 1772.', significance: 'The inquiry that followed alarmed other colonies.' },
  ],
};
