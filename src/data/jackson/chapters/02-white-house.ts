import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-white-house',
  number: 2,
  timeframe: '1829–1833',
  leadImageId: 'king-andrew',
  title: 'Jackson takes charge',
  subtitle: 'Rotating officeholders, a cabinet scandal and a president who used the veto',
  summary: 'Jackson replaced many officeholders with loyal supporters, a practice critics called the spoils system. A social scandal split his cabinet. He relied on informal advisers. Opponents said he acted like a king.',
  layout: 'layered',
  sideLabels: ['Rotation', 'Experience'],
  story: {
    objectives: {
      ah1: ['Explain the spoils system', 'Explain how the Eaton affair changed the cabinet', 'Weigh Jackson’s use of power'],
      apush: [
        'Explain how Jackson changed the presidency (Topic 4.8)',
        'Explain debates over federal power (Topic 4.8)',
        'Explain how parties developed (Topic 4.7)',
      ],
    },
    beats: [
      {
        id: 'clean',
        kicker: '1829',
        headline: 'Sweeping the offices',
        body: [
          'Jackson arrived convinced that the government had been captured by insiders. Investigations turned up fraud, including about 300,000 dollars missing from the Treasury. He removed almost half of the appointed civil officers and replaced them with people of his own choosing.[^ja2-1]',
          'He called this rotation in office and presented it as a democratic reform. He argued that the duties of public office were simple enough for any capable person to perform, so no one had a right to keep a post for life.[^JA03] Regular turnover, he claimed, would keep officials from treating government as their property.',
        ],
        visual: { kind: 'quote', citationId: 'JA03' },
        checkId: 'ja2-q1',
      },
      {
        id: 'spoils',
        kicker: 'Loyalty and jobs',
        headline: 'The spoils system',
        body: [
          'In practice, the new appointments went largely to people who had worked for Jackson’s election. Lucrative posts such as postmaster rewarded loyal supporters, especially in places where the party needed strength.[^ja2-1] Critics called it the spoils system, borrowing from the saying “To the victor belong the spoils.”[^JA04]',
          'The results were mixed. Some newcomers were capable, but others were dishonest. One Jackson appointee in New York took more than a million dollars.[^ja2-1] Jackson did not invent party patronage, yet he defended it openly. Jobs became the fuel of party organization, since workers who owed their posts to a victory had a strong reason to win the next one.',
        ],
        visual: { kind: 'quote', citationId: 'JA04' },
        checkId: 'ja2-q2',
      },
      {
        id: 'eaton',
        kicker: '1829–1831',
        headline: 'The Eaton affair',
        body: [
          'An unlikely quarrel soon divided the administration. Margaret Eaton, the wife of Secretary of War John Eaton, was the subject of gossip about her conduct before their marriage. The wives of other cabinet members, led by the wife of Vice President Calhoun, refused to visit her.[^ja2-1][^ja2-2]',
          'Jackson took her side fiercely. He saw in the snubs the same kind of attack that had been made on his late wife, and he treated the matter as a test of loyalty. The quarrel dragged on for months and finally broke up his cabinet.[^ja2-3] It also widened the distance between Jackson and Calhoun, who already disagreed about federal power.',
        ],
        checkId: 'ja2-q3',
      },
      {
        id: 'kitchen',
        imageId: 'van-buren',
        kicker: 'Advisers',
        headline: 'The Kitchen Cabinet',
        body: [
          'One man gained from the affair. Martin Van Buren, the Secretary of State, was a widower who could call on the Eatons without family objections, and he did. His support brought him close to Jackson.[^ja2-1]',
          'Jackson came to rely less on formal cabinet meetings and more on a small circle of trusted friends, newspaper editors and party workers. Opponents and journalists called it the Kitchen Cabinet.[^ja2-1] The arrangement showed how much Jackson valued personal loyalty and party skill. Van Buren soon replaced Calhoun as his chosen partner and, in time, as his successor.',
        ],
        checkId: 'ja2-q4',
      },
      {
        id: 'veto',
        kicker: 'A strong executive',
        headline: 'The veto pen',
        body: [
          'Jackson also enlarged the power of his office. Earlier presidents had used the veto sparingly, generally when they thought a bill broke the Constitution. Jackson used it to block measures he simply judged unwise, including some federal spending on internal improvements, and he did so more than past presidents had.[^ja2-3]',
          'He justified this by claiming that the president, chosen by voters across the whole country, spoke for the people as a whole, while members of Congress answered only to their own districts and states.[^ja2-3] This view made the presidency a more active force in making law. Congress could override a veto only with a two-thirds vote in both houses.',
        ],
        checkId: 'ja2-q5',
      },
      {
        id: 'king',
        kicker: 'The critics',
        headline: 'King Andrew',
        body: [
          'His opponents saw something dangerous in this. To them a president who overruled Congress, removed officials freely and defied other branches was acting like a monarch. A well-known cartoon showed him as King Andrew the First, holding a veto and trampling the Constitution.[^ja2-3]',
          'The charge echoed the language of the Revolution, when Americans had rebelled against a king. It gave people with very different complaints a common cause, whether they were angry about the bank, the tariff or removal. That shared alarm about executive power later helped form the Whig Party.[^ja2-3]',
        ],
        checkId: 'ja2-q6',
      },
    ],
    debate: {
      question: 'Was rotation in office good for democracy?',
      agreed: 'Jackson replaced many officials with supporters.[^ja2-1]',
      positions: [
        {
          label: 'Rotation',
          claim: 'It breaks up a closed class of officeholders.',
          evidence: ['Jackson said jobs belong to no one.[^ja2-2]', 'Long terms can breed indifference.[^ja2-2]'],
        },
        {
          label: 'Experience',
          claim: 'Jobs as rewards invite corruption.',
          evidence: ['One appointee stole over a million dollars.[^ja2-1]', 'Critics said merit was ignored.[^ja2-1]'],
        },
      ],
    },
    evidence: ['JA03', 'JA04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Jackson takes office', date: '1829' },
            { label: 'Jackson sends his first annual message', date: 'December 1829' },
            { label: 'The cabinet breaks apart', date: '1831' },
            { label: 'Opponents picture King Andrew', date: 'about 1832' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Jackson’s critics object to his appointments?',
          starters: ['Jackson removed', 'Many new', 'Critics'],
          checklist: ['Mentions removals', 'Mentions loyalty or corruption'],
          model: 'Jackson removed many officials. Many new ones were party friends, and some were dishonest. Critics said loyalty replaced merit.',
        },
        {
          kind: 'explain',
          prompt: 'How did Jackson change the presidency?',
          starters: ['He used', 'He claimed', 'This'],
          checklist: ['Mentions veto or removals', 'Mentions speaking for the people'],
          model: 'He used vetoes and removals freely. He claimed to speak for the people. This made the president a stronger force.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA03',
          intro: 'Read this part of Jackson’s message, then answer the questions.',
          questions: [
            {
              id: 'ja2-s1',
              question: 'The writer believes public offices',
              options: [
                'can be filled by many capable people',
                'should be passed from parent to child',
                'require a life of special training',
                'belong to whoever holds them now',
              ],
              correctIndex: 0,
              rationale: 'He calls the duties plain and simple.',
            },
            {
              id: 'ja2-s2',
              question: 'The argument fits which broader trend?',
              options: [
                'A return to rule by a small elite',
                'A wish to abolish all federal jobs',
                'Support for a hereditary class',
                'Growing faith in the common voter',
              ],
              correctIndex: 3,
              rationale: 'Jacksonians praised ordinary people.',
            },
            {
              id: 'ja2-s3',
              question: 'A skeptic would point out that the policy also',
              options: ['ended all party newspapers', 'rewarded the president’s own allies', 'gave women control of offices', 'moved most federal offices out of Washington'],
              correctIndex: 1,
              rationale: 'It served party needs as well as ideals.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA04',
          intro: 'Answer (a), (b), and (c) using the slogan and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the practice the slogan refers to.',
              model: 'The winning side takes government jobs for its supporters.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE argument Jackson gave for it.',
              model: 'He said officials’ duties were simple and long terms led to abuse.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE criticism of it.',
              model: 'Opponents said it rewarded loyalty over skill and led to corruption.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Jackson changed the presidency from 1829 to 1833.',
          reasoning: 'Change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the change was.' },
            { label: 'Context', hint: 'Elite rule before 1828.' },
            { label: 'Change', hint: 'Rotation, vetoes, informal advisers.' },
            { label: 'Continuity', hint: 'Constitutional limits remained.' },
            { label: 'Complexity', hint: 'Show what critics feared.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Jackson came to office promising to clean house, and many officials lost their jobs.[^ja2-1]',
      'His scandals and vetoes made a strong presidency and a strong opposition.[^ja2-3]',
    ],
    keyEvents: [
      { date: '1829', title: 'Rotation in office', detail: 'Many officials are removed.' },
      { date: '1829', title: 'First message', detail: 'Jackson defends rotation.' },
      { date: '1831', title: 'Cabinet breakup', detail: 'The Eaton quarrel ends a cabinet.' },
      { date: '1832', title: 'Vetoes', detail: 'Opponents picture a king.' },
    ],
  },
  washington: {
    keyActors: ['Andrew Jackson', 'Martin Van Buren'],
    strategicObjective: 'Make government answer to the president’s party and the people.',
    underlyingAssumptions: ['Fresh officials are better.[^ja2-2]'],
    internalDebates: ['Whom to trust.[^ja2-1]'],
    homeFrontConstraints: ['Old officials resisted.[^ja2-1]'],
  },
  hanoi: {
    keyActors: ['Henry Clay', 'Critics of the president'],
    strategicObjective: 'Limit executive power.',
    underlyingAssumptions: ['Jackson is overreaching.[^ja2-3]'],
    internalDebates: ['How to unite against him.[^ja2-3]'],
    homeFrontConstraints: ['His popularity was high.[^ja2-3]'],
  },
  causalChain: {
    decision: { actor: 'Jackson', action: 'He removed many officeholders.', date: '1829' },
    assumption: { premise: 'Loyal newcomers would serve the public well.', blindSpot: 'Some would rob it.' },
    result: { immediate: 'Hundreds of jobs changed hands.', counterAction: 'Critics named the spoils system.' },
    unintendedConsequence: 'Party loyalty became central to politics.',
    nextDecision: 'How far could a president go?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could one state refuse a federal law?', framing: 'South Carolina soon tested Jackson over the tariff.' },
  citations: ['JA03', 'JA04', 'ja2-1', 'ja2-2', 'ja2-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
