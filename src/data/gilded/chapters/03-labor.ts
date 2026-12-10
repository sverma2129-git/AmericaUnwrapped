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
          'A typical factory worker put in about sixty hours a week. Many lost work for a month each year.[^ga3-7]',
          'From 1880 to 1900 there were over 20,000 strikes and lockouts.[^ga3-7]',
        ],
        checkId: 'ga3-q1',
      },
      {
        id: '1877',
        imageId: 'railroad-strike-1877',
        kicker: '1877',
        headline: 'The Great Railroad Strike',
        body: [
          'In 1877 railroads cut wages, and workers struck from Baltimore to St. Louis. Militias fired on crowds.[^ga3-1] A railroad president said strikers should get “a rifle diet for a few days and see how they like that kind of bread”.[^GA04]',
          'Federal troops ended the strike. Nearly 100 people died.[^ga3-1]',
        ],
        visual: { kind: 'quote', citationId: 'GA04' },
        checkId: 'ga3-q2',
      },
      {
        id: 'unions',
        kicker: '1880s',
        headline: 'Two kinds of unions',
        body: [
          'The Knights of Labor took skilled and unskilled workers, including women. By 1886 it had over 700,000 members.[^ga3-2]',
          'The American Federation of Labor joined skilled craft workers. It sought better pay, hours and safety.[^ga3-4]',
        ],
        checkId: 'ga3-q3',
      },
      {
        id: 'haymarket',
        imageId: 'haymarket-1886',
        kicker: '1886',
        headline: 'Haymarket',
        body: [
          'In May 1886, a bomb at a Chicago rally killed seven police officers. Police fired into the crowd.[^ga3-3]',
          'Eight anarchists were convicted without direct evidence, and four were hanged. Many Americans began to link unions with violence.[^ga3-3]',
        ],
        checkId: 'ga3-q4',
      },
      {
        id: 'strikes',
        imageId: 'pullman-troops',
        kicker: '1892–1894',
        headline: 'Homestead and Pullman',
        body: [
          'In 1892 steelworkers at Homestead fought Pinkerton guards. The governor sent the militia, and the union was crushed.[^ga3-5]',
          'In 1894 Pullman workers struck after wage cuts. President Cleveland sent soldiers, and union leader Eugene Debs was jailed.[^ga3-6]',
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
          intro: 'Read Thomas Scott’s remark, then answer the questions.',
          questions: [
            {
              id: 'ga3-s1',
              question: 'What does Scott suggest for strikers?',
              options: ['Higher pay', 'Force against them', 'A shorter workday', 'A union contract'],
              correctIndex: 1,
              rationale: 'A rifle diet means force.',
            },
            {
              id: 'ga3-s2',
              question: 'What caused the strike he was reacting to?',
              options: ['Railroad wage cuts', 'A new tariff', 'The end of slavery', 'A gold strike'],
              correctIndex: 0,
              rationale: 'Pay cuts set off the strike.',
            },
            {
              id: 'ga3-s3',
              question: 'How did the strike end?',
              options: ['Workers won higher pay', 'Congress banned railroads', 'Federal troops broke it', 'Owners resigned'],
              correctIndex: 2,
              rationale: 'Troops ended it.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GA04',
          intro: 'Answer (a), (b), and (c) using Scott’s remark.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Scott’s attitude toward strikers.', model: 'He wanted them met with force, not better pay.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE response by workers to such attitudes.',
              model: 'Workers formed unions such as the Knights of Labor.',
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
    underlyingAssumptions: ['Strikes threatened order and property.[^GA04]'],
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
  citations: ['GA04', 'ga3-1', 'ga3-2', 'ga3-3', 'ga3-4', 'ga3-5', 'ga3-6', 'ga3-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
