import { ChapterStudyData } from '@/types/study';

export const GA_SOUTH_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-south',
  bigQuestion: 'Was the New South really new?',
  whyItMatters: 'Plessy v. Ferguson and Jim Crow shaped American life until the civil rights movement.',
  whatYouWillLearn: ['What the New South promised.', 'How Jim Crow worked.', 'How Black leaders responded.'],
  briefing: {
    summary: 'Henry Grady promoted a New South of industry in 1886. White leaders also passed Jim Crow laws and took away Black voting rights. Ida B. Wells exposed lynching in 1892. Booker T. Washington spoke in Atlanta in 1895. In 1896 Plessy v. Ferguson upheld segregation.',
    examTakeaways: [
      'The promise: Henry Grady said a New South would be built on factories and railroads.',
      'The reality: Jim Crow laws, voting rules and lynching kept Black Southerners out of power.',
      'The responses: Wells exposed lynching, Washington urged economic progress and Harlan dissented in Plessy.',
    ],
    keyTerms: [
      {
        id: 'ga-new-south',
        term: 'New South',
        definition: 'Henry Grady’s idea of a South built on factories and railroads instead of slavery.',
        significance: 'In most ways the region stayed poor, and Black Southerners lost rights.',
        examTip: 'Contrast the promise with what happened: sharecropping, Jim Crow and lynching.',
      },
      {
        id: 'ga-jim-crow',
        term: 'Jim Crow laws',
        definition: 'State and local laws that kept Black and white people apart in public places.',
        significance: 'They covered schools, trains, stores and theaters across the South.',
        examTip: 'Pair them with Plessy v. Ferguson, which let them stand for more than fifty years.',
      },
      {
        id: 'ga-plessy',
        term: 'Plessy v. Ferguson',
        imageId: 'plessy-court',
        definition: 'The 1896 ruling that states could separate people by race if places were equal.',
        significance: 'It gave Jim Crow laws the Supreme Court’s approval, though places were rarely equal.',
        examTip: 'Name Justice Harlan’s dissent. Brown v. Board of Education overturned the rule for schools in 1954.',
      },
      {
        id: 'ga-atlanta-compromise',
        term: 'Atlanta Compromise',
        imageId: 'booker-washington',
        definition: 'The critics’ name for Booker T. Washington’s 1895 speech in Atlanta.',
        significance: 'Washington said Black Southerners would accept separation for now in return for work and progress.',
        examTip: 'Contrast it with W. E. B. Du Bois, who demanded equal rights at once.',
      },
      {
        id: 'ga-color-line',
        term: 'Color line',
        definition: 'The legal and social line that separated Black and white Americans after Reconstruction.',
        significance: 'Jim Crow laws drew it in schools, trains, stores and theaters across the South.',
        examTip: 'Link it to Plessy v. Ferguson, which upheld separate but equal.',
      },
    ],
  },
  quiz: [
    { id: 'ga6-q1', question: 'What did Henry Grady promote?', options: ['A return to the plantation system', 'A New South of industry and business', 'Equal voting rights for Black men in every state', 'Moving cotton mills to the North'], correctIndex: 1, rationale: 'He said the South of slavery and secession was gone.', citationRef: 'ga6-1' },
    { id: 'ga6-q2', question: 'What did Ida B. Wells publish in 1892?', options: ['Southern Horrors, on lynching', 'Up from Slavery, on job training', 'The Souls of Black Folk', 'How the Other Half Lives'], correctIndex: 0, rationale: 'She lost three friends to a Memphis lynch mob that year. Washington and Du Bois wrote the next two books later.', citationRef: 'ga6-3' },
    { id: 'ga6-q3', question: 'What did Louisiana’s 1890 law, quoted above, require?', quoteId: 'GA10', options: ['A poll tax for every voter', 'Separate public schools in every parish of the state', 'Separate railway cars for Black and white riders', 'Literacy tests for jurors'], correctIndex: 2, rationale: 'Homer Plessy challenged it, and the Court upheld it in 1896.', citationRef: 'GA10' },
    { id: 'ga6-s1', question: 'Which case did Homer Plessy’s challenge lead to?', quoteId: 'GA10', options: ['Plessy v. Ferguson', 'Dred Scott v. Sandford', 'Yick Wo v. Hopkins', 'Munn v. Illinois'], correctIndex: 0, rationale: 'The Court upheld the Louisiana law in 1896.', citationRef: 'GA10' },
    { id: 'ga6-s2', question: 'What was one effect of the ruling?', quoteId: 'GA10', options: ['It ended segregation on railroads', 'It let segregation laws stand for decades', 'It gave Congress the power to end Jim Crow', 'It banned poll taxes'], correctIndex: 1, rationale: 'The ruling let segregation laws stand until the 1950s and 1960s.', citationRef: 'GA10' },
    { id: 'ga6-q4', question: 'What did the Supreme Court decide in Plessy v. Ferguson (1896)?', options: ['Railroads had to integrate all their cars', 'The Louisiana law was unconstitutional', 'Only Northern states could segregate', 'States could require separate cars'], correctIndex: 3, rationale: 'The ruling let segregation laws stand until the 1950s and 1960s. Only Justice Harlan dissented.', citationRef: 'ga6-4' },
    { id: 'ga6-q5', question: 'What did Booker T. Washington offer white Southerners in the 1895 speech above?', quoteId: 'GA08', options: ['To demand full and equal voting rights at once in every state', 'To accept segregation in return for economic progress', 'To lead Black Southerners north to find factory work', 'To end all contact between the races'], correctIndex: 1, rationale: 'Washington told white Southerners that the races could be separate socially and still work together for progress. Critics called his speech the Atlanta Compromise.', citationRef: 'GA08' },
    { id: 'ga6-q6', question: 'Justice Harlan wrote the words above in 1896. What was his view of the Louisiana law?', quoteId: 'GA09', options: ['It broke the Constitution by sorting citizens by race', 'It was fair because the cars were equal', 'It was a matter for Congress, not courts', 'It should be copied by every state in the South at once'], correctIndex: 0, rationale: 'He was the only justice to dissent.', citationRef: 'ga6-4' },
  ],
  flashcards: [
    {
      id: 'ga6-fc1',
      term: 'Ida B. Wells',
      definition: 'A Black journalist who exposed the truth about lynching.',
      significance: 'Wells published Southern Horrors in 1892 after a mob killed three of her friends.',
    },
    {
      id: 'ga6-fc2',
      term: 'Booker T. Washington',
      definition: 'The Black educator who built Tuskegee Institute.',
      significance: 'In 1895 Washington urged Black Southerners to put work and skills first.',
    },
    { id: 'ga6-fc3', term: 'Lynching', definition: 'Murder by a mob, outside the law.', significance: 'Researchers have counted more than 4,400 Black victims between Reconstruction and World War II.' },
    { id: 'ga6-fc4', term: 'Separate but equal', definition: 'The rule that states could keep the races apart if they gave both the same quality.', significance: 'In practice, places for Black people were almost never as good.' },
  ],
};
