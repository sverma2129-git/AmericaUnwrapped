import { ChapterStudyData } from '@/types/study';

export const RV_WAR_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-war',
  bigQuestion: 'How did the Americans defeat a stronger enemy?',
  whyItMatters: 'The war’s outcome depended on an army that survived, allies who joined and a British public that tired of the fight.',
  whatYouWillLearn: ['How Washington recovered after New York.', 'Why Saratoga brought France in.', 'How the war ended at Yorktown and Paris.'],
  briefing: {
    summary: 'Britain took New York in 1776, but Washington kept his army together and won at Trenton and Princeton. Saratoga brought a French alliance in 1777. After Valley Forge the war moved south. Cornwallis surrendered at Yorktown in 1781, and the 1783 treaty recognized independence.',
    examTakeaways: [
      'Survival of the army mattered more than holding cities.',
      'The French alliance changed a rebellion into a wider war.',
      'The treaty gave the new nation land to the Mississippi.',
    ],
    keyTerms: [
      {
        id: 'rv-hessians',
        term: 'Hessians',
        definition: 'German soldiers hired by Britain.',
        significance: 'Their defeat at Trenton raised American spirits.',
        examTip: 'Use them to show the scale of Britain’s effort.',
      },
      {
        id: 'rv-saratoga',
        term: 'Saratoga',
        imageId: 'burgoyne-surrender',
        definition: 'The 1777 battles in New York that ended with Burgoyne’s surrender.',
        significance: 'They persuaded France to join.',
        examTip: 'Call it the turning point and say why.',
      },
      {
        id: 'rv-valley-forge',
        term: 'Valley Forge',
        definition: 'The camp where the army passed the hard winter of 1777 and 1778.',
        significance: 'The army suffered but came out better drilled.',
        examTip: 'Use it to show supply problems.',
      },
      {
        id: 'rv-yorktown',
        term: 'Yorktown',
        imageId: 'cornwallis-surrender',
        definition: 'The Virginia town where Cornwallis surrendered in 1781.',
        significance: 'It ended major fighting.',
        examTip: 'Mention the French fleet.',
      },
      {
        id: 'rv-paris-1783',
        term: 'Treaty of Paris (1783)',
        definition: 'The treaty in which Britain recognized American independence.',
        significance: 'It set the western boundary at the Mississippi River.',
        examTip: 'Do not confuse it with the treaty of 1763.',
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
    { id: 'rv6-fc1', term: 'John Burgoyne', definition: 'The British general who surrendered at Saratoga.', significance: 'His defeat brought France into the war.' },
    { id: 'rv6-fc2', term: 'Friedrich von Steuben', definition: 'The Prussian officer who drilled the army at Valley Forge.', significance: 'His training made it more effective.' },
    { id: 'rv6-fc3', term: 'Nathanael Greene', definition: 'The American commander in the South from late 1780.', significance: 'His campaign wore down the British.' },
    { id: 'rv6-fc4', term: 'Admiral de Grasse', definition: 'The French naval commander at Yorktown.', significance: 'His fleet blocked the British escape.' },
  ],
};
