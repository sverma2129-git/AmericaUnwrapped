import { ChapterStudyData } from '@/types/study';

export const RV_BREAKING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-breaking',
  bigQuestion: 'How did a quarrel over tea become a war?',
  whyItMatters: 'Between 1773 and 1775 Patriots stopped only protesting and began to govern and to fight.',
  whatYouWillLearn: ['Why colonists refused cheap tea.', 'How punishment united the colonies.', 'What happened at Lexington and Concord.'],
  briefing: {
    summary: 'The Tea Act lowered the price of tea but kept the duty. Boston men destroyed the tea, and Parliament closed the port and took control of Massachusetts. Twelve colonies met in Congress and backed a boycott. Fighting began at Lexington and Concord in April 1775.',
    examTakeaways: [
      'The issue with tea was the right to tax, not the price.',
      'The Coercive Acts turned one colony’s problem into a common cause.',
      'Patriot committees and militias held real power before the war.',
    ],
    keyTerms: [
      {
        id: 'rv-tea-act',
        term: 'Tea Act',
        definition: 'The 1773 law letting the East India Company sell tea directly to the colonies.',
        significance: 'Cheaper tea still carried the duty.',
        examTip: 'Explain why a lower price did not end protest.',
      },
      {
        id: 'rv-coercive',
        term: 'Coercive Acts',
        imageId: 'excise-man-1774',
        definition: 'The 1774 laws punishing Massachusetts, called the Intolerable Acts by colonists.',
        significance: 'They drew other colonies to Boston’s side.',
        examTip: 'Name one act and its effect.',
      },
      {
        id: 'rv-first-congress',
        term: 'First Continental Congress',
        definition: 'The 1774 meeting of delegates from twelve colonies in Philadelphia.',
        significance: 'It organized a boycott and stated colonial rights.',
        examTip: 'Note that it did not declare independence.',
      },
      {
        id: 'rv-minutemen',
        term: 'Minutemen',
        definition: 'Militiamen ready to turn out quickly.',
        significance: 'They met British troops in April 1775.',
        examTip: 'Use them to show preparation before war.',
      },
      {
        id: 'rv-lexington',
        term: 'Lexington and Concord',
        imageId: 'lexington-doolittle',
        definition: 'The first battles of the war, on April 19, 1775.',
        significance: 'Armed conflict began more than a year before independence.',
        examTip: 'Place it before the Declaration on a timeline.',
      },
    ],
  },
  quiz: [
    { id: 'rv4-q1', question: 'Why did many colonists refuse the cheaper tea?', options: ['The tea had spoiled during the long voyage', 'Dutch merchants had banned British ships', 'The price was higher than any tea sold before', 'Buying it would accept the right to tax them'], correctIndex: 3, rationale: 'The duty came with the tea, so buying it conceded Parliament’s claim.', citationRef: 'rv4-4' },
    { id: 'rv4-q2', question: 'What did the destruction of the tea show?', options: ['That the governor supported the protest', 'That some would break the law to resist', 'That every Patriot agreed on destroying property', 'That merchants had given up on the boycott'], correctIndex: 1, rationale: 'The men destroyed private property rather than let the duty be paid, though not all Patriots approved.', citationRef: 'rv4-1' },
    { id: 'rv4-q3', question: 'Why did the Coercive Acts fail to isolate Massachusetts?', options: ['Others feared the same could happen to them', 'The acts were never put into effect', 'Parliament repealed them within a single month', 'The other colonies had already left the empire'], correctIndex: 0, rationale: 'If Parliament could remake one government, it could remake any.', citationRef: 'rv4-4' },
    { id: 'rv4-q4', question: 'What did the First Continental Congress do?', options: ['Declared the colonies independent', 'Accepted the tea duty as lawful', 'Organized a boycott to win back rights', 'Raised a tax to pay for the destroyed tea'], correctIndex: 2, rationale: 'The delegates stated their rights and halted trade while still calling themselves British subjects.', citationRef: 'rv4-2' },
    { id: 'rv4-q5', question: 'What was happening to royal authority in 1774 and 1775?', options: ['It grew stronger in the countryside', 'Patriot bodies were taking it over', 'It passed to the assemblies of the West Indies', 'It was unchanged outside the town of Boston'], correctIndex: 1, rationale: 'Committees and a Provincial Congress took over government.', citationRef: 'rv4-4' },
    { id: 'rv4-q6', question: 'Why did British troops march to Concord?', options: ['To seize military supplies', 'To collect the unpaid duty on tea', 'To meet delegates sent by the Continental Congress', 'To arrest every member of the town meeting'], correctIndex: 0, rationale: 'Gage wanted to take the stored munitions.', citationRef: 'rv4-3' },
    { id: 'rv4-q7', question: 'The argument in this resolution rests on the claim that', quoteId: 'RV10', options: ['the king holds all power to make law', 'Parliament may tax whomever it protects', 'free people share in making their laws', 'only landowners in Britain should be heard'], correctIndex: 2, rationale: 'It ties liberty to a voice in the legislature.', citationRef: 'RV10' },
    { id: 'rv4-s1', question: 'Which act of Parliament in 1774 made this argument urgent?', quoteId: 'RV10', options: ['The Coercive Acts, which closed Boston’s port', 'The Stamp Act', 'The Proclamation of 1763', 'The Sugar Act'], correctIndex: 0, rationale: 'Parliament closed the port and took control of Massachusetts, so others feared the same could happen to them.', citationRef: 'RV10' },
    { id: 'rv4-s2', question: 'How did Congress act on this resolution?', quoteId: 'RV10', options: ['It declared independence', 'It raised an army and chose Washington', 'It backed a boycott of British goods', 'It accepted the tea duty'], correctIndex: 2, rationale: 'The delegates stated their rights and halted trade while still calling themselves British subjects.', citationRef: 'RV10' },
  ],
  flashcards: [
    { id: 'rv4-fc1', term: 'Boston Port Act', definition: 'The law that closed Boston’s harbor in 1774.', significance: 'It hurt the whole town for the act of some.' },
    { id: 'rv4-fc2', term: 'Quebec Act', definition: 'The 1774 law that enlarged Quebec and tolerated Catholics.', significance: 'Many colonists saw it as another threat.' },
    { id: 'rv4-fc3', term: 'Continental Association', definition: 'The agreement to stop trade with Britain, enforced by local committees.', significance: 'It gave ordinary people a role in enforcing policy.' },
    { id: 'rv4-fc4', term: 'Thomas Gage', definition: 'The British general who became governor of Massachusetts in 1774.', significance: 'His raid on Concord began the war.' },
  ],
};
