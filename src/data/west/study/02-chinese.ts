import { ChapterStudyData } from '@/types/study';

export const CHINESE_STUDY_DATA: ChapterStudyData = {
  chapterId: 'west-chinese',
  bigQuestion: 'Who was allowed to belong?',
  whyItMatters: 'Chinese exclusion was the first time a major law shut out workers by nationality.',
  whatYouWillLearn: ['Why Chinese workers came.', 'Why hostility grew.', 'What the Exclusion Act did.'],
  briefing: {
    summary: 'Chinese workers came from the 1850s to mine, farm and build railroads. White workers often saw them as rivals. Congress banned Chinese laborers in 1882. White miners killed 28 Chinese at Rock Springs in 1885. In 1886 the Supreme Court ruled that a law could not be applied unequally.',
    examTakeaways: [
      'The work: Chinese crews helped build the first transcontinental line.',
      'The law: the 1882 Exclusion Act barred laborers.',
      'The court: Yick Wo protected equal treatment but left the ban in place.',
    ],
    keyTerms: [
      {
        id: 'we-exclusion',
        term: 'Chinese Exclusion Act',
        definition: 'The 1882 law barring Chinese laborers.',
        significance: 'It was the first major limit on immigration.',
        examTip: 'It lasted until 1943.',
      },
      {
        id: 'we-yick-wo',
        term: 'Yick Wo v. Hopkins',
        definition: 'An 1886 ruling against unequal enforcement of a law.',
        significance: 'It applied equal protection to noncitizens.',
        examTip: 'Link it to the 14th Amendment.',
      },
      {
        id: 'we-central-pacific',
        term: 'Central Pacific',
        imageId: 'chinese-railroad-workers',
        definition: 'The railroad built east from California.',
        significance: 'It relied heavily on Chinese workers.',
        examTip: 'It met the Union Pacific in 1869.',
      },
      {
        id: 'we-rock-springs',
        term: 'Rock Springs Massacre',
        imageId: 'rock-springs-1885',
        definition: 'The 1885 attack on Chinese miners in Wyoming.',
        significance: 'It shows how rivalry turned deadly.',
        examTip: 'No one was charged.',
      },
    ],
  },
  quiz: [
    { id: 'we2-q1', question: 'What work did Chinese migrants do in the West?', options: ['Running most of the banks and railroad companies of the West', 'Mining, farming, factory work and building railroads', 'Serving as soldiers in the frontier army', 'Ranching cattle on the open range in Texas'], correctIndex: 1, rationale: 'They came from the 1850s to mine, farm, work in factories and build railroads.', citationRef: 'we2-1' },
    { id: 'we2-q2', question: 'Which part of the first transcontinental railroad did Chinese workers build?', options: ['The Union Pacific line across the Great Plains', 'The Central Pacific over the Sierra Nevada', 'The Northern Pacific line in Montana', 'The Southern Pacific line in Texas'], correctIndex: 1, rationale: 'Up to 12,000 Chinese workers were on the Central Pacific line at one time.', citationRef: 'we2-5' },
    { id: 'we2-q3', question: 'What did the Chinese Exclusion Act of 1882 do?', options: ['It gave Chinese immigrants the right to become citizens', 'It set quotas for immigrants from every country', 'It banned all immigration from Asia for good', 'It banned Chinese laborers from entering for ten years'], correctIndex: 3, rationale: 'Congress extended it in 1892 and made it permanent in 1902.', citationRef: 'we2-3' },
    { id: 'we2-q4', question: 'What happened after the Rock Springs killings in 1885?', options: ['The killers were tried, convicted and hanged within a month', 'The Chinese miners won damages in federal court', 'Sixteen miners were arrested, but no one was charged', 'Wyoming passed a law to protect Chinese workers'], correctIndex: 2, rationale: 'Sixteen men were released on bail, and no one was charged. Federal troops stayed for years.', citationRef: 'we2-2' },
    { id: 'we2-q5', question: 'In Yick Wo v. Hopkins, quoted above, what did the Court decide?', quoteId: 'WE05', options: ['A law applied unequally broke the 14th Amendment', 'Cities could deny business permits to anyone they chose', 'Chinese immigrants could not own businesses', 'The Exclusion Act was against the Constitution'], correctIndex: 0, rationale: 'San Francisco had denied laundry permits to Chinese owners while granting them to others.', citationRef: 'we2-4' },
    { id: 'we2-s1', question: 'Which law of 1882 banned Chinese laborers from entering the country?', quoteId: 'WE05', options: ['The Chinese Exclusion Act', 'The Homestead Act', 'The Dawes Act', 'The Pacific Railway Act'], correctIndex: 0, rationale: 'Congress banned Chinese laborers for ten years, then extended the ban.', citationRef: 'WE05' },
    { id: 'we2-s2', question: 'What had San Francisco done that led to this case?', quoteId: 'WE05', options: ['Taxed every laundry the same', 'Denied laundry permits to Chinese owners but granted them to others', 'Closed all laundries in the city', 'Banned all Chinese workers from the city'], correctIndex: 1, rationale: 'The city applied the law unequally, and the Court said that broke the 14th Amendment.', citationRef: 'WE05' },
    { id: 'we2-q6', question: 'This picture shows Chinese workers cheering a Central Pacific train in the Sierra Nevada. Which law later targeted workers like them?', imageId: 'chinese-railroad-workers', options: ['The Homestead Act of 1862', 'The Chinese Exclusion Act of 1882', 'The Dawes Act of 1887', 'The Pacific Railway Act of 1862 and its land grants'], correctIndex: 1, rationale: 'The 1882 law barred Chinese laborers from coming to the United States.', citationRef: 'we2-3' },
    { id: 'we2-q7', question: 'Mark Twain wrote the words above about Chinese immigrants in 1872. How did his view differ from the 1882 law?', quoteId: 'WE04', options: ['He wanted them banned, while the law welcomed them', 'He agreed with the law that they caused disorder', 'He described them as soldiers, not workers', 'He praised them, while the law called them a danger'], correctIndex: 3, rationale: 'The law said Chinese laborers endangered good order. Twain called them peaceable and hardworking.', citationRef: 'WE03' },
  ],
  flashcards: [
    {
      id: 'we2-fc1',
      term: 'Immigrant',
      definition: 'A person who moves to a country to live.',
      significance: 'Chinese immigrants faced special limits.',
    },
    { id: 'we2-fc2', term: 'Rock Springs', definition: 'A Wyoming coal town.', significance: 'Site of the 1885 killings.' },
    { id: 'we2-fc3', term: '1943', definition: 'The year the exclusion acts were repealed.', significance: 'China was then a wartime ally.' },
    {
      id: 'we2-fc4',
      term: 'Equal protection',
      definition: 'The 14th Amendment’s promise of fair treatment by law.',
      significance: 'Yick Wo relied on it.',
    },
  ],
};
