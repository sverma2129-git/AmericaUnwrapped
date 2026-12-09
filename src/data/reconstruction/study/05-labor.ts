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
      'The land: most stayed with planters.',
      'The system: sharecropping traded labor for part of the crop.',
      'The trap: crop liens carried debt from year to year.',
    ],
    keyTerms: [
      { id: 'rc-sharecropping', term: 'Sharecropping', imageId: 'cotton-pickers', definition: 'Farming another person’s land for a part of the crop.', significance: 'It replaced gang labor in much of the South.', examTip: 'Note that it included poor white families.' },
      { id: 'rc-crop-lien', term: 'Crop lien', imageId: 'picking-cotton-photo', definition: 'A claim on a coming crop in return for supplies.', significance: 'It often led to lasting debt.', examTip: 'Use it to explain why farmers could not leave.' },
      { id: 'rc-planter', term: 'Planter', definition: 'An owner of a large farm.', significance: 'Planters kept most Southern land.', examTip: 'This is a key continuity.' },
      { id: 'rc-gang-labor', term: 'Gang labor', definition: 'Working in groups under close control, as under slavery.', significance: 'Freed people refused it.', examTip: 'It explains why share farming appealed.' },
    ],
  },
  quiz: [
    { id: 'rc5-q1', question: 'What happened to most of the coastal land set aside for freed families?', options: ['It was sold at low prices to northern soldiers', 'It went back to its former owners', 'It was turned into national parks for the public', 'It stayed with the families'], correctIndex: 1, rationale: 'Johnson reversed Sherman’s order.', citationRef: 'RC16' },
    { id: 'rc5-q2', question: 'After the war, who held most farm wealth?', options: ['White landowners', 'Freed families', 'The Freedmen’s Bureau', 'Northern factory workers'], correctIndex: 0, rationale: 'Emancipation did not move land to freed people.', citationRef: 'RC14' },
    { id: 'rc5-q3', question: 'How did a sharecropper pay for the use of land?', options: ['With a cash rent paid in full before planting', 'By serving two years in the state militia', 'With part of the crop', 'By working in a factory each winter'], correctIndex: 2, rationale: 'The share depended on what the family brought.', citationRef: 'rc5-1' },
    { id: 'rc5-q4', question: 'What happened if a crop did not cover a family’s debt?', options: ['The debt was forgiven', 'The government paid it', 'The merchant lost the right to collect', 'The rest carried over to the next year'], correctIndex: 3, rationale: 'Debt could build year after year.', citationRef: 'rc5-2' },
    { id: 'rc5-q5', question: 'Besides freed people, who became sharecroppers?', options: ['Northern bankers', 'Poor white farmers', 'Members of Congress', 'Wealthy planters'], correctIndex: 1, rationale: 'The system drew in poor families of both races.', citationRef: 'rc5-1' },
  ],
  flashcards: [
    { id: 'rc5-fc1', term: 'Share contract', definition: 'An agreement to farm for a portion of the harvest.', significance: 'It set what a family would keep.' },
    { id: 'rc5-fc2', term: 'Furnishing merchant', definition: 'A store owner who lent supplies against the crop.', significance: 'Merchants gained control over farmers.' },
    { id: 'rc5-fc3', term: 'Tenant farmer', definition: 'A farmer who rents land from another.', significance: 'Sharecropping was one form of tenancy.' },
    { id: 'rc5-fc4', term: 'Cotton', imageId: 'cotton-pickers', definition: 'The South’s main cash crop.', significance: 'It stayed central after slavery.' },
  ],
};
