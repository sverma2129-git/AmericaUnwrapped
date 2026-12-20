import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'gilded-labor',
  number: 3,
  timeframe: '1877–1894',
  leadImageId: 'homestead-1892',
  title: 'Workers fight back',
  subtitle: 'Strikes, unions and the power of the state',
  summary: 'Factory work was long, dangerous and poorly paid. Workers formed unions such as the Knights of Labor and the AFL. Great strikes broke out in 1877, 1892 and 1894. Each time, companies and governments used force, and the strikers lost.',
  layout: 'layered',
  sideLabels: ['Workers', 'Owners and government'],
  story: {
    objectives: {
      ah1: [
        'Describe the conditions of industrial work',
        'Compare the Knights of Labor and the AFL',
        'Explain why the great strikes failed',
      ],
      apush: [
        'Explain how workers responded to industrial conditions (Topic 6.7)',
        'Explain how government responded to labor conflict (Topic 6.7)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'work',
        kicker: '1870s–1900',
        headline: 'Hard work, little pay',
        body: [
          'The new factories made owners rich, but their workers saw little of it. A typical industrial worker put in about sixty hours a week and could still earn less than a family needed, so wives and children often took jobs too. Most workers also lost about a month of pay each year when business slowed.[^ga3-7][^ga3-8]',
          'A worker who complained alone could simply be fired, so workers acted together. Their main tool was the strike: everyone walked off the job until the owner gave in. Owners answered with lockouts, shutting workers out of the plant. From 1880 to 1900 there were more than 20,000 strikes and lockouts.[^ga3-7][^ga3-8]',
          'Some workers turned to violence. In the 1870s Irish coal miners in eastern Pennsylvania formed a secret group, the Molly Maguires, that used kidnappings, beatings and even murder to pressure the mine owners. The owners hired detectives who posed as miners and learned the members’ names. Twenty-four men were convicted, and ten were hanged in 1877. The harsh punishment crushed the group.[^ga3-10]',
        ],
        checkId: 'ga3-q1',
      },
      {
        id: '1877',
        imageId: 'railroad-strike-1877',
        kicker: '1877',
        headline: 'The Great Railroad Strike',
        body: [
          'In 1877, during a long business slump, the railroads cut wages again. Railroad workers walked out from Baltimore to St. Louis and stopped the trains.[^ga3-1] State militias fired on crowds, killing eleven people in Baltimore and twenty in Pittsburgh.[^ga3-1]',
          'President Rutherford B. Hayes sent federal troops to reopen the lines, and after six weeks the strike was over. Nearly 100 people had died.[^ga3-1] Hayes wrote in his diary: “The strikes have been put down by force; but now for the real remedy.”[^GA04] Force had ended the strike, he admitted, but not its causes. Many workers decided they needed lasting unions.[^ga3-1]',
        ],
        visual: { kind: 'quote', citationId: 'GA04' },
        checkId: 'ga3-q2',
      },
      {
        id: 'unions',
        kicker: '1880s',
        headline: 'Two kinds of unions',
        body: [
          'A union bargains with owners for all its members. The biggest union of the early 1880s, the Knights of Labor, welcomed skilled and unskilled workers, men and women. It shut out only lawyers, bankers and liquor dealers. It hoped to build a society that rewarded the people who did the work, and by 1886 it had more than 700,000 members.[^ga3-2][^ga3-8]',
          'The American Federation of Labor, or AFL, took a narrower path. It joined unions of skilled craft workers only and went after practical gains in pay, hours and safety, avoiding strikes when it could.[^ga3-4]',
        ],
        checkId: 'ga3-q3',
      },
      {
        id: 'haymarket',
        imageId: 'haymarket-1886',
        kicker: '1886',
        headline: 'Haymarket',
        body: [
          'On May 1, 1886, hundreds of thousands of workers struck for an eight-hour day.[^ga3-2] In Chicago, police guarding strikebreakers killed a striker, and labor leaders called a protest rally in Haymarket Square.[^ga3-9] As police broke it up, someone threw a bomb. Police fired into the crowd. Seven officers and at least four civilians died.[^ga3-3]',
          'No one ever learned who threw the bomb, but eight anarchists were convicted, and four were hanged.[^ga3-3][^ga3-9] Newspapers tied unions to violence and foreign radicals, and the Knights of Labor shrank fast.[^ga3-3][^ga3-9]',
        ],
        checkId: 'ga3-q4',
      },
      {
        id: 'strikes',
        imageId: 'pullman-troops',
        kicker: '1892–1894',
        headline: 'Homestead and Pullman',
        body: [
          'In 1892, after repeated wage cuts, steelworkers took over Andrew Carnegie’s mill in Homestead, Pennsylvania. The manager, Henry Clay Frick, hired hundreds of Pinkerton guards, a private police force. The guards came up the river by boat, and after hours of fighting they surrendered to the workers. Then the governor sent the state militia, and the union was destroyed.[^ga3-5]',
          'In 1894 George Pullman cut his workers’ wages by a quarter but not the rent they paid to live in his company town.[^ga3-6] Eugene Debs’s American Railway Union refused to handle Pullman cars, and trains stopped across the country.[^ga3-8] President Grover Cleveland sent federal troops, and a court ordered the strike to end. Debs went to jail and came out convinced that the government sided with owners. He went on to become the country’s best-known Socialist leader.[^ga3-6][^ga3-8]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'ga3-q5',
      },
    ],
    debate: {
      question: 'Why did the great strikes fail?',
      agreed: 'Each major strike ended in defeat for workers.[^ga3-1][^ga3-6]',
      positions: [
        {
          label: 'Government force',
          claim: 'Militias, troops and courts sided with owners and broke the strikes.',
          evidence: [
            'Federal troops ended the 1877 strike.[^ga3-1]',
            'A court order and soldiers broke the Pullman strike.[^ga3-6]',
          ],
        },
        {
          label: 'Divided workers',
          claim: 'Unions disagreed, and violence turned the public against them.',
          evidence: ['Haymarket linked unions with violence.[^ga3-3]', 'The AFL took only skilled workers.[^ga3-4]'],
        },
      ],
    },
    evidence: ['GA04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Great Railroad Strike', date: '1877' },
            { label: 'The Haymarket bombing', date: '1886' },
            { label: 'The Homestead strike', date: '1892' },
            { label: 'The Pullman strike', date: '1894' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the Knights of Labor and the AFL differ?',
          starters: ['The Knights', 'The AFL', 'So'],
          checklist: ['Mentions who each group accepted', 'Mentions their goals'],
          model: 'The Knights welcomed skilled and unskilled workers. The AFL took only skilled craft workers. So the AFL was smaller but more practical.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the government often side with owners?',
          starters: ['Leaders saw', 'They used', 'As a result'],
          checklist: ['Mentions troops or courts', 'Mentions a specific strike'],
          model: 'Leaders saw strikes as threats to order and property. They used militias, troops and court orders. As a result, the 1877 and Pullman strikes were broken.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GA04',
          intro: 'Read President Hayes’s diary entry, then answer the questions.',
          questions: [
            {
              id: 'ga3-s1',
              question: 'What does Hayes admit in this entry?',
              options: ['The strikers had won', 'Force had ended the strikes', 'Railroads had raised pay', 'Congress had acted'],
              correctIndex: 1,
              rationale: 'He says the strikes were put down by force.',
            },
            {
              id: 'ga3-s2',
              question: 'What caused the strikes he was writing about?',
              options: ['Railroad wage cuts', 'A new tariff', 'The end of slavery', 'A gold strike'],
              correctIndex: 0,
              rationale: 'Pay cuts set off the strike.',
            },
            {
              id: 'ga3-s3',
              question: 'Who had done the most to put the strikes down?',
              options: ['Union leaders', 'Federal troops', 'Striking workers', 'Railroad bankers'],
              correctIndex: 1,
              rationale: 'Militias fired on crowds, and federal troops ended the strike.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA04',
          intro: 'Answer (a), (b), and (c) using Hayes’s diary entry.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Hayes’s view of how the strikes ended.', model: 'He saw that force had ended them, but he thought force was not a real fix.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way workers tried to improve their position after 1877.',
              model: 'Workers joined unions such as the Knights of Labor, which had over 700,000 members by 1886.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE later strike that ended in a similar way.',
              model: 'The Pullman strike of 1894 was broken by federal troops.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the relative importance of reasons organized labor struggled from 1877 to 1894.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the main reason.' },
            { label: 'Context', hint: 'Industrial working conditions.' },
            { label: 'Evidence one', hint: 'Government force against strikes.' },
            { label: 'Evidence two', hint: 'Divisions and public fear after Haymarket.' },
            { label: 'Complexity', hint: 'Weigh force against division.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Workers organized against long hours and low pay.[^ga3-7][^ga3-2]',
      'Militias, troops and courts broke the great strikes.[^ga3-1][^ga3-6]',
    ],
    keyEvents: [
      { date: '1877', title: 'Great Railroad Strike', detail: 'Troops end a national strike.' },
      { date: '1886', title: 'Haymarket', detail: 'A bomb turns many against unions.' },
      { date: '1892', title: 'Homestead', detail: 'The steel union is crushed.' },
      { date: '1894', title: 'Pullman', detail: 'Soldiers and a court order break the strike.' },
    ],
  },
  washington: {
    keyActors: ['Railroad workers', 'Steelworkers', 'Union leaders'],
    strategicObjective: 'Win better pay, shorter hours and safer work.',
    underlyingAssumptions: ['Acting together would give them power.[^ga3-2]'],
    internalDebates: ['Whether to welcome all workers or only skilled ones.[^ga3-4]'],
    homeFrontConstraints: ['Strikes were often met with force.[^ga3-1]'],
  },
  hanoi: {
    keyActors: ['Company owners', 'Governors', 'The federal government'],
    strategicObjective: 'Keep factories and railroads running.',
    underlyingAssumptions: ['Strikes threatened order and property, and force came first.[^GA04]'],
    internalDebates: ['Whether to send troops.[^ga3-6]'],
    homeFrontConstraints: ['Public sympathy could shift.[^ga3-3]'],
  },
  causalChain: {
    decision: { actor: 'Railroad companies', action: 'They cut workers’ wages.', date: '1877' },
    assumption: { premise: 'Workers would accept the cuts.', blindSpot: 'Workers could shut down the national rail system.' },
    result: { immediate: 'Strikes spread across the country.', counterAction: 'Governments sent militias and troops.' },
    unintendedConsequence: 'Workers built larger unions.',
    nextDecision: 'Who were the workers filling the factories?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who were the new workers?', framing: 'Millions of immigrants came to work in American factories. Chapter 4 meets them.' },
  citations: ['GA04', 'ga3-1', 'ga3-2', 'ga3-3', 'ga3-4', 'ga3-5', 'ga3-6', 'ga3-7', 'ga3-8', 'ga3-9', 'ga3-10'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
