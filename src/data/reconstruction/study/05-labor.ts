import { ChapterStudyData } from '@/types/study';

export const LABOR_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-labor',
  bigQuestion: 'Could people be free without land?',
  whyItMatters: 'Sharecropping shaped the Southern economy for generations.',
  whatYouWillLearn: ['Why land went back to planters.', 'How sharecropping worked.', 'How debt built up.'],
  briefing: {
    summary:
      'Johnson returned most set-aside land to former owners. Many families became sharecroppers and paid for the use of land with part of the crop. Crop liens often left them in debt. Poor white farmers entered the system too.',
    examTakeaways: [
      'The land: Johnson gave it back to planters, so most freed people owned none.',
      'The system: sharecroppers farmed a planter’s land and paid with part of the crop.',
      'The trap: farmers borrowed against the next crop and could stay in debt for years.',
    ],
    keyTerms: [
      { id: 'rc-sharecropping', term: 'Sharecropping', imageId: 'cotton-pickers', definition: 'Farming someone else’s land and paying for it with part of the crop.', significance: 'It gave families more control over their days than slavery had, but rarely land of their own.', examTip: 'Note that many poor white farmers entered the system too.' },
      { id: 'rc-crop-lien', term: 'Crop lien', imageId: 'picking-cotton-photo', definition: 'A loan of seed, food and tools that a farmer pays back with the coming crop.', significance: 'If the crop was too small, the debt carried over and kept the family tied to the land.', examTip: 'Use it to explain why so many farmers couldn’t leave or get ahead.' },
      { id: 'rc-planter', term: 'Planter', definition: 'The owner of a large farm worked by other people.', significance: 'They lost the people they had enslaved, but they kept most of the South’s land.', examTip: 'Use this as a continuity: the same group stayed rich before and after the war.' },
      { id: 'rc-gang-labor', term: 'Gang labor', definition: 'Working in groups under close watch, as people had under slavery.', significance: 'Freed people refused to do it, so planters had to try something else.', examTip: 'Use it to explain why planters split their land into family plots.' },
    ],
  },
  quiz: [
    { id: 'rc5-q1', question: 'What happened to most of the coastal land set aside for freed families?', quoteId: 'RC16', options: ['It was sold cheaply to Union veterans', 'It went back to the planters who had owned it', 'It became the property of the Freedmen’s Bureau', 'It stayed with the families who farmed it'], correctIndex: 1, rationale: 'Johnson’s policy returned most of it to former owners.', citationRef: 'RC16' },
    { id: 'rc5-q2', question: 'After the war, who held most of the South’s farm wealth?', quoteId: 'RC14', options: ['Freed families', 'Northern banks', 'Former Union officers', 'White landowners'], correctIndex: 3, rationale: 'Land stayed mostly with white owners, so freed people had to bargain for work.', citationRef: 'RC14' },
    { id: 'rc5-q3', question: 'How did a sharecropper pay for the use of land?', options: ['With part of the crop they grew', 'With cash rent paid before planting', 'With unpaid work on the owner’s land', 'With wages taken out each month'], correctIndex: 0, rationale: 'Families kept about a third to a half, depending on what they brought.', citationRef: 'rc5-1' },
    { id: 'rc5-q4', question: 'Under a crop lien, what happened if the crop did not cover a family’s debt?', options: ['The landowner forgave what was left', 'The rest carried over to the next year', 'The state paid off what was left', 'The family could leave and owe nothing'], correctIndex: 1, rationale: 'Debt that carried over could trap a family for years.', citationRef: 'rc5-2' },
    { id: 'rc5-q5', question: 'Besides freed people, who became sharecroppers?', options: ['Northern factory owners', 'Union veterans', 'Poor white farmers', 'Former planters'], correctIndex: 2, rationale: 'Poor white farmers entered the system too.', citationRef: 'rc5-1' },
    { id: 'rc5-q6', question: 'Winslow Homer painted these cotton pickers in 1876. What does the scene suggest about work in the South after slavery?', imageId: 'cotton-pickers', options: ['Most freed people had moved to Northern cities', 'Many freed people still worked in cotton fields', 'Machines had replaced hand picking of cotton', 'Cotton farming had ended in the South'], correctIndex: 1, rationale: 'Without land of their own, many freed people kept working in cotton, now for a share of the crop.', citationRef: 'rc5-1' },
    { id: 'rc5-q7', question: 'The point above best explains why', quoteId: 'RC15', options: ['freed families were able to buy their own farms within a few years', 'planters had to pay high cash wages to keep their workers', 'most freed people moved to the West after 1865', 'freed families had little power in a sharecropping deal'], correctIndex: 3, rationale: 'Owning only their labor, freed families had to accept the landowners’ terms.', citationRef: 'RC15' },
    { id: 'rc5-s1', question: 'What kept many sharecropping families in debt?', quoteId: 'RC15', options: ['Crop liens that carried debt into the next year', 'High wages paid in advance', 'Free land from the Freedmen’s Bureau', 'Gifts from planters'], correctIndex: 0, rationale: 'If the crop did not cover the debt, the rest carried over and could trap a family for years.', citationRef: 'RC15' },
    { id: 'rc5-s2', question: 'Who besides freed people became sharecroppers?', quoteId: 'RC15', options: ['Northern factory owners', 'Union veterans', 'Poor white farmers', 'Former planters'], correctIndex: 2, rationale: 'Poor white farmers entered the system too.', citationRef: 'RC15' },
  ],
  flashcards: [
    { id: 'rc5-fc1', term: 'Share contract', definition: 'An agreement to farm land for part of the harvest.', significance: 'A family that brought only its labor got about a third of the crop.' },
    { id: 'rc5-fc2', term: 'Furnishing merchant', definition: 'A store owner who lent supplies to farmers against their crop.', significance: 'Many farmers ended up in debt to one year after year.' },
    { id: 'rc5-fc3', term: 'Tenant farmer', definition: 'A person who farms land that belongs to someone else.', significance: 'Sharecropping was one kind of this, with the rent paid in crops.' },
    { id: 'rc5-fc4', term: 'Cotton', imageId: 'cotton-pickers', definition: 'The South’s main crop to sell, before and after the war.', significance: 'Merchants and landlords lent against it, and new growers abroad now competed with it.' },
  ],
};
