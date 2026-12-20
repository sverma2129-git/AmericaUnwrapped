import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-republicans',
  number: 7,
  timeframe: '1920–1928',
  leadImageId: 'coolidge',
  title: 'Business in the White House',
  subtitle: 'Harding, scandal, Coolidge and Hoover',
  summary: 'Harding promised normalcy and won big. His officials were caught in scandal. Coolidge favored business and kept government small. Hoover won in 1928 as prosperity held.',
  layout: 'layered',
  sideLabels: ['Small government', 'Public action'],
  story: {
    objectives: {
      ah1: ['Explain normalcy', 'Explain the scandals', 'Explain Republican economic ideas'],
      apush: [
        'Explain government policy in the 1920s (Topic 7.7)',
        'Explain conservative politics (Topic 7.7)',
        'Explain the election of 1928 (Topic 7.8)',
      ],
    },
    beats: [
      {
        id: 'normalcy',
        imageId: 'harding-portrait',
        kicker: '1920',
        headline: 'Normalcy',
        body: [
          'Republicans held the White House through the decade. In 1920 Warren Harding asked for “not heroics, but healing; not nostrums, but normalcy.” Voters tired of war and reform gave him 61 percent of the popular vote.[^TW14] [^tw7-1]',
          'Normalcy suggested calm, lower taxes and fewer crusades. It did not mean that government stepped back from everything. Republicans kept high tariffs, limited immigration and worked closely with business leaders. Their idea was that a government friendly to business would bring prosperity to the whole nation.',
        ],
        visual: { kind: 'quote', citationId: 'TW14' },
        checkId: 'tw7-q1',
      },
      {
        id: 'policy',
        kicker: 'In office',
        headline: 'Taxes and navies',
        body: [
          'Harding’s Treasury Secretary, the banker Andrew Mellon, cut taxes, with large savings for the wealthy. He argued that this would free money for investment. Congress also created a formal federal budget process.[^tw7-1]',
          'In foreign affairs the country had stayed out of the League, but it did not hide. In 1921 and 1922 it hosted a conference in Washington where the major powers agreed to limit their navies.[^tw7-1] It was an early effort at arms control. It depended on good faith, since it had weak means of enforcement.',
        ],
        checkId: 'tw7-q2',
      },
      {
        id: 'teapot',
        imageId: 'teapot',
        kicker: 'Scandal',
        headline: 'Teapot Dome',
        body: [
          'Harding chose some able advisers and also some friends who abused their posts. The worst case was called Teapot Dome, after a government oil reserve in Wyoming.[^tw7-1]',
          'Interior Secretary Albert Fall took bribes to lease public oil land to private companies. He was convicted and went to prison.[^tw7-1] Harding died in 1923, before the full story came out. The scandal became a lasting example of public property used for private gain.',
        ],
        checkId: 'tw7-q3',
      },
      {
        id: 'coolidge',
        imageId: 'coolidge',
        kicker: '1923',
        headline: 'Coolidge',
        body: [
          'Vice President Calvin Coolidge became president on Harding’s death. Quiet and careful, he helped restore trust, and he won a full term in 1924.[^tw7-1]',
          'He believed government should spend little and interfere little. He held that “the chief business of the American people is business.”[^TW15] [^tw7-1] Under him the boom rolled on, and stock prices climbed. Supporters saw wise restraint, while critics later argued that warning signs went ignored.',
        ],
        visual: { kind: 'quote', citationId: 'TW15' },
        checkId: 'tw7-q4',
      },
      {
        id: 'smith',
        imageId: 'hoover',
        kicker: '1928',
        headline: 'Hoover and Smith',
        body: [
          'In 1928 Coolidge did not run. Republicans chose Herbert Hoover, known for his relief work during the war and his years as Secretary of Commerce. Democrats chose Al Smith, the governor of New York.[^tw7-1]',
          'Smith was a Catholic, a city man and an opponent of Prohibition. Each of those facts counted against him with many voters, and some attacked his faith openly. Hoover beat him easily.[^tw7-1] The campaign drew together the decade’s divisions over religion, drink, city and country. Smith’s strength in large cities also hinted at a coalition to come.',
        ],
        checkId: 'tw7-q5',
      },
      {
        id: 'warning',
        kicker: 'His creed',
        headline: 'Keep government small',
        body: [
          'Hoover believed that free people and private groups should solve most problems, with government helping them work together. During the 1928 campaign and after, he spoke against a large federal role.',
          'He warned, “Bureaucracy is ever desirous of spreading its influence and its power.”[^TW16] [^tw7-3] Many voters shared that view in a time of plenty. A crash lay less than a year ahead of his term.[^tw7-1] How far government should go to meet a national disaster would soon become the central question of American politics.',
        ],
        visual: { kind: 'quote', citationId: 'TW16' },
        checkId: 'tw7-q6',
      },
    ],
    debate: {
      question: 'Did Republican policy cause the prosperity or merely ride it?',
      agreed: 'Both claims have been made.[^tw7-1]',
      positions: [
        {
          label: 'Caused',
          claim: 'Low taxes and order helped growth.',
          evidence: ['Taxes were cut.[^tw7-1]', 'Voters rewarded the party.[^tw7-1]'],
        },
        {
          label: 'Rode it',
          claim: 'New industries drove growth.',
          evidence: ['Cars and credit spread.[^tw7-1]', 'Weak spots went untouched.[^tw7-1]'],
        },
      ],
    },
    evidence: ['TW14', 'TW15'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Harding wins the presidency', date: '1920' },
            { label: 'Harding dies and Coolidge takes over', date: '1923' },
            { label: 'Coolidge wins a full term', date: '1924' },
            { label: 'Hoover defeats Smith', date: '1928' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did Republicans mean by small government?',
          starters: ['They', 'They also', 'So'],
          checklist: ['Mentions taxes or business', 'Mentions limits on government'],
          model: 'They cut taxes. They also left firms alone. So government stayed small.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the scandals matter?',
          starters: ['Fall', 'This', 'But'],
          checklist: ['Mentions bribes', 'Mentions trust'],
          model: 'Fall took bribes. This hurt trust in the government. But voters still backed the party.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW16',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'tw7-s1',
              question: 'The speaker is most concerned about',
              options: ['the growing size of the national debt', 'the growth of government power', 'the decline of the navy', 'the spread of the Klan'],
              correctIndex: 1,
              rationale: 'He warns against bureaucracy.',
            },
            {
              id: 'tw7-s2',
              question: 'A policy that fits this view is',
              options: [
                'public ownership of every power company',
                'limited federal role in the economy',
                'large federal work programs',
                'price controls in peacetime',
              ],
              correctIndex: 1,
              rationale: 'Keep government small.',
            },
            {
              id: 'tw7-s3',
              question: 'The view would soon be tested by',
              options: ['the Spanish American War', 'the Civil War', 'the Red Scare', 'the Great Depression'],
              correctIndex: 3,
              rationale: 'The crash came next.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW15',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the view expressed.', model: 'Business is central to American life.' },
            { label: 'b', prompt: 'Briefly explain ONE policy that reflected it.', model: 'Tax cuts or light regulation.' },
            { label: 'c', prompt: 'Briefly explain ONE limit of the prosperity.', model: 'Farmers and many workers did not share it.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the politics of the 1920s reversed Progressive reform.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how complete the reversal was.' },
            { label: 'Context', hint: 'Progressive Era.' },
            { label: 'Reversal', hint: 'Business first policy.' },
            { label: 'Continuity', hint: 'Some reforms stayed.' },
            { label: 'Complexity', hint: 'Include the budget and arms limits.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['After reform and war, voters chose leaders who promised calm and business.[^tw7-1]', 'Their confidence was soon tested.[^tw7-1]'],
    keyEvents: [
      { date: '1920', title: 'Harding', detail: 'Normalcy wins.' },
      { date: '1923', title: 'Coolidge', detail: 'He takes office.' },
      { date: '1924', title: 'Election', detail: 'Coolidge keeps office.' },
      { date: '1928', title: 'Hoover', detail: 'He beats Smith.' },
    ],
  },
  washington: {
    keyActors: ['Calvin Coolidge'],
    strategicObjective: 'Let business work with little interference.',
    underlyingAssumptions: ['Business serves the nation.[^tw7-1]'],
    internalDebates: ['How little to do.[^tw7-1]'],
    homeFrontConstraints: ['Scandal left by others.[^tw7-1]'],
  },
  hanoi: {
    keyActors: ['Al Smith'],
    strategicObjective: 'Win as a city Catholic.',
    underlyingAssumptions: ['New groups belong in politics.[^tw7-1]'],
    internalDebates: ['How to answer prejudice.[^tw7-1]'],
    homeFrontConstraints: ['Republican prosperity.[^tw7-1]'],
  },
  causalChain: {
    decision: { actor: 'Republicans', action: 'They cut taxes and favored business.', date: '1920s' },
    assumption: { premise: 'Prosperity would last.', blindSpot: 'Weaknesses would build.' },
    result: { immediate: 'The boom continued for a time.', counterAction: 'The stock market crashed.' },
    unintendedConsequence: 'A new political era began.',
    nextDecision: 'What happened after the crash?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What broke the boom?', framing: 'The market crash of 1929 and the long slump.' },
  citations: ['TW14', 'TW15', 'TW16', 'tw7-1', 'tw7-2', 'tw7-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
