import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-wilson',
  number: 7,
  timeframe: '1913–1916',
  leadImageId: 'wilson-congress',
  title: 'Wilson’s New Freedom',
  subtitle: 'Lower tariffs, an income tax, the Federal Reserve and new limits on business',
  summary: 'Woodrow Wilson moved fast after 1913. He cut tariffs and added a small income tax. He created the Federal Reserve to manage money and banks. He signed new rules for business and an eight-hour day for railroad workers. But he also let his officials segregate federal offices.',
  layout: 'layered',
  sideLabels: ['Wilson’s reforms', 'Their limits'],
  story: {
    objectives: {
      ah1: [
        'Explain how the 16th Amendment and Underwood tariff changed taxes',
        'Describe what the Federal Reserve does',
        'Explain the limits of Wilson’s reforms',
      ],
      apush: [
        'Explain how Wilson expanded the federal role in the economy (Topic 7.4)',
        'Explain the continuity of racial discrimination in national policy (Topic 7.4)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'tax',
        imageId: 'wilson-congress',
        kicker: '1913',
        headline: 'A new tax',
        body: [
          'Woodrow Wilson took office in March 1913, promising his New Freedom: break the power of big business and give small companies a fair chance. In April he did something no president had done since John Adams. He went to Congress and gave his speech in person, to show that he meant to lead.[^pe7-9]',
          'His first target was the tariff, a tax on goods from other countries. Wilson argued that high tariffs helped monopolies and made shoppers pay more.[^pe7-9] His tariff law made the biggest cuts since the Civil War.[^pe7-1]',
          'Lower tariffs meant less money for the government, so the law added a small income tax to make up for it.[^pe7-9] The 16th Amendment, adopted in February 1913, allowed it.[^pe7-1] It said Congress could tax incomes “from whatever source derived”, meaning from any kind of earnings.[^PE14]',
        ],
        visual: { kind: 'quote', citationId: 'PE14' },
        checkId: 'pe7-q1',
      },
      {
        id: 'fed',
        kicker: '1913',
        headline: 'The Federal Reserve',
        body: [
          'Next Wilson turned to banks. In the Panic of 1907, a financial scare shook the banks. The country had no central bank to step in, so the banker J. P. Morgan had to organize private money to calm things down.[^pe7-3]',
          'Then a congressional committee showed how a few banks and companies controlled much of the nation’s wealth.[^pe7-9]',
          'In December 1913 Wilson signed the Federal Reserve Act. It set up twelve regional reserve banks under a board chosen by the president.[^pe7-2][^pe7-3] The Fed could change interest rates and add or remove money as business grew or slowed. It still runs the nation’s banking system today.[^pe7-9]',
        ],
        checkId: 'pe7-q2',
      },
      {
        id: 'ftc',
        kicker: '1914',
        headline: 'New rules for business',
        body: [
          'Wilson then went after unfair business. In 1914 Congress created the Federal Trade Commission, or FTC. It could look into unfair business practices and tell the public about them.[^pe7-4][^pe7-9]',
          'The Clayton Act spelled out what the old Sherman Act had left vague. It banned mergers that cut competition and barred one person from running competing companies.[^pe7-8] It also banned some price-fixing.[^pe7-9]',
          'On paper, it also kept unions and farm groups from being treated as trusts.[^pe7-4] Unions and farmers welcomed the change.[^pe7-9]',
        ],
        checkId: 'pe7-q3',
      },
      {
        id: 'workers',
        kicker: '1916',
        headline: 'Help for workers',
        body: [
          'In 1916 Wilson did more for workers. When railroad unions threatened a national strike, he signed the Adamson Act. It gave railroad workers an eight-hour day.[^pe7-5][^pe7-9]',
          'That year he also signed a child labor law. It kept goods made by young children out of trade between states. The Supreme Court struck it down in 1918.[^pe7-7]',
        ],
        checkId: 'pe7-q4',
      },
      {
        id: 'segregation',
        imageId: 'wilson-portrait',
        kicker: '1913–1916',
        headline: 'Segregated offices',
        body: [
          'In 1912 Wilson had asked Black voters for support, and many gave it.[^pe7-9] Once in office, he let his cabinet split federal offices by race. The Post Office and the Treasury did so.[^pe7-6]',
          'Wilson, who grew up in the South, claimed segregation reduced friction between the races. Many Black federal workers were demoted or fired.[^pe7-9]',
          'Black Americans fought back with letters, petitions and mass meetings.[^pe7-6] Wilson’s record shows the limit of much progressive reform: it promised fairness, but often only for white Americans.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe7-q5',
      },
      {
        id: 'divided',
        kicker: '1890–1920',
        headline: 'Where progressives split',
        body: [
          'Progressives agreed that industrial America needed fixing. They did not agree on how, or for whom.',
          'They split over race. Many white progressives called the Southern laws that took the vote from Black men a reform.[^pe4-5] Wilson, a progressive, segregated federal offices.[^pe7-6] Du Bois and the Niagara Movement called for open protest for equal rights.[^PE09]',
          'They split over who should govern. Some trusted trained experts and put a few in charge of cities.[^pe3-2] Others gave voters more power with the direct primary, the initiative and the referendum.[^pe3-7][^pe3-3]',
          'They split over immigration too. Many wanted fewer newcomers, and in 1917 Congress made immigrants pass a reading test. Wilson blocked a quota bill, but quotas became law in 1921.[^pe3-9]',
        ],
        checkId: 'pe7-q10',
      },
    ],
    debate: {
      question: 'Was Wilson a great reformer?',
      agreed: 'Wilson signed several major laws from 1913 to 1916.[^pe7-1][^pe7-2]',
      positions: [
        {
          label: 'Yes',
          claim: 'He changed taxes, banking and business rules for generations.',
          evidence: [
            'He created the Federal Reserve.[^pe7-2]',
            'He signed the Clayton Act and an eight-hour day.[^pe7-4][^pe7-5]',
          ],
        },
        {
          label: 'Only for some',
          claim: 'His reforms left out Black Americans and even made things worse for them.',
          evidence: ['He let officials segregate federal offices.[^pe7-6]', 'Black Americans protested his policy.[^pe7-6]'],
        },
      ],
    },
    evidence: ['PE14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The 16th Amendment is adopted', date: '1913' },
            { label: 'Wilson signs the Federal Reserve Act', date: '1913' },
            { label: 'Congress passes the Clayton Act', date: '1914' },
            { label: 'Wilson signs the Adamson Act', date: '1916' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the 16th Amendment matter?',
          starters: ['Before 1913', 'The amendment', 'This gave'],
          checklist: ['Mentions the income tax', 'Mentions government revenue'],
          model: 'Before 1913, the government relied mostly on tariffs. The amendment allowed a national income tax. This gave the government a large new source of money.',
        },
        {
          kind: 'explain',
          prompt: 'What does the Federal Reserve do?',
          starters: ['The Federal Reserve', 'It can', 'This helps'],
          checklist: ['Mentions banks or money', 'Mentions interest rates'],
          model: 'The Federal Reserve is the country’s central bank system. It can change interest rates and the money supply. This helps it respond to financial panics.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE14',
          intro: 'Read the 16th Amendment, then answer the questions.',
          questions: [
            {
              id: 'pe7-s1',
              question: 'What power does the amendment give Congress?',
              options: ['To ban tariffs', 'To tax incomes', 'To elect senators', 'To regulate banks'],
              correctIndex: 1,
              rationale: 'It allows an income tax.',
            },
            {
              id: 'pe7-s2',
              question: 'Which law first used this power?',
              options: ['The Underwood tariff', 'The Sherman Act', 'The Hepburn Act', 'The Pure Food Act'],
              correctIndex: 0,
              rationale: 'It added a small income tax.',
            },
            {
              id: 'pe7-s3',
              question: 'Which group had long wanted an income tax?',
              options: ['Railroad owners', 'Eastern bankers', 'Populists and reformers', 'Political machines'],
              correctIndex: 2,
              rationale: 'They wanted the rich to pay more.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE14',
          intro: 'Answer (a), (b), and (c) using the 16th Amendment.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe what the amendment allows.',
              model: 'Congress may tax incomes without dividing the tax among the states.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way Wilson used this power.',
              model: 'The Underwood tariff added a small graduated income tax.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other reform Wilson signed.',
              model: 'The Federal Reserve Act created twelve regional reserve banks.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Woodrow Wilson’s presidency fulfilled the goals of the Progressive movement from 1913 to 1916.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far he fulfilled them.' },
            { label: 'Context', hint: 'Progressive goals before 1913.' },
            { label: 'Evidence one', hint: 'Taxes, the Federal Reserve and business rules.' },
            { label: 'Evidence two', hint: 'Segregation and other limits.' },
            { label: 'Complexity', hint: 'Compare goals with results.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Wilson changed taxes, banking and business rules.[^pe7-1][^pe7-2][^pe7-4]',
      'He also allowed segregation in federal offices.[^pe7-6]',
    ],
    keyEvents: [
      { date: '1913', title: '16th Amendment', detail: 'An income tax is allowed.' },
      { date: '1913', title: 'Federal Reserve Act', detail: 'A central bank system is created.' },
      { date: '1914', title: 'Clayton Act', detail: 'New limits on business.' },
      { date: '1916', title: 'Adamson Act', detail: 'An eight-hour day for railroad workers.' },
    ],
  },
  washington: {
    keyActors: ['Woodrow Wilson', 'Democrats in Congress', 'Farmers and workers'],
    strategicObjective: 'Lower tariffs and limit big business.',
    underlyingAssumptions: ['Government should end special privileges for the rich.[^pe7-1]'],
    internalDebates: ['How far to regulate business.[^pe7-4]'],
    homeFrontConstraints: ['Bankers and business pushed back.[^pe7-2]'],
  },
  hanoi: {
    keyActors: ['Black federal workers', 'African American leaders', 'The NAACP'],
    strategicObjective: 'Keep their jobs and equal treatment.',
    underlyingAssumptions: ['A reform president should treat them fairly.[^pe7-6]'],
    internalDebates: ['How to protest.[^pe7-6]'],
    homeFrontConstraints: ['The administration ignored their protests.[^pe7-6]'],
  },
  causalChain: {
    decision: { actor: 'Wilson and Congress', action: 'They created the Federal Reserve.', date: '1913' },
    assumption: { premise: 'A central bank could prevent panics.', blindSpot: 'Bankers and the public distrusted central banks.' },
    result: { immediate: 'Twelve regional reserve banks opened.', counterAction: 'The government gained power over money and credit.' },
    unintendedConsequence: 'The Federal Reserve still runs today.',
    nextDecision: 'How would war change the country?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What came next?',
    framing: 'World War I soon pulled the United States into global affairs. That story comes in the next unit.',
  },
  citations: ['PE14', 'pe7-1', 'pe7-2', 'pe7-3', 'pe7-4', 'pe7-5', 'pe7-6', 'pe7-7', 'pe7-8', 'pe7-9'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
