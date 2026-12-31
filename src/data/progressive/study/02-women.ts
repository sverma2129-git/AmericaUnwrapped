import { ChapterStudyData } from '@/types/study';

export const PE_WOMEN_STUDY_DATA: ChapterStudyData = {
  chapterId: 'progressive-women',
  bigQuestion: 'How did women change reform and politics?',
  whyItMatters: 'The 18th and 19th Amendments are key turning points of the period.',
  whatYouWillLearn: ['What women’s clubs did.', 'Why prohibition passed.', 'How women won the vote.'],
  briefing: {
    summary: 'Women formed clubs and the WCTU. The Anti-Saloon League helped pass the 18th Amendment in 1919. Six western states let women vote by 1911. Picketers were jailed in 1917. The 19th Amendment was ratified in 1920.',
    examTakeaways: [
      'The groups: women’s clubs and the WCTU gave women a way to push for reform before they could vote.',
      'The ban: the 18th Amendment made it illegal to make or sell alcohol starting in 1920.',
      'The vote: the 19th Amendment gave women the vote in 1920, but most Black women in the South still could not.',
    ],
    keyTerms: [
      {
        id: 'pe-wctu',
        term: 'Woman’s Christian Temperance Union',
        imageId: 'carrie-nation',
        definition: 'A women’s group founded in 1874 to end the sale of alcohol.',
        significance: 'It became the largest women’s group in the country and also backed votes for women.',
        examTip: 'Name Frances Willard, who widened it to fight child labor and long workdays.',
      },
      {
        id: 'pe-prohibition',
        term: 'Prohibition',
        definition: 'A ban on making and selling alcohol.',
        significance: 'The 18th Amendment made it national law starting in January 1920.',
        examTip: 'Name who pushed for it: the WCTU and the Anti-Saloon League.',
      },
      {
        id: 'pe-suffrage',
        term: 'Suffrage',
        imageId: 'suffrage-parade',
        definition: 'The right to vote.',
        significance: 'Women won it nationwide in 1920 with the 19th Amendment, after decades of work.',
        examTip: 'Add the limit: most Black women in the South were still kept from voting.',
      },
      {
        id: 'pe-nwp',
        term: 'National Woman’s Party',
        imageId: 'silent-sentinels',
        definition: 'Alice Paul’s group, which used marches and pickets to demand the vote.',
        significance: 'Its members stood outside the White House from 1917, and over 150 were jailed.',
        examTip: 'Contrast it with the larger suffrage group, which worked more quietly, state by state.',
      },
    ],
  },
  quiz: [
    { id: 'pe2-q1', question: 'What was the main cause of the Woman’s Christian Temperance Union?', options: ['Votes for Black men', 'Ending the sale of alcohol', 'Closing factories on Sundays', 'Limits on new immigrants'], correctIndex: 1, rationale: 'Under Frances Willard it also took up child labor and votes for women.', citationRef: 'pe2-2' },
    { id: 'pe2-q2', question: 'What did the 18th Amendment do?', options: ['Banned making and selling alcohol', 'Gave women the vote', 'Allowed an income tax', 'Let voters elect their senators directly'], correctIndex: 0, rationale: 'The amendment was ratified in 1919, and national prohibition began in January 1920. The 19th Amendment, ratified in 1920, is the one about women’s right to vote.', citationRef: 'pe2-4' },
    { id: 'pe2-q3', question: 'Why did women first win the vote in western states?', options: ['Western states had more women than men', 'Congress required it of new states', 'Leaders there were open to new ideas', 'Western women had fought in the Civil War'], correctIndex: 2, rationale: 'By 1911 six western states let women vote.', citationRef: 'pe2-8' },
    { id: 'pe2-q4', question: 'How did Alice Paul’s National Woman’s Party differ from the largest suffrage group?', options: ['It worked quietly, one state at a time', 'It opposed any national amendment', 'It put prohibition ahead of the vote', 'It picketed and marched in protest'], correctIndex: 3, rationale: 'Its members picketed the White House from 1917, and over 150 were jailed.', citationRef: 'pe2-5' },
    { id: 'pe2-q5', question: 'Under the 19th Amendment, who could no longer deny a woman the vote because of her sex?', options: ['Only the federal government', 'The United States and every state', 'Only states that had not ratified it', 'Only the states of the old Confederacy'], correctIndex: 1, rationale: 'Before 1920 each state decided. The amendment set one national rule.', citationRef: 'PE04' },
    { id: 'pe2-q6', question: 'Rose Schneiderman said the words above in 1912. What did she mean?', quoteId: 'PE05', options: ['Workers should grow their own food in city gardens', 'Women should leave factory jobs and go home', 'Working women needed decent lives, not just wages', 'Flowers should be sold in factories'], correctIndex: 2, rationale: 'Bread stood for wages, and roses for a life worth living.', citationRef: 'PE05' },
    { id: 'pe2-q8', question: 'Schneiderman spoke mainly for which group?', quoteId: 'PE05', options: ['Women who worked for wages', 'Wealthy women who ran reform clubs', 'Temperance leaders in the WCTU', 'Factory owners in New York City'], correctIndex: 0, rationale: 'She was a labor leader for working women.', citationRef: 'pe2-8' },
    { id: 'pe2-q9', question: 'Women like Schneiderman wanted the vote mainly in order to', quoteId: 'PE05', options: ['end the sale of alcohol at once', 'keep immigrants from voting', 'leave factory work for home', 'win better pay and safer jobs'], correctIndex: 3, rationale: 'Working women saw the vote as a way to improve their working lives.', citationRef: 'pe2-8' },
    { id: 'pe2-q7', question: 'How did some white suffragists try to win Southern support?', options: ['By promising to end segregation in the South once they won', 'By backing the 15th Amendment', 'By asking Black women to lead the movement', 'By saying white women’s votes would offset Black votes'], correctIndex: 3, rationale: 'Southern states had already kept most Black men from voting. Some white suffragists told Southern leaders that white women’s votes would help keep white voters in control.', citationRef: 'pe2-7' },
    { id: 'pe2-q10', question: 'The women in this 1917 photo were trying to', imageId: 'silent-sentinels', options: ['protest the war by blocking army troops', 'press Wilson to back a suffrage amendment', 'ask Congress to repeal prohibition laws', 'support the WCTU’s campaign against saloons'], correctIndex: 1, rationale: 'One banner asks the president how long women must wait for liberty.', citationRef: 'pe2-5' },
    { id: 'pe2-q11', question: 'Why did these picketers stand outside the White House rather than a state capitol?', imageId: 'silent-sentinels', options: ['They wanted national action from the president', 'State capitols were closed during the war', 'The president alone could ratify amendments', 'Most states had already given women the vote'], correctIndex: 0, rationale: 'The National Woman’s Party pushed for a national amendment and chose bold protest to get it.', citationRef: 'pe2-5' },
    { id: 'pe2-q12', question: 'What happened soon after protests like this one?', imageId: 'silent-sentinels', options: ['Congress voted to repeal the 18th Amendment', 'Most western states took the vote away', 'Wilson came out for a suffrage amendment', 'The courts banned all picketing'], correctIndex: 2, rationale: 'Over 150 picketers were jailed, but in January 1918 Wilson backed the amendment.', citationRef: 'pe2-5' },
  ],
  flashcards: [
    { id: 'pe2-fc1', term: 'Frances Willard', definition: 'The leader who turned the WCTU into a powerful group.', significance: 'Willard took up many causes, including the vote and an eight-hour workday.' },
    { id: 'pe2-fc2', term: 'Alice Paul', definition: 'The leader of the National Woman’s Party.', significance: 'Paul used bold protests to push Wilson to support the vote for women.' },
    {
      id: 'pe2-fc3',
      term: 'Anti-Saloon League',
      definition: 'A group that worked on only one goal, banning alcohol.',
      significance: 'It pressed lawmakers until they voted its way and helped win the 18th Amendment.',
    },
    {
      id: 'pe2-fc4',
      term: 'Rose Schneiderman',
      definition: 'A labor leader who spoke for women working in factories.',
      significance: 'Schneiderman said workers needed bread and roses, meaning fair pay and a good life.',
    },
  ],
};
