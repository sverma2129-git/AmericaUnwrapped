import { ChapterStudyData } from '@/types/study';

export const RV_BREAKING_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-breaking',
  bigQuestion: 'How did a quarrel over tea become a war?',
  whyItMatters: 'Between 1773 and 1775 Patriots stopped only protesting and began to govern and to fight.',
  whatYouWillLearn: ['Why colonists refused cheap tea.', 'How punishment united the colonies.', 'What happened at Lexington and Concord.'],
  briefing: {
    summary: 'The Tea Act lowered the price of tea but kept the duty. Boston men destroyed the tea, and Parliament closed the port and took control of Massachusetts. Twelve colonies met in Congress and backed a boycott. Fighting began at Lexington and Concord in April 1775.',
    examTakeaways: [
      'The tea was cheap, but buying it meant accepting Parliament’s right to tax.',
      'Britain punished Massachusetts with the Coercive Acts, and other colonies sent food and support.',
      'Patriot committees and militias held real power before the first shots at Lexington.',
    ],
    keyTerms: [
      {
        id: 'rv-tea-act',
        term: 'Tea Act',
        definition: 'The 1773 law that let the East India Company sell tea straight to the colonies.',
        significance: 'The tea was cheaper, but anyone who bought it would pay Parliament’s tax.',
        examTip: 'Explain why a lower price didn’t help: the fight was over the right to tax.',
      },
      {
        id: 'rv-coercive',
        term: 'Coercive Acts',
        imageId: 'excise-man-1774',
        definition: 'The 1774 laws that punished Massachusetts for the Boston Tea Party.',
        significance: 'They closed Boston’s port, and other colonies sent food and support.',
        examTip: 'Colonists called them the Intolerable Acts, so know both names.',
      },
      {
        id: 'rv-first-congress',
        term: 'First Continental Congress',
        definition: 'A 1774 meeting in Philadelphia of delegates from every colony but Georgia.',
        significance: 'They agreed to stop trade with Britain, and local committees enforced it.',
        examTip: 'Note that they didn’t ask for independence. They still called themselves British subjects.',
      },
      {
        id: 'rv-minutemen',
        term: 'Minutemen',
        definition: 'Militia members who were ready to turn out quickly.',
        significance: 'They met British troops at Lexington and Concord in April 1775.',
        examTip: 'Use them to show that Patriots were getting ready to fight before the war began.',
      },
      {
        id: 'rv-lexington',
        term: 'Lexington and Concord',
        imageId: 'lexington-doolittle',
        definition: 'The first battles of the war, on April 19, 1775.',
        significance: 'British troops had come to seize supplies, and militia fired on them all the way back to Boston.',
        examTip: 'Put it on a timeline: more than a year before the Declaration of Independence.',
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
    { id: 'rv4-fc1', term: 'Boston Port Act', definition: 'The 1774 law that closed Boston’s harbor.', significance: 'It punished the whole town for what a few people had done to the tea.' },
    { id: 'rv4-fc2', term: 'Quebec Act', definition: 'A 1774 law that made Quebec larger and tolerated Catholics.', significance: 'Many Protestant colonists wanted that western land and saw the law as a threat.' },
    { id: 'rv4-fc3', term: 'Continental Association', definition: 'The 1774 agreement by the colonies to stop trading with Britain.', significance: 'Local committees enforced it, which gave ordinary people real power.' },
    { id: 'rv4-fc4', term: 'Thomas Gage', definition: 'The British general who became governor of Massachusetts in 1774.', significance: 'Gage sent the troops to Concord whose march began the war.' },
  ],
};
