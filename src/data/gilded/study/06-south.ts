import { ChapterStudyData } from '@/types/study';

export const GA_SOUTH_STUDY_DATA: ChapterStudyData = {
  chapterId: 'gilded-south',
  bigQuestion: 'Was the New South really new?',
  whyItMatters: 'Plessy v. Ferguson and Jim Crow shaped American life until the civil rights movement.',
  whatYouWillLearn: ['What the New South promised.', 'How Jim Crow worked.', 'How Black leaders responded.'],
  briefing: {
    summary: 'Henry Grady promoted a New South of industry in 1886. White leaders also passed Jim Crow laws and took away Black voting rights. Ida B. Wells exposed lynching in 1892. Booker T. Washington spoke in Atlanta in 1895. In 1896 Plessy v. Ferguson upheld segregation.',
    examTakeaways: [
      'The promise: factories and trade.',
      'The reality: Jim Crow, lost votes and lynching.',
      'The responses: Wells, Washington and Harlan’s dissent.',
    ],
    keyTerms: [
      {
        id: 'ga-new-south',
        term: 'New South',
        definition: 'The idea of a South built on industry and trade.',
        significance: 'It hid how much stayed the same.',
        examTip: 'AP Topic 6.4.',
      },
      {
        id: 'ga-jim-crow',
        term: 'Jim Crow laws',
        definition: 'State and local laws that segregated public life.',
        significance: 'They enforced white supremacy.',
        examTip: 'Pair them with Plessy.',
      },
      {
        id: 'ga-plessy',
        term: 'Plessy v. Ferguson',
        imageId: 'plessy-court',
        definition: 'The 1896 ruling that allowed separate but equal facilities.',
        significance: 'It made segregation legal.',
        examTip: 'Brown v. Board overturned it in 1954.',
      },
      {
        id: 'ga-atlanta-compromise',
        term: 'Atlanta Compromise',
        imageId: 'booker-washington',
        definition: 'Booker T. Washington’s 1895 speech.',
        significance: 'It accepted separation for economic progress.',
        examTip: 'Know the debate over it.',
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
      definition: 'A journalist who fought lynching.',
      significance: 'She published Southern Horrors in 1892.',
    },
    {
      id: 'ga6-fc2',
      term: 'Booker T. Washington',
      definition: 'A Black educator who founded Tuskegee.',
      significance: 'He spoke in Atlanta in 1895.',
    },
    { id: 'ga6-fc3', term: 'Lynching', definition: 'Murder by a mob without trial.', significance: 'It terrorized Black Southerners.' },
    { id: 'ga6-fc4', term: 'Separate but equal', definition: 'The rule allowed by Plessy.', significance: 'Facilities were rarely equal.' },
  ],
};
