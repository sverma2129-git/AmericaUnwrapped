import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-foreign',
  number: 6,
  timeframe: '1791–1796',
  leadImageId: 'washington-western-army',
  title: 'Testing the new government',
  subtitle: 'The Whiskey Rebellion, the Ohio war and war in Europe',
  summary: 'In the 1790s the government had to prove that it could enforce its laws and keep the peace. Washington put down the Whiskey Rebellion. The army defeated a Native confederacy in Ohio. As Britain and France fought, Washington chose neutrality, and treaties with Britain and Spain eased disputes.',
  layout: 'layered',
  sideLabels: ['Federalists', 'Republicans'],
  story: {
    objectives: {
      ah1: ['Explain why western farmers rebelled', 'Describe the war for the Ohio country', 'Explain why the United States stayed neutral'],
      apush: [
        'Explain how the government asserted its authority (Topic 3.10)',
        'Explain competition over the western frontier (Topic 3.12)',
        'Explain the effects of the French Revolution on American politics (Topic 3.10)',
      ],
    },
    beats: [
      {
        id: 'whiskey',
        kicker: '1794',
        headline: 'The Whiskey Rebellion',
        body: [
          'Hamilton’s whiskey tax fell heavily on western farmers. Grain was bulky and costly to haul over the mountains, so many distilled it into whiskey, which was easier to ship and was sometimes used as money. To them the tax looked much like the British taxes of the 1760s.[^nr6-1]',
          'In western Pennsylvania rebels attacked tax officials. In 1794 Washington called up about 13,000 militia, and the resistance melted away before there was a real battle.[^nr6-1][^nr6-2] The contrast with Shays’ Rebellion was plain. A government that had been helpless in 1786 could now enforce its laws. Republicans, however, saw the show of force as a warning about federal power.[^nr6-2]',
        ],
        checkId: 'nr6-q1',
      },
      {
        id: 'ohio-war',
        kicker: '1790–1794',
        headline: 'War for Ohio',
        body: [
          'The government also faced armed resistance in the Northwest Territory. The Shawnee, Miami and other nations had joined in a confederacy to keep American settlers north of the Ohio River out. They did not accept that Britain’s peace treaty had given away their lands.[^nr6-3]',
          'At first they had the upper hand and defeated American forces sent against them. The government then built a better trained army under General Anthony Wayne. In 1794 Wayne won at the Battle of Fallen Timbers. British officials, who had encouraged the confederacy from their western posts, did not come to its aid, and Native resistance in the region was badly weakened.[^nr6-3]',
        ],
        checkId: 'nr6-q2',
      },
      {
        id: 'greenville',
        kicker: '1795',
        headline: 'The Treaty of Greenville',
        body: [
          'The next year leaders of the defeated nations met Wayne at Greenville. The treaty declared, “Henceforth all hostilities shall cease; peace is hereby established, and shall be perpetual.”[^NR18]',
          'The price of that peace was high. The nations gave up claim to much of what is now Ohio to the United States, in return for goods and yearly payments. The agreement opened a large region to settlement and showed how the new government meant to expand: by war when necessary and then by treaty. The promise of lasting peace did not hold, as settlers pushed past the new line and fighting returned within a generation.[^nr6-3]',
        ],
        visual: { kind: 'quote', citationId: 'NR18' },
        checkId: 'nr6-q3',
      },
      {
        id: 'neutral',
        kicker: 'April 1793',
        headline: 'Staying out of war',
        body: [
          'Events in France divided Americans still further. Many cheered when the French Revolution began in 1789. After the king was executed in 1793 and the Terror followed, Federalists recoiled from what they saw as mob rule. Republicans still viewed France as a fellow republic fighting monarchy.[^nr6-1]',
          'When France and Britain went to war, the choice became dangerous. The United States had a 1778 alliance with France, but its trade depended heavily on Britain. In 1793 Washington declared a course “friendly and impartial toward the belligerant Powers.”[^NR17] A weak country with almost no navy could not risk war. A French envoy, Edmond Genêt, tested the policy by recruiting American privateers, which angered the administration.[^nr6-2]',
        ],
        visual: { kind: 'quote', citationId: 'NR17' },
        checkId: 'nr6-q4',
      },
      {
        id: 'treaties',
        kicker: '1794–1795',
        headline: 'Two treaties',
        body: [
          'Neutrality did not protect American ships. Britain seized hundreds of them in the West Indies and pressed American sailors into its navy. To avoid war, Washington sent John Jay to London. The 1794 treaty secured British withdrawal from forts in the Northwest and some trading rights, but it said nothing to end impressment.[^nr6-1]',
          'Republicans denounced Jay’s Treaty as a surrender and a betrayal of France, and it deepened the party split.[^nr6-2] It had one welcome side effect. Spain feared that Britain and the United States were drawing together, so it agreed to Pinckney’s Treaty, which let western farmers ship goods down the Mississippi and through New Orleans.[^nr6-1]',
        ],
        checkId: 'nr6-q5',
      },
      {
        id: 'farewell',
        kicker: '1796',
        headline: 'Washington says goodbye',
        body: [
          'Washington had been reelected in 1792, but he declined to run for a third term. His decision set an example that later presidents followed for well over a century, and it showed that the office would not become a lifelong one.[^nr6-3]',
          'In a farewell message published in 1796, he reflected on the dangers he had seen at home and abroad. He advised the nation “to steer clear of permanent alliances with any portion of the foreign world.”[^NR19] He did not mean that Americans should cut off trade or break existing promises. His concern was that lasting ties could drag a young republic into European wars and give foreign powers a hold on American politics.[^NR19]',
        ],
        visual: { kind: 'quote', citationId: 'NR19' },
        checkId: 'nr6-q6',
      },
    ],
    debate: {
      question: 'Did Washington’s policies keep the nation safe or favor one side?',
      agreed: 'The United States avoided a great war in the 1790s.[^nr6-1]',
      positions: [
        {
          label: 'Federalists',
          claim: 'Peace and order let a weak nation grow.',
          evidence: ['Neutrality kept the nation out of war.[^NR17]', 'Jay won the western forts.[^nr6-1]'],
        },
        {
          label: 'Republicans',
          claim: 'The government leaned toward Britain and used force at home.',
          evidence: ['Jay’s Treaty did not stop impressment.[^nr6-1]', 'A large army marched against farmers.[^nr6-2]'],
        },
      ],
    },
    evidence: ['NR17', 'NR19'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Washington declares neutrality', date: '1793' },
            { label: 'Wayne wins at Fallen Timbers', date: '1794' },
            { label: 'The Treaty of Greenville is signed', date: '1795' },
            { label: 'Washington gives his farewell', date: '1796' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the whiskey tax cause revolt in western Pennsylvania?',
          starters: ['Farmers there', 'The tax', 'They saw'],
          checklist: ['Mentions transport or income', 'Mentions unfairness to the West'],
          model: 'Farmers there depended on whiskey because grain was hard to haul. The tax cut into their income. They saw it as a burden laid on the West by eastern leaders.',
        },
        {
          kind: 'explain',
          prompt: 'How did war in Europe affect American politics?',
          starters: ['Americans disagreed', 'Federalists', 'Republicans'],
          checklist: ['Mentions France and Britain', 'Mentions the two parties'],
          model: 'Americans disagreed about which side to favor. Federalists leaned to Britain and order. Republicans sympathized with France and attacked Jay’s Treaty.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR19',
          intro: 'Read this sentence from the Farewell Address, then answer the questions.',
          questions: [
            {
              id: 'nr6-s1',
              question: 'Washington’s advice reflects his belief that the nation',
              options: [
                'was strong enough to rule the seas',
                'ought to give up all foreign trade',
                'should keep its freedom of action',
                'had no interests outside its borders',
              ],
              correctIndex: 2,
              rationale: 'Lasting alliances could drag it into quarrels not its own.',
            },
            {
              id: 'nr6-s2',
              question: 'Which earlier decision applied a similar idea?',
              options: [
                'the alliance with France that was signed in 1778',
                'the neutrality proclamation of 1793',
                'the Sugar Act passed by Parliament',
                'the Quebec Act of the British king',
              ],
              correctIndex: 1,
              rationale: 'He had kept the country out of the European war.',
            },
            {
              id: 'nr6-s3',
              question: 'A Republican critic in 1796 might have argued that',
              options: [
                'the government had already leaned to Britain',
                'the nation should never deal with any monarchy',
                'Washington had joined France in its wars',
                'the Constitution forbade speeches by presidents',
              ],
              correctIndex: 0,
              rationale: 'Jay’s Treaty seemed to them a tie to Britain.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR17',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the policy Washington announced.',
              model: 'The United States would be friendly to both sides and join neither.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason for the policy.',
              model: 'The nation was weak and depended on trade, so war would be costly.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way the policy was tested.',
              model: 'Britain seized American ships, which led to Jay’s mission.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the government established its authority between 1789 and 1796.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far authority grew.' },
            { label: 'Context', hint: 'The weak Confederation.' },
            { label: 'Evidence one', hint: 'The Whiskey Rebellion.' },
            { label: 'Evidence two', hint: 'Greenville and the treaties.' },
            { label: 'Complexity', hint: 'Note limits, such as impressment and party anger.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The government used force against western rebels and won a war for the Ohio country.[^nr6-1][^nr6-3]',
      'Neutrality and two treaties kept the nation at peace and widened the split between parties.[^nr6-1][^nr6-2]',
    ],
    keyEvents: [
      { date: '1793', title: 'Neutrality', detail: 'Washington keeps the nation out of war.' },
      { date: '1794', title: 'Whiskey Rebellion', detail: 'Militia march into western Pennsylvania.' },
      { date: '1795', title: 'Treaty of Greenville', detail: 'The Ohio war ends.' },
      { date: '1796', title: 'Farewell Address', detail: 'Washington declines a third term.' },
    ],
  },
  washington: {
    keyActors: ['George Washington', 'Alexander Hamilton', 'John Jay'],
    strategicObjective: 'Show that federal law would be obeyed and keep peace with Britain.',
    underlyingAssumptions: ['Disorder and radicalism from France threatened the republic.[^nr6-2]'],
    internalDebates: ['How hard to press Britain.[^nr6-1]'],
    homeFrontConstraints: ['Federal revenue depended on trade with Britain.[^nr6-1]'],
  },
  hanoi: {
    keyActors: ['Thomas Jefferson', 'James Madison', 'Western farmers'],
    strategicObjective: 'Stand by republican France and protect the West.',
    underlyingAssumptions: ['Liberty was advancing in France.[^nr6-1]'],
    internalDebates: ['How to view the violence in France.[^nr6-1]'],
    homeFrontConstraints: ['The violence in France made support harder to defend.[^nr6-1]'],
  },
  causalChain: {
    decision: { actor: 'George Washington', action: 'He declared neutrality and then sent Jay to Britain.', date: '1793–1794' },
    assumption: { premise: 'Peace with Britain was worth a poor bargain.', blindSpot: 'Many Americans saw the bargain as betrayal.' },
    result: { immediate: 'War with Britain was avoided.', counterAction: 'Republicans campaigned against the treaty.' },
    unintendedConsequence: 'France began to treat the United States as an enemy.',
    nextDecision: 'Could the next president keep the peace?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened when Washington left?', framing: 'The parties fought for the presidency while France attacked American ships.' },
  citations: ['NR17', 'NR18', 'NR19', 'nr6-1', 'nr6-2', 'nr6-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
