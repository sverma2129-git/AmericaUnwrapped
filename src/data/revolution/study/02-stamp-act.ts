import { ChapterStudyData } from '@/types/study';

export const RV_STAMP_ACT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-stamp-act',
  bigQuestion: 'How did colonists defeat the Stamp Act?',
  whyItMatters: 'The crisis set out the arguments about consent that both sides repeated until the war.',
  whatYouWillLearn: ['Why the Stamp Act was new.', 'How assemblies, merchants and crowds resisted.', 'What Parliament claimed when it gave way.'],
  briefing: {
    summary: 'The Stamp Act of 1765 laid a direct tax on printed paper. Colonists argued that only their own representatives could tax them. Delegates from nine colonies met, merchants stopped importing and crowds forced distributors to resign. In 1766 Parliament repealed the tax but passed the Declaratory Act.',
    examTakeaways: [
      'Direct tax and virtual representation were the heart of the dispute.',
      'Resistance came from elites, merchants and ordinary people at once.',
      'Repeal did not end Parliament’s claim to power.',
    ],
    keyTerms: [
      {
        id: 'rv-stamp-act',
        term: 'Stamp Act',
        imageId: 'stamp-repeal-1766',
        definition: 'The 1765 law that taxed newspapers, legal papers and other printed items.',
        significance: 'It was the first direct tax Parliament laid on the colonists.',
        examTip: 'Contrast it with a duty on trade.',
      },
      {
        id: 'rv-virtual-representation',
        term: 'Virtual representation',
        definition: 'The idea that members of Parliament spoke for all British subjects, even those who did not vote for them.',
        significance: 'Colonists rejected it.',
        examTip: 'Set it against actual representation in colonial assemblies.',
      },
      {
        id: 'rv-stamp-congress',
        term: 'Stamp Act Congress',
        definition: 'A meeting of delegates from nine colonies in New York in October 1765.',
        significance: 'It was a joint statement of colonial rights.',
        examTip: 'Link it to the Albany Plan and the Continental Congress.',
      },
      {
        id: 'rv-sons-liberty',
        term: 'Sons of Liberty',
        definition: 'Groups that organized protest, sometimes with violence, starting in 1765.',
        significance: 'They made the tax impossible to collect.',
        examTip: 'Use them as evidence of popular action.',
      },
      {
        id: 'rv-declaratory',
        term: 'Declaratory Act',
        definition: 'The 1766 law claiming Parliament could bind the colonies in all cases.',
        significance: 'It left the main dispute open.',
        examTip: 'Explain why repeal was not a settlement.',
      },
    ],
  },
  quiz: [
    { id: 'rv2-q1', question: 'What made the Stamp Act different from earlier duties?', options: ['It applied only to goods from France', 'It was passed by colonial assemblies', 'It taxed people inside the colonies directly', 'It could be paid in paper money or tobacco leaf'], correctIndex: 2, rationale: 'Earlier duties worked through trade. This tax fell directly on people in the colonies.', citationRef: 'rv2-2' },
    { id: 'rv2-q2', question: 'Why did colonists reject virtual representation?', options: ['They had not chosen anyone in Parliament', 'Parliament had refused to meet for several years', 'Colonial voters already elected members to the House of Commons', 'They wanted the king alone to set all their taxes'], correctIndex: 0, rationale: 'To them, only representatives they elected could consent for them.', citationRef: 'rv2-2' },
    { id: 'rv2-q3', question: 'What did the Stamp Act Congress show about the colonies?', options: ['They were ready to declare their independence', 'They could not agree on anything', 'They wished to join the French empire', 'They could act together to defend rights'], correctIndex: 3, rationale: 'Nine colonies sent delegates who agreed on a statement of rights while staying loyal.', citationRef: 'RV04' },
    { id: 'rv2-q4', question: 'How did crowd action affect the law?', options: ['It persuaded the colonists to pay', 'No one was left to sell the stamps', 'It led Parliament to double the tax at once', 'It ended all trade between colonies'], correctIndex: 1, rationale: 'By November the twelve original distributors had resigned.', citationRef: 'rv2-2' },
    { id: 'rv2-q5', question: 'Why did British merchants want the act repealed?', options: ['They had to pay for the stamps themselves in London', 'They hoped to move their firms to Boston', 'The boycott was destroying their sales', 'They believed colonists should sit in Parliament'], correctIndex: 2, rationale: 'Colonists had stopped buying British goods, and merchants told Parliament they faced ruin. They cared about their sales more than about colonists’ rights.', citationRef: 'rv2-2' },
    { id: 'rv2-q6', question: 'What did the Declaratory Act mean for the dispute?', options: ['The argument over power was not settled', 'Parliament promised never to tax the colonies again', 'Colonial assemblies gained equal power with Parliament', 'The king took over all lawmaking for America'], correctIndex: 0, rationale: 'Parliament gave up one tax but kept its claim to full authority.', citationRef: 'RV05' },
    { id: 'rv2-q7', question: 'The position in this resolution most directly led colonists to', quoteId: 'RV04', options: ['ask France to govern them', 'give up their own elected assemblies', 'accept duties as long as they were small ones', 'reject later taxes passed without consent'], correctIndex: 3, rationale: 'The same rule was used against the Townshend duties and the tea tax.', citationRef: 'RV04' },
    { id: 'rv2-s1', question: 'Which claim did Parliament make in 1766 in answer to this position?', quoteId: 'RV04', options: ['That it would never tax the colonies again', 'That colonial assemblies were equal to it', 'That it held full authority to make laws for the colonies', 'That the king alone could make colonial laws'], correctIndex: 2, rationale: 'The Declaratory Act repealed one tax but kept Parliament’s claim to full power over the colonies.', citationRef: 'RV04' },
    { id: 'rv2-s2', question: 'Which action in 1765 put this principle into practice?', quoteId: 'RV04', options: ['Merchants stopped importing British goods', 'Delegates declared independence', 'Parliament added a duty on sugar', 'The king closed the port of Boston'], correctIndex: 0, rationale: 'Merchants’ boycotts cut British sales, and crowds forced stamp distributors to resign.', citationRef: 'RV04' },
  ],
  flashcards: [
    { id: 'rv2-fc1', term: 'Patrick Henry', definition: 'The Virginian who pushed resolutions against the Stamp Act.', significance: 'Virginia’s stand encouraged other colonies.' },
    { id: 'rv2-fc2', term: 'Daughters of Liberty', definition: 'Women who refused British goods and made their own cloth.', significance: 'They gave the boycott its strength at home.' },
    { id: 'rv2-fc3', term: 'Andrew Oliver', definition: 'The Massachusetts stamp distributor forced to resign.', significance: 'His resignation set a pattern.' },
    { id: 'rv2-fc4', term: 'Lord Rockingham', definition: 'The British leader whose government repealed the act.', significance: 'A change of government helped the colonists.' },
  ],
};
