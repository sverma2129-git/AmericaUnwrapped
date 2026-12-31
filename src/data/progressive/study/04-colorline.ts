import { ChapterStudyData } from '@/types/study';

export const PE_COLORLINE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-colorline',
  bigQuestion: 'Who did reform leave out?',
  whyItMatters: 'The Washington–Du Bois debate is a classic exam comparison.',
  whatYouWillLearn: ['How Black men lost the vote.', 'How Washington and Du Bois differed.', 'Why the NAACP was founded.'],
  briefing: {
    summary: 'Southern states used poll taxes, literacy tests and white primaries to stop Black men from voting. Washington urged economic progress first. Du Bois demanded full rights in 1903 and led the Niagara Movement in 1905. The NAACP was founded in 1909.',
    examTakeaways: [
      'The loss: poll taxes and literacy tests took the vote from Black men, and many white progressives called it reform.',
      'The debate: Washington urged job skills and patience, while Du Bois demanded equal rights now.',
      'The response: the NAACP, founded in 1909, fought unfair laws in court.',
    ],
    keyTerms: [
      {
        id: 'pe-disfranchisement',
        term: 'Disfranchisement',
        definition: 'Taking away people’s right to vote.',
        significance: 'Southern states did this to Black men with poll taxes and literacy tests.',
        examTip: 'Use Alabama in 1900: 121,159 Black men of voting age could read, and only 3,742 were registered.',
      },
      {
        id: 'pe-niagara',
        term: 'Niagara Movement',
        imageId: 'niagara-1905',
        definition: 'A group formed in 1905 by W. E. B. Du Bois and others to demand full equal rights.',
        significance: 'Its members believed in open protest, and its ideas led into the NAACP.',
        examTip: 'Contrast it with Booker T. Washington, who urged patience and job training.',
      },
      {
        id: 'pe-naacp',
        term: 'NAACP',
        imageId: 'du-bois',
        definition: 'A civil rights group founded in 1909, after a deadly riot in Springfield, Illinois.',
        significance: 'It fought segregation in the courts and won its first big case in 1915.',
        examTip: 'Follow it forward to Brown v. Board of Education in 1954.',
      },
      {
        id: 'pe-grandfather',
        term: 'Grandfather clause',
        definition: 'A rule that let a man vote if his grandfather could vote in 1867.',
        significance: 'It let poor white men skip the tests and taxes that kept Black men from voting.',
        examTip: 'The Supreme Court struck it down in 1915, an early win for the NAACP.',
      },
    ],
  },
  quiz: [
    { id: 'pe4-q1', question: 'How did Southern states take the vote from Black men without openly breaking the 15th Amendment?', options: ['By repealing the 15th Amendment', 'With poll taxes and literacy tests', 'By banning Black men from voting by name', 'By closing polling places in Black areas'], correctIndex: 1, rationale: 'Officials graded the tests as they pleased. In 1900 Alabama registered only 3,742 of 121,159 Black men who could read.', citationRef: 'pe4-1' },
    { id: 'pe4-q2', question: 'What did Booker T. Washington stress?', options: ['Job training and economic progress', 'Protest for political rights right away', 'Moving back to Africa', 'Joining the Populists'], correctIndex: 0, rationale: 'He built Tuskegee Institute around job training.', citationRef: 'pe4-2' },
    { id: 'pe4-q3', question: 'Du Bois wrote the words above in 1903. How did his approach differ from Washington’s?', quoteId: 'PE08', options: ['He stressed job training before rights', 'He urged Black Americans to leave the South', 'He demanded full civil and political rights', 'He backed segregation in schools'], correctIndex: 2, rationale: 'Washington urged Black Americans to build skills and wealth within segregation for now. Du Bois said they should make no compromises and demand equal rights right away.', citationRef: 'pe4-3' },
    { id: 'pe4-q9', question: 'Du Bois wrote The Souls of Black Folk mainly', quoteId: 'PE08', options: ['to raise money for Tuskegee Institute', 'to praise Washington’s 1895 Atlanta speech', 'to argue that race was the central problem', 'to report census figures on voting'], correctIndex: 2, rationale: 'It was one scholar’s argument, written to persuade. In the same book he attacked Washington’s approach.', citationRef: 'PE08' },
    { id: 'pe4-q10', question: 'How did white progressives who backed Southern voting laws differ from Du Bois?', quoteId: 'PE08', options: ['They called the voting laws a reform', 'They wanted Black men to vote at once', 'They backed the Niagara Movement', 'They opposed segregation in the South'], correctIndex: 0, rationale: 'They said the laws cleaned up elections. In fact the laws kept white Democrats in power.', citationRef: 'pe4-5' },
    { id: 'pe4-q4', question: 'What event led to the founding of the NAACP?', options: ['The Plessy v. Ferguson ruling of 1896', 'Booker T. Washington’s Atlanta speech', 'The 1911 Triangle fire in New York City', 'A race riot in Springfield, Illinois'], correctIndex: 3, rationale: 'Reformers called for a new group after the 1908 riot.', citationRef: 'pe4-4' },
    { id: 'pe4-q5', question: 'How did the NAACP first fight Jim Crow?', options: ['By founding its own political party', 'Through lawsuits in the courts', 'By urging Black Southerners to move to Africa', 'Through a nationwide general strike'], correctIndex: 1, rationale: 'In 1915 the Supreme Court struck down grandfather clauses.', citationRef: 'pe4-5' },
    { id: 'pe4-q6', question: 'The Niagara Movement declared the words above in 1905. Whose approach does it reject?', quoteId: 'PE09', options: ['Booker T. Washington’s', 'W. E. B. Du Bois’s', 'Ida B. Wells’s', 'Mary Church Terrell’s'], correctIndex: 0, rationale: 'Du Bois helped found the movement to demand rights now.', citationRef: 'PE09' },
    { id: 'pe4-q7', question: 'Which conditions best explain why the Niagara Movement called for steady protest in 1905?', quoteId: 'PE09', options: ['Black voters had won many seats in Congress', 'Tuskegee Institute had closed for lack of money', 'New laws had taken the vote from Black men', 'The Supreme Court had just ended segregation'], correctIndex: 2, rationale: 'Between 1895 and 1908 Southern states took the vote from Black men, and Plessy allowed segregation.', citationRef: 'pe4-6' },
    { id: 'pe4-q8', question: 'Which later development most directly continued the approach in this declaration?', quoteId: 'PE09', options: ['Tuskegee’s growth with Carnegie’s money', 'The NAACP’s court fight against Jim Crow', 'Wilson’s segregation of federal offices', 'The grandfather clauses added by six states'], correctIndex: 1, rationale: 'Du Bois helped found the NAACP, which won a case against grandfather clauses in 1915.', citationRef: 'pe4-5' },
  ],
  flashcards: [
    {
      id: 'pe4-fc1',
      term: 'W. E. B. Du Bois',
      definition: 'A Black scholar who demanded equal rights right away.',
      significance: 'Du Bois wrote The Souls of Black Folk and helped found the NAACP.',
    },
    {
      id: 'pe4-fc2',
      term: 'Booker T. Washington',
      definition: 'The leader of Tuskegee Institute, who was born into slavery.',
      significance: 'Washington urged Black Americans to build skills and wealth first, even under segregation.',
    },
    { id: 'pe4-fc3', term: 'The Crisis', definition: 'The magazine of the NAACP.', significance: 'Du Bois edited it and used it to speak out against lynching and segregation.' },
    { id: 'pe4-fc4', term: 'Poll tax', definition: 'A fee people had to pay before they could vote.', significance: 'It kept many Black and poor white Southerners from voting.' },
  ],
};
