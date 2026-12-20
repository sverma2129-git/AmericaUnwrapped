import { ChapterStudyData } from '@/types/study';

export const END_STUDY_DATA: ChapterStudyData = {
  chapterId: 'rc-end',
  bigQuestion: 'Why did Reconstruction end, and what lasted?',
  whyItMatters: 'The end of Reconstruction led to segregation, and its amendments later helped break it.',
  whatYouWillLearn: ['Why Northern support faded.', 'How 1876 was settled.', 'What survived.'],
  briefing: {
    summary:
      'Depression and scandal weakened the Republicans, and the Court narrowed new rights. The 1876 election was disputed. Hayes won through a commission and removed troops in 1877. Black rights were stripped away, but the amendments remained.',
    examTakeaways: [
      'The causes: Southern resistance and fading Northern will.',
      'The turn: the disputed 1876 election and 1877.',
      'The legacy: the 14th and 15th Amendments lasted.',
    ],
    keyTerms: [
      { id: 'rc-panic', term: 'Panic of 1873', definition: 'A financial crash that began a long depression.', significance: 'It turned Northern attention to the economy.', examTip: 'Use it to explain fading support.' },
      { id: 'rc-bloody-shirt', term: 'Waving the bloody shirt', definition: 'A Republican campaign style that reminded voters of the Civil War’s dead and tied Democrats to the Confederacy.', significance: 'It helped Grant win in 1868 and stayed a Republican tool for years.', examTip: 'Use it to explain why many Northern voters stayed loyal to the Republicans after the war.' },
      { id: 'rc-credit-mobilier', term: 'Crédit Mobilier scandal', definition: 'The scandal, exposed in 1872, in which railroad builders overcharged the government and paid members of Congress in cash and stock.', significance: 'With Black Friday and the Whiskey Ring, it gave Grant’s presidency a name for corruption.', examTip: 'Grant himself did not profit. Blame fell on the people around him.' },
      { id: 'rc-greenbacks', term: 'Greenbacks', definition: 'Paper money the government printed during the Civil War.', significance: 'People who wanted more money in circulation fought those who wanted money backed by gold.', examTip: 'Grant sided with gold and signed the Specie Resumption Act in 1875.' },
      { id: 'rc-slaughter', term: 'Slaughter-House Cases', definition: '1873 rulings that read part of the 14th Amendment narrowly.', significance: 'Most civil rights were left to states.', examTip: 'Pair with Cruikshank.' },
      { id: 'rc-1877', term: 'Compromise of 1877', imageId: 'electoral-commission-1877', definition: 'The name often given to the deal that settled the 1876 election.', significance: 'Hayes became president and troops pulled back.', examTip: 'Historians debate how much of a deal there was.' },
      { id: 'rc-hayes', term: 'Rutherford B. Hayes', imageId: 'hayes-inauguration-1877', definition: 'President from 1877 to 1881.', significance: 'He removed the troops.', examTip: 'His hopes for equal rights did not come true.' },
    ],
  },
  quiz: [
    { id: 'rc7-q1', question: 'What weakened Republican support in the North after 1873?', options: ['A war with Spain over Cuba', 'The repeal of the income tax', 'A depression and scandals in Grant’s government', 'A costly war against the nations of the northern Plains'], correctIndex: 2, rationale: 'Hard times and scandal turned many voters away.', citationRef: 'rc7-1' },
    { id: 'rc7-q2', question: 'What did the Supreme Court do to the 1875 Civil Rights Act?', options: ['It struck it down in 1883', 'It expanded it to private homes', 'It upheld every part of it', 'It sent it back to the states'], correctIndex: 0, rationale: 'The law had barred discrimination in public places.', citationRef: 'rc7-3' },
    { id: 'rc7-q3', question: 'How was the 1876 election settled?', options: ['The House chose Tilden after a tie in the electoral vote', 'A commission gave the disputed votes to Hayes', 'A second election was held in spring', 'The Supreme Court ordered a recount'], correctIndex: 1, rationale: 'Tilden won the popular vote, but the commission gave every disputed vote to Hayes.', citationRef: 'rc7-4' },
    { id: 'rc7-q4', question: 'What happened after Southern Democrats pledged to respect Black rights?', options: ['The army stayed to enforce the pledges', 'Black voting rose for twenty years', 'The pledges were written into law', 'The pledges were soon broken'], correctIndex: 3, rationale: 'Without federal protection, white Southern governments ignored them.', citationRef: 'RC22' },
    { id: 'rc7-q5', question: 'What from Reconstruction stayed in the Constitution?', options: ['The Freedmen’s Bureau', 'The 14th and 15th Amendments', 'The five military districts in the South', 'The Black Codes'], correctIndex: 1, rationale: 'They became the basis for later civil rights cases.', citationRef: 'RC23' },
    { id: 'rc7-q6', question: 'Hayes said the words above in his 1877 inaugural. What did he do soon after?', quoteId: 'RC21', options: ['He sent more federal troops to protect Black voters in the South', 'He asked Congress for a new civil rights law', 'He removed the troops guarding Republican governments', 'He gave freed families land in the South'], correctIndex: 2, rationale: 'Without that protection, the last Republican governments in the South fell.', citationRef: 'rc7-4' },
    { id: 'rc7-s1', question: 'How was the disputed election of 1876 settled?', quoteId: 'RC21', options: ['A commission gave the disputed votes to Hayes', 'The House chose Tilden', 'A new election was held in spring', 'The Supreme Court ordered a recount'], correctIndex: 0, rationale: 'Tilden won the popular vote, but the commission gave every disputed vote to Hayes.', citationRef: 'RC21' },
    { id: 'rc7-s2', question: 'What happened to Black rights after the troops left?', quoteId: 'RC21', options: ['They were strengthened by new laws', 'They were stripped away, though the amendments remained', 'They stayed protected for twenty years', 'They were ended by a new amendment'], correctIndex: 1, rationale: 'Without federal protection, white Southern governments ignored their pledges, but the 14th and 15th Amendments stayed in the Constitution.', citationRef: 'RC21' },
    { id: 'rc7-q7', question: 'This drawing shows the Electoral Commission in 1877. Which states’ votes did both parties claim?', imageId: 'electoral-commission-1877', options: ['Florida, Louisiana and South Carolina', 'New York, Ohio and Indiana', 'Texas, Georgia and Virginia', 'Maine, Vermont, New Hampshire and Connecticut'], correctIndex: 0, rationale: 'One elector in Oregon was disputed too.', citationRef: 'rc7-4' },
    { id: 'rc7-q8', question: 'What did the Liberal Republicans want in 1872?', options: ['To send more federal troops to protect Black voters in the South', 'To give every freed family forty acres of Southern land', 'To make Grant the first president to serve three terms', 'To end federal action in the South and leave it to local rule'], correctIndex: 3, rationale: 'They opposed Grant’s support for Black civil rights and federal intervention. Local self-government meant a return to white rule. Grant beat their candidate, Horace Greeley.', citationRef: 'rc7-8' },
    { id: 'rc7-q9', question: 'Why did waving the bloody shirt work for Republicans after the war?', options: ['It tied the Democrats to the Confederacy and the war’s dead', 'It promised Union veterans free land in the western territories', 'It blamed bankers for the Panic of 1873 and the hard times', 'It showed that Republicans had ended the fighting in the South'], correctIndex: 0, rationale: 'The war was fresh in Northern memory. In 1868 Republicans attacked the Democrat Horatio Seymour for his sympathy with the New York draft rioters.', citationRef: 'rc7-9' },
    { id: 'rc7-q10', question: 'What did Grant’s veto of the inflation bill and the Specie Resumption Act show?', options: ['He wanted the government to coin silver as well as gold', 'He hoped to end the depression by printing more greenbacks', 'He favored money backed by gold over more paper money', 'He planned to pay off the war debt by taxing Southern cotton'], correctIndex: 2, rationale: 'Grant was a hard-money man. His choices kept the country on a gold-backed currency for the rest of the century and made the Republicans the party of sound money.', citationRef: 'rc7-7' },
  ],
  flashcards: [
    { id: 'rc7-fc1', term: 'Samuel Tilden', definition: 'The Democratic candidate in 1876.', significance: 'He won the popular vote and lost the office.' },
    { id: 'rc7-fc2', term: 'Electoral Commission', imageId: 'electoral-commission-1877', definition: 'The group that decided the disputed votes.', significance: 'It gave Hayes the presidency.' },
    { id: 'rc7-fc3', term: 'Redemption', definition: 'White Democrats’ name for taking back control of Southern states.', significance: 'It ended Republican rule there.' },
    { id: 'rc7-fc4', term: 'Jim Crow', definition: 'The system of segregation that grew after Reconstruction.', significance: 'It lasted into the 1960s.' },
  ],
};
