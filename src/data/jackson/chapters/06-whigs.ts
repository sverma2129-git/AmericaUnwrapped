import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-whigs',
  number: 6,
  timeframe: '1834–1840',
  leadImageId: 'log-cabin',
  title: 'Panic and the Whigs',
  subtitle: 'A new party, a depression and the log cabin campaign',
  summary: 'Jackson’s enemies joined to form the Whig Party. Van Buren won in 1836 but soon faced the Panic of 1837. The Whigs blamed him. In 1840 they won with Harrison and a lively campaign.',
  layout: 'layered',
  sideLabels: ['Democrats', 'Whigs'],
  story: {
    objectives: {
      ah1: ['Explain who the Whigs were', 'Explain the causes of the Panic of 1837', 'Analyze the campaign of 1840'],
      apush: [
        'Explain how parties developed (Topic 4.7)',
        'Explain the causes of economic crisis (Topic 4.5)',
        'Explain how campaigns changed (Topic 4.7)',
      ],
    },
    beats: [
      {
        id: 'whigs',
        kicker: '1834',
        headline: 'A new party',
        body: [
          'By 1834 Jackson’s opponents had organized as the Whig Party. It gathered supporters of John Quincy Adams and Henry Clay, southerners angry at Jackson’s stand against nullification and some northerners who opposed slavery.[^ja6-1]',
          'These groups did not agree on everything. What united them at first was resentment of Andrew Jackson and his use of power. The name was chosen with care. In British and American history, Whigs had opposed the power of a king, so the label accused Jackson of behaving like one.[^ja6-1] Their rise gave the country two competing national parties again.',
        ],
        checkId: 'ja6-q1',
      },
      {
        id: 'program',
        kicker: 'Ideas',
        headline: 'What Whigs wanted',
        body: [
          'Over time the Whigs developed a positive program. They favored an active federal government that would encourage economic growth through roads and canals, a protective tariff and a national bank. Many also supported public schools and moral reform.[^ja6-2] Democrats, by contrast, generally wanted limited federal action and warned that such programs served the privileged.',
          'The new party was not ready to unite behind one candidate in 1836. It ran more than one candidate, hoping to prevent anyone from winning a majority and to send the election to the House. The plan failed, and Martin Van Buren, Jackson’s chosen successor, won.[^ja6-2]',
        ],
        checkId: 'ja6-q2',
      },
      {
        id: 'panic',
        kicker: '1837',
        headline: 'The panic',
        body: [
          'Van Buren had barely taken office when the economy collapsed. The Bank of England cut back on loans to American businesses, depositors rushed to withdraw coin and the price of cotton fell. The Specie Circular added to the shortage of hard money.[^ja6-2]',
          'The Panic of 1837 brought failed banks, falling prices and scarce credit. The distress lasted for years. Eight states and one territory, which had borrowed heavily to build canals and railroads, defaulted on their loans from British lenders.[^ja6-1] Van Buren held that the federal government should not rescue businesses, which left him exposed to blame.',
        ],
        checkId: 'ja6-q3',
      },
      {
        id: 'blame',
        imageId: 'van-buren-cartoon',
        kicker: '1837–1840',
        headline: 'Who was to blame?',
        body: [
          'Hard times gave the Whigs their opening. They argued that Jackson’s war on the national bank and his demand for coin had wrecked credit, and that Van Buren had done nothing to repair the damage.[^ja6-2]',
          'Voters tend to hold the party in power responsible for a slump, whatever its causes, and this one had causes abroad as well as at home. By 1840 the president who had inherited Jackson’s policies also carried the blame for their results.[^ja6-2]',
        ],
        checkId: 'ja6-q4',
      },
      {
        id: 'cider',
        kicker: '1840',
        headline: 'Log cabin and hard cider',
        body: [
          'The Whigs passed over Clay and nominated William Henry Harrison, the victor of Tippecanoe, with John Tyler for vice president.[^ja6-1] A Democrat sneered that Harrison would “sit the remainder of his days in his log cabin.”[^JA13]',
          'The Whigs seized the insult and made the cabin and a barrel of cider their badges. They cast Harrison as a plain man of the frontier and Van Buren as a soft aristocrat. In fact, Harrison came from a rich Virginia family.[^ja6-3] His party had mocked such appeals before. Now it made one of its own.',
        ],
        visual: { kind: 'quote', citationId: 'JA13' },
        checkId: 'ja6-q5',
      },
      {
        id: 'win',
        kicker: '1840',
        headline: 'A great campaign',
        body: [
          'With the slogan “Tippecanoe and Tyler Too,” the Whigs held huge rallies, sang campaign songs, served drink and formed local clubs.[^JA12] [^ja6-3] Women attended and sometimes wrote for the cause, although they could not vote.',
          'Harrison won. The turnout of eligible voters was far higher than in earlier contests. The election showed that the methods Jackson’s party had pioneered now belonged to both sides. Democrats and Whigs competed in every region, and this second party system shaped politics until the question of slavery broke it apart in the 1850s.[^ja6-1]',
        ],
        visual: { kind: 'quote', citationId: 'JA12' },
        checkId: 'ja6-q6',
      },
    ],
    debate: {
      question: 'Did the Whigs win on ideas or on image?',
      agreed: 'Hard times and a lively campaign came together.[^ja6-2] [^ja6-3]',
      positions: [
        {
          label: 'Ideas',
          claim: 'Voters wanted a government that would act in hard times.',
          evidence: ['Whigs favored a bank and internal improvements.[^ja6-2]', 'The panic discredited hard money.[^ja6-2]'],
        },
        {
          label: 'Image',
          claim: 'Symbols and spectacle mattered more.',
          evidence: ['Rallies and cider drew crowds.[^ja6-3]', 'A rich man posed as a plain one.[^ja6-3]'],
        },
      ],
    },
    evidence: ['JA12', 'JA13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Jackson’s foes form the Whig Party', date: '1834' },
            { label: 'Van Buren wins', date: '1836' },
            { label: 'The panic strikes', date: '1837' },
            { label: 'Harrison wins the log cabin campaign', date: '1840' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Whigs win in 1840?',
          starters: ['The panic', 'The Whigs', 'As a result'],
          checklist: ['Mentions economy', 'Mentions campaign methods'],
          model: 'The panic made many unhappy. The Whigs ran a war hero with a simple image. As a result, they won.',
        },
        {
          kind: 'explain',
          prompt: 'How did the second party system work?',
          starters: ['Democrats', 'Whigs', 'Both'],
          checklist: ['Mentions a difference', 'Mentions competition'],
          model: 'Democrats distrusted banks and strong federal economic action. Whigs favored both. Both competed across the country for voters.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA13',
          intro: 'Read this jeer, then answer the questions.',
          questions: [
            {
              id: 'ja6-s1',
              question: 'The writer intends to',
              options: ['praise Harrison’s war record', 'support the national bank', 'mock Harrison as unfit', 'oppose the tariff'],
              correctIndex: 2,
              rationale: 'It suggests he would stay idle.',
            },
            {
              id: 'ja6-s2',
              question: 'The Whigs responded by',
              options: ['withdrawing from the race', 'embracing the image', 'suing the writer', 'ignoring the voters'],
              correctIndex: 1,
              rationale: 'They used cabin symbols.',
            },
            {
              id: 'ja6-s3',
              question: 'This episode reflects a politics that',
              options: ['sought to seem close to plain voters', 'avoided all public appeals', 'was decided entirely by members of Congress', 'had no use for newspapers'],
              correctIndex: 0,
              rationale: 'Both parties courted common voters.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA12',
          intro: 'Answer (a), (b), and (c) using the slogan and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe what the slogan refers to.',
              model: 'Harrison’s victory at Tippecanoe and his running mate Tyler.',
            },
            { label: 'b', prompt: 'Briefly explain ONE condition that helped the Whigs.', model: 'The Panic of 1837 and its slump.' },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way the campaign used democratic methods.',
              model: 'It held rallies and formed clubs to draw voters.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which economic conditions shaped politics from 1836 to 1840.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the economy mattered.' },
            { label: 'Context', hint: 'The bank war and land boom.' },
            { label: 'Cause', hint: 'The panic and slump.' },
            { label: 'Other causes', hint: 'Campaign methods and Harrison’s image.' },
            { label: 'Complexity', hint: 'Weigh both.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'A party built against Jackson found its chance in a slump.[^ja6-1] [^ja6-2]',
      'In 1840 the Whigs used the Democrats’ own methods to win.[^ja6-3]',
    ],
    keyEvents: [
      { date: '1834', title: 'Whigs form', detail: 'Jackson’s foes unite.' },
      { date: '1836', title: 'Van Buren wins', detail: 'The Democrats hold power.' },
      { date: '1837', title: 'Panic', detail: 'The economy crashes.' },
      { date: '1840', title: 'Harrison wins', detail: 'The log cabin campaign.' },
    ],
  },
  washington: {
    keyActors: ['Henry Clay', 'William Henry Harrison'],
    strategicObjective: 'Win power with a program and a hero.',
    underlyingAssumptions: ['Government can help the economy.[^ja6-2]'],
    internalDebates: ['Which candidate to run.[^ja6-1]'],
    homeFrontConstraints: ['The party was new.[^ja6-1]'],
  },
  hanoi: {
    keyActors: ['Martin Van Buren'],
    strategicObjective: 'Hold the Democratic line.',
    underlyingAssumptions: ['Keep government out of banking.[^ja6-2]'],
    internalDebates: ['How to answer the slump.[^ja6-2]'],
    homeFrontConstraints: ['The economy stayed weak.[^ja6-1]'],
  },
  causalChain: {
    decision: { actor: 'Van Buren', action: 'He held to Jackson’s money policy.', date: '1837' },
    assumption: { premise: 'The economy would recover soon.', blindSpot: 'The slump would last years.' },
    result: { immediate: 'Hard times spread.', counterAction: 'Whigs blamed him.' },
    unintendedConsequence: 'He lost in 1840.',
    nextDecision: 'What would Harrison do?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who was still left out of this democracy?', framing: 'Mass politics did not mean rights for everyone.' },
  citations: ['JA12', 'JA13', 'ja6-1', 'ja6-2', 'ja6-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
