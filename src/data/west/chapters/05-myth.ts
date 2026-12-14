import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-myth',
  number: 5,
  timeframe: '1872–1893',
  leadImageId: 'bierstadt-rockies',
  title: 'The West Americans imagined',
  subtitle: 'Writers, painters, Buffalo Bill and a famous theory',
  summary: 'Many Americans knew the West through stories. Mark Twain wrote comic tales of it. Painters showed grand mountains. Buffalo Bill staged shows with battles and stagecoach attacks. In 1893 a historian, Frederick Jackson Turner, argued that the frontier had shaped the nation.',
  layout: 'layered',
  sideLabels: ['The story', 'What it left out'],
  story: {
    objectives: {
      ah1: [
        'Describe how writers, painters and showmen pictured the West',
        'Explain Turner’s idea about the frontier',
        'Compare the popular image with real life',
      ],
      apush: [
        'Explain how ideas about the West shaped national identity (Topic 6.3)',
        'Explain a historian’s argument and its limits (Topic 6.3)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'twain',
        kicker: '1872',
        headline: 'Tall tales',
        body: [
          'Most Americans never saw the West for themselves. They knew it through books, pictures and shows. Those stories shaped what people believed about the West, often more than the facts did.',
          'In 1872, Mark Twain published Roughing It. It told comic stories of his years in Nevada and the Far West, from silver mining to stagecoach rides.[^we5-1]',
          'Twain made the West sound wild, funny and full of chances to get rich quick. Readers in the East could enjoy it without leaving home.',
        ],
        checkId: 'we5-q1',
      },
      {
        id: 'painters',
        imageId: 'bierstadt-rockies',
        kicker: '1859–1880s',
        headline: 'Grand views',
        body: [
          'Painters gave the West a grand look. Albert Bierstadt was born in Germany and came to the United States as a child. He first went West in 1859.[^we5-2]',
          'His huge paintings showed towering mountains, glowing skies and calm valleys. They showed the wilderness as perfect, and they sold for high prices.[^we5-2]',
          'Views like these made the West look empty, pure and waiting for Americans to claim it.',
        ],
        checkId: 'we5-q2',
      },
      {
        id: 'show',
        imageId: 'wild-west-poster',
        kicker: '1883',
        headline: 'Buffalo Bill',
        body: [
          'William Cody, known as Buffalo Bill, was famous as a real westerner, and he had already staged frontier plays for ten years. In 1883 he opened Buffalo Bill’s Wild West in Omaha, Nebraska.[^we5-3]',
          'His show told a story. Acts recreated the Pony Express, wagon trains and attacks on stagecoaches, and built up to a big battle scene. A narrator explained how riding and shooting kept people alive on the frontier.[^we5-3]',
          'In 1886 Cody called the show The Drama of Civilization. Its message was that the westward march of white settlers was progress.[^we5-3] Shows like it thrived for thirty years, and their scenes later shaped Western movies and TV shows.[^we5-3]',
        ],
        checkId: 'we5-q3',
      },
      {
        id: 'turner',
        imageId: 'frederick-turner',
        kicker: '1893',
        headline: 'Turner’s idea',
        body: [
          'In 1893, a young historian named Frederick Jackson Turner gave a talk that changed how Americans thought about their past. He called American history largely “the history of the colonization of the Great West”.[^WE09]',
          'Turner argued that the frontier made Americans who they were. Settlers far from old rules, he said, had to rely on themselves. That made them independent and helped build democracy.[^we5-4]',
          'It was a hopeful story about the nation, and it became one of the most famous ideas in American history writing.',
        ],
        visual: { kind: 'quote', citationId: 'WE09' },
        checkId: 'we5-q4',
      },
      {
        id: 'closed',
        kicker: '1893',
        headline: 'Is the frontier gone?',
        body: [
          'Turner began with a fact from the 1890 census. There was no longer a clear frontier line, a border between settled and unsettled land.[^we5-4]',
          'He ended by saying “the frontier has gone, and with its going has closed the first period of American history.”[^WE10] He meant that an era had ended.',
          'Later historians pointed out who his story left out. To Native peoples, Mexicans, Chinese workers and many women, the West was not empty land. It was a home, or a place of conquest and struggle.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we5-q5',
      },
    ],
    debate: {
      question: 'Was Turner right?',
      agreed: 'Turner said the frontier shaped the nation.[^we5-4]',
      positions: [
        {
          label: 'He saw something real',
          claim: 'Moving west did shape how Americans lived and how they thought about themselves.',
          evidence: [
            'He placed the West at the center of the story.[^WE09]',
            'The country was drawn to western tales and shows.[^we5-3]',
          ],
        },
        {
          label: 'He told only part',
          claim: 'A story about settlers entering open land misses the people who already lived there.',
          evidence: [
            'He started from a count of where settlement had reached.[^we5-4]',
            'His claim centers on colonizing the West.[^WE09]',
          ],
        },
      ],
    },
    evidence: ['WE09', 'WE10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Bierstadt makes his first trip West', date: '1859' },
            { label: 'Twain publishes Roughing It', date: '1872' },
            { label: 'Buffalo Bill opens his show', date: '1883' },
            { label: 'Turner gives his frontier paper', date: '1893' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Americans in the East learn about the West?',
          starters: ['Some read', 'Others saw', 'These'],
          checklist: ['Mentions a writer, painter or show', 'Says the picture was shaped for an audience'],
          model: 'Some read Twain’s tales. Others saw Bierstadt’s paintings or Buffalo Bill’s show. These made the West exciting but not always true to life.',
        },
        {
          kind: 'explain',
          prompt: 'What did Turner argue?',
          starters: ['Turner said', 'He believed', 'Critics note'],
          checklist: ['Mentions the frontier’s effect', 'Mentions a limit of the idea'],
          model: 'Turner said the frontier shaped the nation. He believed it built American character and democracy. Critics note that he gave little room to people already there.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE10',
          intro: 'Read this line from Turner, then answer the questions.',
          questions: [
            {
              id: 'we5-s1',
              question: 'What does Turner claim has happened?',
              options: [
                'The railroads have been torn up',
                'The country has lost a war',
                'The frontier era has ended',
                'The West has voted to leave the Union',
              ],
              correctIndex: 2,
              rationale: 'He says the frontier has gone.',
            },
            {
              id: 'we5-s2',
              question: 'What prompted his argument?',
              options: [
                'A census statement about the frontier line',
                'The sinking of a warship',
                'A gold strike in Alaska',
                'The assassination of a president',
              ],
              correctIndex: 0,
              rationale: 'He began with the census.',
            },
            {
              id: 'we5-s3',
              question: 'Which group would most likely challenge his story of open land?',
              options: ['Eastern art buyers', 'Native nations of the West', 'Show audiences', 'Railroad advertisers'],
              correctIndex: 1,
              rationale: 'They already lived on the land.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE09',
          intro: 'Answer (a), (b), and (c) using Turner’s claim.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Turner’s main claim.', model: 'Westward settlement explains much of American history.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE piece of evidence that supports it.',
              model: 'Land laws and railroads drew many people west and changed the country.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE limit of the claim.',
              model: 'It says little about Native peoples, Mexican Americans or Chinese workers.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which popular images of the West differed from western life from 1865 to 1893.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far image and life differed.' },
            { label: 'Context', hint: 'Migration after the war.' },
            { label: 'Evidence one', hint: 'Paintings, shows and books.' },
            { label: 'Evidence two', hint: 'Work, conflict and loss.' },
            { label: 'Complexity', hint: 'Explain why the image lasted.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Writers, painters and showmen made the West a popular story.[^we5-1][^we5-3]',
      'Turner turned that story into a theory about the nation.[^we5-4]',
    ],
    keyEvents: [
      { date: '1872', title: 'Roughing It', detail: 'Twain’s western tales appear.' },
      { date: '1883', title: 'Wild West show', detail: 'Buffalo Bill begins touring.' },
      { date: '1893', title: 'Frontier paper', detail: 'Turner argues the frontier shaped America.' },
    ],
  },
  washington: {
    keyActors: ['Writers', 'Painters', 'Showmen'],
    strategicObjective: 'Give audiences an exciting West.',
    underlyingAssumptions: ['People wanted adventure and scenery.[^we5-3]'],
    internalDebates: ['How much to stretch the truth.[^we5-1]'],
    homeFrontConstraints: ['Tickets and book sales mattered.[^we5-2]'],
  },
  hanoi: {
    keyActors: ['Native peoples', 'Mexican Americans', 'Chinese workers'],
    strategicObjective: 'Live their own lives, not a showman’s story.',
    underlyingAssumptions: ['Their history was part of the West too.[^we5-4]'],
    internalDebates: ['Whether to take part in the shows.[^we5-3]'],
    homeFrontConstraints: ['Popular tales often left them out.[^WE09]'],
  },
  causalChain: {
    decision: { actor: 'Frederick Jackson Turner', action: 'He argued that the frontier shaped the nation.', date: '1893' },
    assumption: { premise: 'The frontier explained American character.', blindSpot: 'Land he called free had owners.' },
    result: { immediate: 'Historians took up the idea.', counterAction: 'Later writers challenged what it left out.' },
    unintendedConsequence: 'A picture of the West that still shapes films and stories.',
    nextDecision: 'What really happened to the nations of the West?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What did the story leave out?',
    framing: 'Behind the show battles were real wars and broken treaties. Chapter 6 turns to them.',
  },
  citations: ['WE09', 'WE10', 'we5-1', 'we5-2', 'we5-3', 'we5-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
