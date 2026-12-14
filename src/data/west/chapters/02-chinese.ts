import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-chinese',
  number: 2,
  timeframe: '1850s–1886',
  leadImageId: 'chinese-railroad-workers',
  title: 'Chinese migrants and exclusion',
  subtitle: 'Railroad work, violence and the first big law against immigrants',
  summary: 'Thousands of Chinese came to the West to mine, farm and build railroads. Many white workers saw them as rivals. In 1882 Congress banned Chinese laborers from entering. In 1885, white miners in Rock Springs, Wyoming, killed 28 Chinese. The courts sometimes protected Chinese residents, but exclusion lasted until 1943.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Making a life', 'Shutting the door'],
  story: {
    objectives: {
      ah1: [
        'Explain why Chinese workers came to the West',
        'Describe the hostility they faced',
        'Explain what the Chinese Exclusion Act did',
      ],
      apush: [
        'Explain why migrants moved to the West (Topic 6.3)',
        'Explain how competition for work increased conflict (Topic 6.3)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'arrive',
        kicker: '1850s–1860s',
        headline: 'Across the Pacific',
        body: [
          'In the 1850s, Chinese workers began crossing the Pacific to work in California’s gold mines. They mined gold, farmed and worked in factories, especially making clothes.[^we2-1]',
          'Most came to earn money to send home to their families. Many also had to pay back merchants who had loaned them the cost of the trip.[^we2-1] That debt left them little choice but to take whatever pay they were offered.',
          'Some saved enough to open their own businesses.[^we2-1]',
        ],
        checkId: 'we2-q1',
      },
      {
        id: 'rails',
        imageId: 'chinese-railroad-workers',
        kicker: '1860s',
        headline: 'Building the railroad',
        body: [
          'The Central Pacific Railroad needed thousands of workers to build its line east from California over the Sierra Nevada mountains. It hired Chinese workers. Up to 12,000 worked on the line at one time.[^we2-5]',
          'The work meant blasting tunnels through solid rock and cutting ledges into cliffs.',
          'Many died. The company kept no count of the dead. Estimates run from about 50 to more than 1,000.[^we2-5]',
        ],
        checkId: 'we2-q2',
      },
      {
        id: 'hostility',
        kicker: '1870s',
        headline: 'Rivals and scapegoats',
        body: [
          'As more Chinese arrived, many white workers turned against them. Because the Chinese worked for less, white workers feared losing their jobs or seeing their pay cut.[^we2-1]',
          'Some critics spread false stories about Chinese neighborhoods. Others argued openly that Chinese people were a lesser race.[^we2-1] California passed laws that made Chinese businesses and workers buy special licenses and kept them from becoming citizens.[^we2-1]',
          'Not everyone agreed. Mark Twain wrote of Chinese residents: “They are quiet, peaceable, tractable, free from drunkenness, and they are as industrious as the day is long.”[^WE04] Tractable means easy to manage.',
        ],
        visual: { kind: 'quote', citationId: 'WE04' },
        checkId: 'we2-q3',
      },
      {
        id: 'exclusion',
        kicker: '1882',
        headline: 'The Exclusion Act',
        body: [
          'Western politicians pushed Congress to stop Chinese immigration. In 1879 President Hayes vetoed one limit because it broke a treaty with China.[^we2-1]',
          'In 1882, Congress banned Chinese laborers from entering the country for ten years.[^we2-3] The law claimed that “the coming of Chinese laborers to this country endangers the good order of certain localities”.[^WE03] The law blamed Chinese workers for trouble in western towns.',
          'It was the first major law to shut out people because of where they came from. Congress later made the ban permanent. It lasted until 1943.[^we2-3]',
        ],
        visual: { kind: 'quote', citationId: 'WE03' },
        checkId: 'we2-q4',
      },
      {
        id: 'after',
        imageId: 'rock-springs-1885',
        kicker: '1885–1886',
        headline: 'Violence and a court case',
        body: [
          'Violence went on. In Rock Springs, Wyoming, the Union Pacific railroad owned the coal mines. It had hired Chinese miners for lower pay, and white miners resented it.[^we2-2]',
          'In 1885, after a fight in a mine, a white mob attacked the town’s Chinese neighborhood. They killed 28 Chinese and burned their homes. Sixteen miners were arrested, but no one was charged.[^we2-2]',
          'Chinese Americans also fought back in court. San Francisco officials refused laundry permits to Chinese owners while granting them to others. In 1886 the Supreme Court ruled that a law applied “with an evil eye and an unequal hand” broke the promise of equal protection.[^WE05][^we2-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we2-q5',
      },
    ],
    debate: {
      question: 'What drove exclusion?',
      agreed: 'Congress banned Chinese laborers in 1882.[^we2-3]',
      positions: [
        {
          label: 'Fear for jobs and wages',
          claim: 'White workers wanted to remove people who would work for less.',
          evidence: [
            'Workers resented low Chinese wages.[^we2-1]',
            'Miners at Rock Springs turned on Chinese coworkers.[^we2-2]',
          ],
        },
        {
          label: 'Racial prejudice',
          claim: 'Laws singled out one people, which wage worries alone cannot explain.',
          evidence: ['The ban named Chinese laborers.[^WE03]', 'Officials treated Chinese laundry owners unequally.[^we2-4]'],
        },
      ],
    },
    evidence: ['WE03', 'WE04', 'WE05'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Chinese workers begin arriving', date: '1850s' },
            { label: 'The first line across the country is finished', date: '1869' },
            { label: 'Congress passes the Exclusion Act', date: '1882' },
            { label: 'Miners attack Chinese residents at Rock Springs', date: '1885' },
            { label: 'The Court rules in Yick Wo v. Hopkins', date: '1886' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did many white workers turn against the Chinese?',
          starters: ['They feared', 'Chinese workers often', 'Leaders then'],
          checklist: ['Mentions jobs or wages', 'Mentions laws or violence'],
          model: 'They feared losing jobs. Chinese workers often accepted low pay. Leaders then pushed for laws, and some people turned to violence.',
        },
        {
          kind: 'explain',
          prompt: 'What did the Exclusion Act change?',
          starters: ['In 1882', 'For the first time', 'It lasted'],
          checklist: ['Mentions the ban on laborers', 'Mentions that it was new or long lasting'],
          model: 'In 1882 Congress banned Chinese laborers. For the first time, a major law limited who could come. It lasted until 1943.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE03',
          intro: 'Read this part of the 1882 law, then answer the questions.',
          questions: [
            {
              id: 'we2-s1',
              question: 'What reason does the law give?',
              options: [
                'Chinese workers had broken the railroads',
                'China had declared war',
                'Chinese laborers endangered good order',
                'The country had no more land for farming',
              ],
              correctIndex: 2,
              rationale: 'The clause states this claim.',
            },
            {
              id: 'we2-s2',
              question: 'Which group would most likely support the law?',
              options: [
                'White workers worried about wages',
                'Companies seeking more cheap labor',
                'Chinese diplomats',
                'Chinese merchants in San Francisco',
              ],
              correctIndex: 0,
              rationale: 'Wage rivalry drove much of the support.',
            },
            {
              id: 'we2-s3',
              question: 'Which later change reversed this policy?',
              options: ['The 15th Amendment', 'Repeal during World War II', 'The Homestead Act', 'The Dawes Act of 1887'],
              correctIndex: 1,
              rationale: 'Congress repealed the exclusion acts in 1943.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE04',
          intro: 'Answer (a), (b), and (c) using Twain’s description.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Twain’s view of Chinese residents.', model: 'He saw them as peaceful, sober and hard-working.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason many Westerners disagreed.',
              model: 'Many white workers saw Chinese laborers as rivals who lowered wages.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE development that went against Twain’s view.',
              model: 'The Exclusion Act of 1882 treated Chinese laborers as a danger.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the relative importance of causes of hostility toward Chinese migrants from 1865 to 1886.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the strongest cause.' },
            { label: 'Context', hint: 'Chinese migration for gold and railroads.' },
            { label: 'Evidence one', hint: 'Job and wage rivalry.' },
            { label: 'Evidence two', hint: 'Racial prejudice in law.' },
            { label: 'Complexity', hint: 'Show how the two causes fed each other.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'A door closes',
    dateline: '1882',
    location: 'Washington, D.C.',
    quote: CITATION_REGISTRY.WE03.exactQuotation!,
    quoteCitationId: 'WE03',
    quoteSpeaker: 'Chinese Exclusion Act',
    quoteContext: 'The reason Congress gave in the law itself',
  },
  whatHappened: {
    narrative: [
      'Chinese workers mined, farmed and built railroads.[^we2-1][^we2-5]',
      'Hostility led to violence and to the Exclusion Act of 1882.[^we2-2][^we2-3]',
    ],
    keyEvents: [
      { date: '1869', title: 'Railroad finished', detail: 'Chinese crews had built much of the western line.' },
      { date: '1882', title: 'Chinese Exclusion Act', detail: 'Laborers are barred from entering.' },
      { date: '1885', title: 'Rock Springs', detail: 'White miners attack Chinese residents.' },
      { date: '1886', title: 'Yick Wo v. Hopkins', detail: 'The Court rejects unequal enforcement.' },
    ],
  },
  washington: {
    keyActors: ['Chinese workers', 'Chinese merchants', 'Chinese diplomats'],
    strategicObjective: 'Earn a living and defend their rights.',
    underlyingAssumptions: ['Courts might apply the law equally.[^WE05]'],
    internalDebates: ['Whether to stay or return to China.[^we2-2]'],
    homeFrontConstraints: ['Laws and violence limited their choices.[^we2-1]'],
  },
  hanoi: {
    keyActors: ['White workers', 'California lawmakers', 'Congress'],
    strategicObjective: 'Stop Chinese labor from competing.',
    underlyingAssumptions: ['Fewer Chinese workers would mean better pay.[^we2-1]'],
    internalDebates: ['How to square a ban with a treaty with China.[^we2-1]'],
    homeFrontConstraints: ['Courts could strike down unequal practices.[^we2-4]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It barred Chinese laborers from entering the country.', date: '1882' },
    assumption: { premise: 'A ban would calm the West.', blindSpot: 'Hatred did not stop at the border.' },
    result: {
      immediate: 'New arrivals of laborers were cut off.',
      counterAction: 'Chinese residents went to court and asked their government for help.',
    },
    unintendedConsequence: 'A model for later laws that shut out groups of people.',
    nextDecision: 'Who else was heading west?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What pulled people west?',
    framing: 'Free land, silver and railroads drew newcomers by the thousands. Chapter 3 follows them.',
  },
  citations: ['WE03', 'WE04', 'WE05', 'we2-1', 'we2-2', 'we2-3', 'we2-4', 'we2-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
