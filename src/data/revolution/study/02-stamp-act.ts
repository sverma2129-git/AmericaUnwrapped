import { ChapterStudyData } from '@/types/study';

export const RV_STAMP_ACT_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-stamp-act',
  bigQuestion: 'How did colonists defeat the Stamp Act?',
  whyItMatters: 'The crisis set out the arguments about consent that both sides repeated until the war.',
  whatYouWillLearn: ['Why the Stamp Act was new.', 'How assemblies, merchants and crowds resisted.', 'What Parliament claimed when it gave way.'],
  briefing: {
    summary: 'The Stamp Act of 1765 laid a direct tax on printed paper. Colonists argued that only their own representatives could tax them. Delegates from nine colonies met, merchants stopped importing and crowds forced distributors to resign. In 1766 Parliament repealed the tax but passed the Declaratory Act.',
    examTakeaways: [
      'Colonists said only their own assemblies could tax them, because they elected no one to Parliament.',
      'Crowds, merchants and women all fought the Stamp Act, and every stamp seller quit.',
      'Parliament dropped the tax in 1766 but still claimed the power to make any law for the colonies.',
    ],
    keyTerms: [
      {
        id: 'rv-stamp-act',
        term: 'Stamp Act',
        imageId: 'stamp-repeal-1766',
        definition: 'The 1765 law that taxed newspapers, legal papers and even playing cards.',
        significance: 'It was the first direct tax that Parliament had put on the colonists.',
        examTip: 'Contrast it with a duty, which is a tax on trade.',
      },
      {
        id: 'rv-virtual-representation',
        term: 'Virtual representation',
        definition: 'The British claim that Parliament spoke for all subjects, even those who couldn’t vote for it.',
        significance: 'Colonists rejected it and said only their own elected assemblies could tax them.',
        examTip: 'Use it to explain the argument over taxation without representation.',
      },
      {
        id: 'rv-stamp-congress',
        term: 'Stamp Act Congress',
        definition: 'A meeting of delegates from nine colonies in New York in October 1765.',
        significance: 'The colonies said together that they couldn’t be taxed without their consent.',
        examTip: 'Note that they still called themselves loyal subjects of the king.',
      },
      {
        id: 'rv-sons-liberty',
        term: 'Sons of Liberty',
        definition: 'Groups of artisans and shopkeepers who led protests, sometimes with violence, from 1765.',
        significance: 'They scared every stamp seller into quitting, so the tax couldn’t be collected.',
        examTip: 'Use them as evidence that ordinary people drove the protests, not just leaders.',
      },
      {
        id: 'rv-declaratory',
        term: 'Declaratory Act',
        definition: 'The 1766 law saying Parliament could make laws for the colonies on any matter.',
        significance: 'Few colonists noticed it, because they were celebrating the end of the Stamp Act.',
        examTip: 'Explain why the fight wasn’t over: Britain gave up the tax but not the power.',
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
    { id: 'rv2-fc1', term: 'Patrick Henry', definition: 'The Virginia lawmaker who pushed resolutions against the Stamp Act.', significance: 'Henry’s stand encouraged other colonies to speak up.' },
    { id: 'rv2-fc2', term: 'Daughters of Liberty', definition: 'Women who refused to buy British goods and made their own cloth.', significance: 'The boycott couldn’t have worked without them, because women ran the household.' },
    { id: 'rv2-fc3', term: 'Andrew Oliver', definition: 'The man chosen to sell the stamps in Massachusetts.', significance: 'Oliver quit the day after a crowd attacked his property, and other sellers soon quit too.' },
    { id: 'rv2-fc4', term: 'Lord Rockingham', definition: 'The British leader whose government repealed the Stamp Act in 1766.', significance: 'Rockingham listened to London merchants who were losing money from the boycott.' },
  ],
};
