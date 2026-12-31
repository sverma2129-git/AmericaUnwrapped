import { ChapterStudyData } from '@/types/study';

export const RV_WAR_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-war',
  bigQuestion: 'How did the Americans defeat a stronger enemy?',
  whyItMatters: 'The war’s outcome depended on an army that survived, allies who joined and a British public that tired of the fight.',
  whatYouWillLearn: ['How Washington recovered after New York.', 'Why Saratoga brought France in.', 'How the war ended at Yorktown and Paris.'],
  briefing: {
    summary: 'Britain took New York in 1776, but Washington kept his army together and won at Trenton and Princeton. Saratoga brought a French alliance in 1777. After Valley Forge the war moved south. Cornwallis surrendered at Yorktown in 1781, and the 1783 treaty recognized independence.',
    examTakeaways: [
      'Washington lost New York, but he kept his army alive, and that kept the war going.',
      'The win at Saratoga in 1777 brought France in with money, troops and ships.',
      'The treaty of 1783 recognized independence and gave the new nation land west to the Mississippi.',
    ],
    keyTerms: [
      {
        id: 'rv-hessians',
        term: 'Hessians',
        definition: 'German soldiers whom Britain hired to fight in America.',
        significance: 'Washington surprised them at Trenton in December 1776 and captured more than nine hundred.',
        examTip: 'Use Trenton to show how a small win kept the American cause alive.',
      },
      {
        id: 'rv-saratoga',
        term: 'Saratoga',
        imageId: 'burgoyne-surrender',
        definition: 'The 1777 battles in New York where General Burgoyne surrendered his army.',
        significance: 'The victory convinced France to join the American side.',
        examTip: 'Call it the turning point, and list what France sent: money, gunpowder, troops and ships.',
      },
      {
        id: 'rv-valley-forge',
        term: 'Valley Forge',
        definition: 'The Pennsylvania camp where Washington’s army spent the winter of 1777 and 1778.',
        significance: 'About 2,500 soldiers died, but the rest came out better trained.',
        examTip: 'Use it to show how badly the army was supplied. Name Friedrich von Steuben, who drilled it.',
      },
      {
        id: 'rv-yorktown',
        term: 'Yorktown',
        imageId: 'cornwallis-surrender',
        definition: 'The Virginia town where Cornwallis surrendered in October 1781.',
        significance: 'It ended the major fighting in the war.',
        examTip: 'Mention the French. Their troops fought there, and their fleet blocked escape by sea.',
      },
      {
        id: 'rv-paris-1783',
        term: 'Treaty of Paris (1783)',
        definition: 'The treaty in which Britain recognized American independence.',
        significance: 'The new country now reached west to the Mississippi River.',
        examTip: 'Don’t confuse it with the 1763 treaty that ended the war with France.',
      },
    ],
  },
  quiz: [
    { id: 'rv6-q1', question: 'What lesson did Washington draw from losing New York?', options: ['He should attack the main British army at once', 'He should give up command to a foreign officer', 'The army should defend every large city', 'He must avoid risking his whole army'], correctIndex: 3, rationale: 'As long as the army existed, the war could continue.', citationRef: 'rv6-3' },
    { id: 'rv6-q2', question: 'Why did the victory at Trenton matter?', options: ['It ended the war in the middle states', 'It lifted morale at a low point', 'It forced France to send its whole fleet', 'It gave the Patriots control of New York City'], correctIndex: 1, rationale: 'It came when the army had retreated and needed hope.', citationRef: 'rv6-1' },
    { id: 'rv6-q3', question: 'Why is Saratoga called the turning point?', options: ['It led France to become an ally', 'Britain gave up its claim to the colonies that day', 'It was the last battle fought during the war', 'Washington captured King George there'], correctIndex: 0, rationale: 'French money, troops and ships changed the war.', citationRef: 'rv6-1' },
    { id: 'rv6-q4', question: 'What did the winter at Valley Forge show?', options: ['That the army was well fed all year', 'That Congress had plenty of hard money to spend', 'How hard it was to keep an army supplied', 'That the British had already left the country'], correctIndex: 2, rationale: 'Food and supplies ran short and many died.', citationRef: 'RV15' },
    { id: 'rv6-q5', question: 'How did Greene’s strategy work against the British?', options: ['He held every southern city with a large garrison', 'He stayed in the field and wore them down', 'He waited in the North for them to leave', 'He asked France to fight the southern war alone'], correctIndex: 1, rationale: 'His army did not need to win each battle.', citationRef: 'rv6-2' },
    { id: 'rv6-q6', question: 'What did the 1783 treaty accomplish?', options: ['It returned the colonies to British rule', 'It gave Native nations control of the West', 'It made the states part of the French empire', 'Britain accepted American independence'], correctIndex: 3, rationale: 'Article 1 recognized the states as free and independent.', citationRef: 'RV16' },
    { id: 'rv6-q7', question: 'The writer of these lines was mainly trying to', quoteId: 'RV14', options: ['keep people committed in a hard season', 'report the terms of a new treaty', 'explain why the colonies should seek a truce with the king', 'praise the soldiers who had gone home'], correctIndex: 0, rationale: 'It praises those who stand firm and warns against shrinking away.', citationRef: 'RV14' },
    { id: 'rv6-s1', question: 'At what point in the war did Paine write these lines?', quoteId: 'RV14', options: ['After Britain took New York and the army retreated', 'After the treaty of 1783', 'Before the fighting at Lexington', 'After Cornwallis surrendered'], correctIndex: 0, rationale: 'He wrote in December 1776, when the army had retreated and many soldiers were leaving.', citationRef: 'RV14' },
    { id: 'rv6-s2', question: 'Which events soon after helped answer his call?', quoteId: 'RV14', options: ['The siege of Yorktown', 'The march to Concord', 'The Declaration of Independence', 'Washington’s wins at Trenton and Princeton'], correctIndex: 3, rationale: 'Washington kept his army together and won at Trenton and Princeton, which lifted morale.', citationRef: 'RV14' },
  ],
  flashcards: [
    { id: 'rv6-fc1', term: 'John Burgoyne', definition: 'The British general who surrendered at Saratoga in 1777.', significance: 'Burgoyne’s loss brought France into the war.' },
    { id: 'rv6-fc2', term: 'Friedrich von Steuben', definition: 'The Prussian officer who trained the army at Valley Forge.', significance: 'After Steuben’s drills, American troops fought much better.' },
    { id: 'rv6-fc3', term: 'Nathanael Greene', definition: 'The American general in the South from late 1780.', significance: 'Greene wore the British down without needing to win every battle.' },
    { id: 'rv6-fc4', term: 'Admiral de Grasse', definition: 'The French admiral at Yorktown.', significance: 'His ships kept the British from escaping by sea.' },
  ],
};
