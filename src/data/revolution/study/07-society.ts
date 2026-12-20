import { ChapterStudyData } from '@/types/study';

export const RV_SOCIETY_STUDY_DATA: ChapterStudyData = {
  chapterId: 'revolution-society',
  bigQuestion: 'Who gained and who lost in the Revolution?',
  whyItMatters: 'The same war that spoke of liberty left slavery in place and cost many Native nations their land.',
  whatYouWillLearn: ['Why Loyalists left.', 'What choices enslaved people and Native nations faced.', 'How the war changed women’s lives.'],
  briefing: {
    summary: 'The war split communities. Loyalists lost property and many left. Thousands of enslaved people fled to the British, and some Black men served the Patriots. Many Native nations sided with Britain and lost ground after the war. Women took on more work but did not gain equal rights.',
    examTakeaways: [
      'Many groups had their own reasons to back Britain.',
      'The North began to end slavery slowly. The South kept it.',
      'Women gained a case for schooling, not equal rights.',
    ],
    keyTerms: [
      {
        id: 'rv-loyalists',
        term: 'Loyalists',
        definition: 'Colonists who stayed loyal to Britain.',
        significance: 'Many lost property and left the country.',
        examTip: 'Use them to show that the war was also a civil war.',
      },
      {
        id: 'rv-dunmore',
        term: 'Dunmore’s Proclamation',
        definition: 'The 1775 offer of freedom to people held by rebels who would fight for the king.',
        significance: 'It drew enslaved people to the British and alarmed slaveholders.',
        examTip: 'Explain both effects.',
      },
      {
        id: 'rv-gradual-emancipation',
        term: 'Gradual emancipation',
        definition: 'Laws that ended slavery slowly over time.',
        significance: 'Most northern states passed them soon after independence.',
        examTip: 'Contrast North and South.',
      },
      {
        id: 'rv-republican-motherhood',
        term: 'Republican motherhood',
        imageId: 'edenton-ladies',
        definition: 'The idea that mothers should raise virtuous citizens for the republic.',
        significance: 'It supported education for women.',
        examTip: 'Do not treat it as political equality.',
      },
      {
        id: 'rv-brant',
        term: 'Joseph Brant',
        imageId: 'brant-stuart',
        definition: 'The Mohawk leader who fought for Britain.',
        significance: 'He later worked to limit settlement on Native land.',
        examTip: 'Use him as evidence of Native alliances.',
      },
    ],
  },
  quiz: [
    { id: 'rv7-q1', question: 'What happened to many colonists who stayed loyal to Britain?', options: ['They were given seats in the new legislatures', 'They received extra land from the states', 'They lost property and many left', 'They formed a separate nation in the southern states'], correctIndex: 2, rationale: 'States seized Loyalist property, and as many as 100,000 people left.', citationRef: 'rv7-1' },
    { id: 'rv7-q2', question: 'Why did Dunmore’s offer alarm slaveholders?', options: ['It invited the people they held to fight for the king', 'It ended slavery in every colony at once', 'It required them to serve in the British navy or pay a fine', 'It taxed each owner for every person they held'], correctIndex: 0, rationale: 'The offer threatened both their property and their control.', citationRef: 'rv7-2' },
    { id: 'rv7-q3', question: 'Why did peace frighten Boston King and others like him?', options: ['They had fought for the Patriot side', 'They had no wish to leave the British army’s camps', 'The British had offered them nothing', 'They feared being sent back into slavery'], correctIndex: 3, rationale: 'A report spread that they would be returned to their owners.', citationRef: 'RV18' },
    { id: 'rv7-q4', question: 'Why did many Native nations side with Britain?', options: ['Britain had promised them seats in Parliament', 'They hoped to hold back settlers', 'The Patriots refused to trade with any Native people', 'France had asked them to support the king'], correctIndex: 1, rationale: 'A British victory seemed likely to keep settlers from moving west.', citationRef: 'rv7-3' },
    { id: 'rv7-q5', question: 'What does the reply to Abigail Adams show?', options: ['Revolutionary liberty had limits for women', 'Congress was eager to give women the vote', 'John Adams agreed to rewrite the laws at once', 'Women took no interest in the new government'], correctIndex: 0, rationale: 'John Adams treated her request as a joke.', citationRef: 'RV19' },
    { id: 'rv7-q6', question: 'Why did paper money cause trouble?', options: ['Britain collected it all as a tax', 'It could only be spent in other countries', 'It lost value as more was printed', 'Congress refused to print any of it'], correctIndex: 2, rationale: 'By 1781 a paper dollar was worth a tiny fraction of a gold one.', citationRef: 'rv7-1' },
    { id: 'rv7-q7', question: 'The offer in this source was aimed mainly at', quoteId: 'RV17', options: ['ending slavery in every part of the British Empire', 'weakening the rebels by drawing away their people', 'raising a navy to patrol the Atlantic coast', 'paying Loyalists for the land they had lost'], correctIndex: 1, rationale: 'It applied to people held by rebels who could fight.', citationRef: 'rv7-3' },
    { id: 'rv7-s1', question: 'How did thousands of enslaved people respond to offers like this one?', quoteId: 'RV17', options: ['They fled to the British lines', 'They were freed by Congress', 'They joined the Loyalist assembly', 'They moved to France'], correctIndex: 0, rationale: 'Thousands of enslaved people fled to the British, and some Black men served the Patriots.', citationRef: 'RV17' },
    { id: 'rv7-s2', question: 'What did Black Loyalists such as Boston King fear when peace came?', quoteId: 'RV17', options: ['That they would lose their wages', 'That they would be drafted again', 'That they would be sent back into slavery', 'That they would be put on trial'], correctIndex: 2, rationale: 'A report spread that they would be returned to their owners.', citationRef: 'RV17' },
  ],
  flashcards: [
    { id: 'rv7-fc1', term: 'Lord Dunmore', definition: 'The royal governor of Virginia who offered freedom in 1775.', significance: 'His offer changed the war in the South.' },
    { id: 'rv7-fc2', term: 'Boston King', definition: 'A man who escaped slavery and joined the British.', significance: 'His memoir records the fear and relief of 1783.' },
    { id: 'rv7-fc3', term: 'Oneida', definition: 'One of the Six Nations, which declared neutrality in 1775.', significance: 'It shows that Native nations made their own choices.' },
    { id: 'rv7-fc4', term: 'Coverture', definition: 'The legal rule that folded a married woman’s rights into her husband’s.', significance: 'The Revolution did not end it.' },
  ],
};
