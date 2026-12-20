import { ChapterStudyData } from '@/types/study';

export const CO_RESTORATION_STUDY_DATA: ChapterStudyData = {
  chapterId: 'colonies-restoration',
  bigQuestion: 'How did the Restoration colonies differ from earlier ones?',
  whyItMatters: 'New York, the Carolinas and Pennsylvania gave the colonies their mix of peoples, faiths and labor systems.',
  whatYouWillLearn: ['How New Netherland became New York.', 'Why Carolina relied on slavery from the start.', 'What made Pennsylvania different.'],
  briefing: {
    summary: 'The Dutch founded New Netherland to trade for furs, and England seized it in 1664. Barbados planters founded Charles Town in 1670, and Carolina grew rice and indigo with enslaved labor. In 1681 William Penn, a Quaker, received Pennsylvania. He bought land from the Lenape and offered freedom of worship, though with limits. By 1700 the English colonies formed three distinct regions.',
    examTakeaways: [
      'New York: a Dutch colony of many peoples and faiths, seized by England in 1664.',
      'Carolina: built on the Barbados model of plantations and slavery.',
      'Pennsylvania: no official church, many settlers, and peace with the Lenape at first.',
    ],
    keyTerms: [
      {
        id: 'co-proprietary',
        term: 'Proprietary colony',
        definition: 'A colony granted by the king to one owner or a small group of owners.',
        significance: 'Charles II used such grants to reward friends and pay debts.',
        examTip: 'New York, the Carolinas and Pennsylvania all began this way.',
      },
      {
        id: 'co-new-netherland',
        term: 'New Netherland',
        imageId: 'new-amsterdam',
        definition: 'The Dutch colony along the Hudson River, centered on New Amsterdam.',
        significance: 'England seized it in 1664 and renamed it New York.',
        examTip: 'Use it to show the diversity of the middle colonies.',
      },
      {
        id: 'co-quakers',
        term: 'Quakers',
        imageId: 'penn-portrait',
        definition: 'Members of the Society of Friends, who believed every person had an inner light from God.',
        significance: 'They made Pennsylvania a refuge for people of many faiths.',
        examTip: 'Contrast Quaker tolerance with Puritan Massachusetts.',
      },
      {
        id: 'co-charter-privileges',
        term: 'Charter of Privileges',
        imageId: 'penn-treaty',
        definition: 'Penn’s 1701 frame of government for Pennsylvania.',
        significance: 'It protected freedom of worship for believers in God.',
        examTip: 'Note its limit: only Christians could hold office.',
      },
    ],
  },
  quiz: [
    { id: 'co6-q1', question: 'Which statement best describes New Netherland?', options: ['A Puritan colony run by its many town meetings', 'A fur-trading colony that allowed many faiths', 'A Catholic refuge that Lord Baltimore founded', 'A Spanish mission among the Pueblo peoples'], correctIndex: 1, rationale: 'The Dutch traded for furs and allowed more religions than other colonizers.', citationRef: 'co6-2' },
    { id: 'co6-q2', question: 'Why did slavery take hold in Carolina so quickly?', options: ['The king ordered every colony to use slave labor', 'Native peoples there refused to trade with settlers', 'Its Puritan founders saw slavery as a duty', 'Its founders came from Barbados, a slave colony'], correctIndex: 3, rationale: 'Barbados planters brought slavery with them, and Carolina later based its slave laws on Barbados codes.', citationRef: 'co6-1' },
    { id: 'co6-q3', question: 'Which Quaker belief shaped Pennsylvania?', options: ['Only a chosen few, the elect, would be saved', 'Kings ruled their people by the will of God', 'Every person had an inner light from God', 'Church and government should be one and the same'], correctIndex: 2, rationale: 'Belief in an inner light in everyone led Quakers to reject rank and accept people of many faiths.', citationRef: 'co6-1' },
    { id: 'co6-q4', question: 'Which best describes the freedom Penn’s charter promised?', quoteId: 'CO08', options: ['Freedom of worship, with limits', 'Freedom for every settler to hold office', 'Freedom from all taxes for every settler', 'Freedom to trade with any nation, even France'], correctIndex: 0, rationale: 'The charter protected worship for believers in God, but only Christians could hold office.', citationRef: 'CO08' },
    { id: 'co6-q7', question: 'Whom would the charter’s religious protection have left out?', quoteId: 'CO08', options: ['A Quaker farmer near Philadelphia', 'A German Lutheran who had just arrived', 'A Catholic merchant in the city', 'Someone who did not believe in God'], correctIndex: 3, rationale: 'The charter protected only people who believed in one God.', citationRef: 'CO08' },
    { id: 'co6-s1', question: 'What effect would the freedom this charter promised most likely have had?', quoteId: 'CO08', options: ['It drew people of many faiths to Pennsylvania', 'It kept Quakers from settling there', 'It made Pennsylvania a Puritan colony', 'It ended Penn’s role as owner of the colony'], correctIndex: 0, rationale: 'Protection for worship helped make Pennsylvania a refuge for people of many faiths.', citationRef: 'CO08' },
    { id: 'co6-q5', question: 'What best explains why the southern colonies relied on slavery more than New England?', options: ['Southern colonists believed in the Quaker inner light', 'Cash crops like tobacco and rice needed many workers', 'New England banned all slavery from its very start', 'The king forbade the north from owning any slaves'], correctIndex: 1, rationale: 'Plantation crops needed large numbers of workers, while New England families farmed their own land.', citationRef: 'co6-1' },
    { id: 'co6-q6', question: 'Why did early Pennsylvania avoid frontier wars?', options: ['The colony kept a large standing army', 'No Native peoples lived anywhere nearby', 'Penn bought land from the Lenape', 'French soldiers guarded its borders'], correctIndex: 2, rationale: 'Penn bought Lenape land instead of seizing it and signed a treaty with the Susquehannocks.', citationRef: 'co6-1' },
  ],
  flashcards: [
    { id: 'co6-fc1', term: 'Charles II', definition: 'The English king restored to the throne in 1660.', significance: 'He granted the Restoration colonies.' },
    { id: 'co6-fc2', term: 'William Penn', definition: 'The Quaker founder of Pennsylvania.', significance: 'He offered religious freedom and bought Lenape land.' },
    { id: 'co6-fc3', term: 'Charles Town', definition: 'The Carolina town founded in 1670 by Barbados planters.', significance: 'Traders shipped thousands of enslaved Native people out through it.' },
    { id: 'co6-fc4', term: 'Lenni Lenape', definition: 'The Native people of the Delaware River valley.', significance: 'Penn bought land from them.' },
  ],
};
