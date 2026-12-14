import { ChapterStudyData } from '@/types/study';

export const PE_COLORLINE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-colorline',
  bigQuestion: 'Who did reform leave out?',
  whyItMatters: 'The Washington–Du Bois debate is a classic exam comparison.',
  whatYouWillLearn: ['How Black men lost the vote.', 'How Washington and Du Bois differed.', 'Why the NAACP was founded.'],
  briefing: {
    summary: 'Southern states used poll taxes, literacy tests and white primaries to stop Black men from voting. Washington urged economic progress first. Du Bois demanded full rights in 1903 and led the Niagara Movement in 1905. The NAACP was founded in 1909.',
    examTakeaways: [
      'The loss: disfranchisement called reform.',
      'The debate: Washington or Du Bois.',
      'The response: the Niagara Movement and the NAACP.',
    ],
    keyTerms: [
      {
        id: 'pe-disfranchisement',
        term: 'Disfranchisement',
        definition: 'Taking away the right to vote.',
        significance: 'Southern states did it to Black men.',
        examTip: 'Poll taxes and literacy tests were tools.',
      },
      {
        id: 'pe-niagara',
        term: 'Niagara Movement',
        imageId: 'niagara-1905',
        definition: 'A 1905 group led by Du Bois that demanded full rights.',
        significance: 'It led to the NAACP.',
        examTip: 'Contrast it with Washington’s view.',
      },
      {
        id: 'pe-naacp',
        term: 'NAACP',
        imageId: 'du-bois',
        definition: 'A civil rights group founded in 1909.',
        significance: 'It fought segregation in court.',
        examTip: 'Du Bois edited The Crisis.',
      },
      {
        id: 'pe-grandfather',
        term: 'Grandfather clause',
        definition: 'A rule letting men vote if their grandfathers could.',
        significance: 'It protected poor white voters.',
        examTip: 'Struck down in 1915.',
      },
    ],
  },
  quiz: [
    { id: 'pe4-q1', question: 'In 1900, Alabama had 121,159 literate Black men of voting age. About how many were registered?', options: ['About 121,000', 'About 3,700', 'About 37,000', 'None at all'], correctIndex: 1, rationale: 'Poll taxes, literacy tests and white primaries kept them off the rolls.', citationRef: 'pe4-1' },
    { id: 'pe4-q2', question: 'What did Booker T. Washington stress?', options: ['Job training and economic progress', 'Protest for political rights right away', 'Moving back to Africa', 'Joining the Populists'], correctIndex: 0, rationale: 'He built Tuskegee Institute around job training.', citationRef: 'pe4-2' },
    { id: 'pe4-q3', question: 'Du Bois wrote the words above in 1903. How did his approach differ from Washington’s?', quoteId: 'PE08', options: ['He stressed job training before rights', 'He urged Black Americans to leave the South', 'He demanded full civil and political rights', 'He backed segregation in schools'], correctIndex: 2, rationale: 'He attacked Washington for accepting less.', citationRef: 'pe4-3' },
    { id: 'pe4-q4', question: 'What event led to the founding of the NAACP?', options: ['The Plessy v. Ferguson ruling of 1896', 'Booker T. Washington’s Atlanta speech', 'The 1911 Triangle fire in New York City', 'A race riot in Springfield, Illinois'], correctIndex: 3, rationale: 'Reformers called for a new group after the 1908 riot.', citationRef: 'pe4-4' },
    { id: 'pe4-q5', question: 'Which magazine did Du Bois edit for the NAACP?', options: ['The Liberator', 'The Crisis', 'McClure’s', 'The Jungle'], correctIndex: 1, rationale: 'The Liberator was Garrison’s paper, and The Jungle is a novel.', citationRef: 'pe4-3' },
    { id: 'pe4-q6', question: 'The Niagara Movement declared the words above in 1905. Whose approach does it reject?', quoteId: 'PE09', options: ['Booker T. Washington’s', 'W. E. B. Du Bois’s', 'Ida B. Wells’s', 'Mary Church Terrell’s'], correctIndex: 0, rationale: 'Du Bois helped found the movement to demand rights now.', citationRef: 'PE09' },
  ],
  flashcards: [
    {
      id: 'pe4-fc1',
      term: 'W. E. B. Du Bois',
      definition: 'Scholar and civil rights leader.',
      significance: 'He wrote The Souls of Black Folk.',
    },
    {
      id: 'pe4-fc2',
      term: 'Booker T. Washington',
      definition: 'Founder of Tuskegee Institute.',
      significance: 'He urged economic progress first.',
    },
    { id: 'pe4-fc3', term: 'The Crisis', definition: 'The NAACP’s magazine.', significance: 'Du Bois edited it.' },
    { id: 'pe4-fc4', term: 'Poll tax', definition: 'A fee to vote.', significance: 'It kept poor people from voting.' },
  ],
};
