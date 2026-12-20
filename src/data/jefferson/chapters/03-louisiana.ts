import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-louisiana',
  number: 3,
  timeframe: '1801–1807',
  leadImageId: 'lewis-clark-map',
  title: 'Louisiana and the West',
  subtitle: 'A doubled nation, a doubtful president and the expedition of Lewis and Clark',
  summary: 'In 1803 the United States bought Louisiana from France for 15 million dollars. Jefferson doubted he had the power but acted anyway. Lewis and Clark then crossed to the Pacific. The land was home to many Native nations.',
  layout: 'layered',
  sideLabels: ['Buy now', 'Follow the text'],
  story: {
    objectives: {
      ah1: ['Explain why New Orleans mattered', 'Describe the debate over the purchase', 'Evaluate the results of the expedition'],
      apush: [
        'Explain how the nation’s borders grew (Topic 4.3)',
        'Explain how Americans debated federal power (Topic 4.2)',
        'Explain how expansion affected Native nations (Topic 4.3)',
      ],
    },
    beats: [
      {
        id: 'orleans',
        kicker: '1802',
        headline: 'The port at the river’s mouth',
        body: [
          'Farmers beyond the Appalachians could not easily haul crops over the mountains. They floated them down the rivers to the Mississippi and on to New Orleans, where ships carried them to other markets. Whoever held that port could choke the western economy. Spain had held it and allowed Americans to ship goods through.[^je3-1]',
          'In 1802 Americans lost that right, after Spain had agreed to give Louisiana to France.[^je3-1] A weak Spain had been a tolerable neighbor. France under Napoleon was a far stronger power. Westerners were outraged, and some called for war, which put pressure on a president who wanted both peace and western support.',
        ],
        checkId: 'je3-q1',
      },
      {
        id: 'sale',
        imageId: 'louisiana-map',
        kicker: '1803',
        headline: 'A surprise offer',
        body: [
          'Jefferson sent Robert Livingston and later James Monroe to France to secure access to the port. Instead, Napoleon offered to sell the whole territory of Louisiana.[^je3-1] The Americans had not expected such an offer, and they accepted it in 1803.',
          'Events in the Caribbean explain Napoleon’s change of mind. Enslaved people in Haiti had risen against French rule, and rebellion and yellow fever wrecked the army sent to subdue them. Without Haiti, his plan for an American empire that would feed the sugar colony made little sense.[^je3-1] [^je3-2] The price was 15 million dollars, and the purchase doubled the size of the nation.[^je3-1]',
        ],
        checkId: 'je3-q2',
      },
      {
        id: 'doubt',
        kicker: 'Power and the Constitution',
        headline: 'Could he do it?',
        body: [
          'The purchase raised an awkward question. The Constitution said nothing about buying new territory, and Jefferson had argued against Hamilton’s bank by insisting that the government had only the powers it was given. By his own strict reading, his authority was doubtful.[^je3-2]',
          'He went ahead. He believed a leader could act beyond the strict letter of the law when the good of the nation was at stake, and then “throw himself on the justice of his country” for approval.[^JE07] A delay might have let Napoleon reconsider. The decision showed that in office even Jefferson would stretch federal power for a goal he valued, in this case land for future farmers.[^je3-2]',
        ],
        visual: { kind: 'quote', citationId: 'JE07' },
        checkId: 'je3-q3',
      },
      {
        id: 'treaty',
        kicker: 'April 1803',
        headline: 'Promises to the people',
        body: [
          'The treaty of purchase dealt with the people already living in Louisiana, many of them French and Spanish speakers in and around New Orleans. It said, “The inhabitants of the ceded territory shall be incorporated in the Union of the United States.”[^JE06]',
          'It promised them the rights of citizens in due course. Those promises did not extend to everyone. Enslaved people remained property under the law, and the many Native nations who lived across most of the territory had agreed to no sale.[^je3-3] France had transferred a claim on paper. Making that claim real would take exploration, settlement and, in time, force against the peoples who already held the land.',
        ],
        visual: { kind: 'quote', citationId: 'JE06' },
        checkId: 'je3-q4',
      },
      {
        id: 'expedition',
        imageId: 'lewis-portrait',
        kicker: '1804–1806',
        headline: 'The Corps of Discovery',
        body: [
          'Jefferson wanted to learn what the country had bought. He chose Captain Meriwether Lewis, his private secretary, to lead the Corps of Discovery, and Lewis picked William Clark to share command. Their instructions were to find a river route to the Pacific, map the land, open trade with Native peoples and strengthen the American claim.[^je3-4]',
          'They set off in May 1804 and spent their first winter at a Mandan village in what is now North Dakota. Sacagawea, a Shoshone woman, joined them with her infant and served as an interpreter.[^je3-4]',
        ],
        checkId: 'je3-q5',
      },
      {
        id: 'results',
        kicker: '1806',
        headline: 'What they found',
        body: [
          'The explorers found that no all-water route to the Pacific existed. Mountains separated the rivers, and the party nearly starved crossing the Bitterroots. Not every meeting with Native peoples was peaceful. A clash with Blackfeet men, who had cause to fear American trade with their enemies, left two of the Blackfeet dead.[^je3-4]',
          'The corps reached the Pacific in 1805 and returned to St. Louis in 1806, having lost only one man to illness. They brought back maps, journals and specimens of plants and animals. The journey supported American claims as far as the Pacific Northwest and prepared the way for traders, though much of the region remained unknown to Americans.[^je3-4]',
        ],
        checkId: 'je3-q6',
      },
    ],
    debate: {
      question: 'Did Jefferson act against his own principles?',
      agreed: 'He bought land though no clause named that power.[^je3-2]',
      positions: [
        {
          label: 'Buy now',
          claim: 'The chance to secure the West was too great to lose.',
          evidence: ['Farmers needed the river.[^je3-1]', 'The nation doubled in size.[^je3-1]'],
        },
        {
          label: 'Follow the text',
          claim: 'A narrow reading of the Constitution should have stopped him.',
          evidence: ['He doubted his own power.[^je3-2]', 'The same logic could stretch federal power.[^je3-2]'],
        },
      ],
    },
    evidence: ['JE06', 'JE07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Americans lose free use of New Orleans', date: '1802' },
            { label: 'The United States buys Louisiana', date: '1803' },
            { label: 'Lewis and Clark set out', date: '1804' },
            { label: 'The expedition returns to St. Louis', date: '1806' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Haitian Revolution matter to the United States?',
          starters: ['Napoleon had planned', 'When Haiti', 'So'],
          checklist: ['Mentions Napoleon’s plans', 'Mentions the sale'],
          model: 'Napoleon had planned a new empire in America. When Haiti threw off French rule, the plan failed. So he sold Louisiana to the United States.',
        },
        {
          kind: 'explain',
          prompt: 'How did Jefferson justify a purchase that the Constitution did not name?',
          starters: ['The Constitution', 'Jefferson', 'He believed'],
          checklist: ['Mentions doubt', 'Mentions the public good'],
          model: 'The Constitution did not mention buying land. Jefferson had doubts. He believed he had to act for the good of the nation and answer to it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE06',
          intro: 'Read this article of the treaty, then answer the questions.',
          questions: [
            {
              id: 'je3-s1',
              question: 'The article deals with',
              options: [
                'the people living in the land sold',
                'the boundaries with British Canada',
                'the debts of the French government',
                'the rights of traders at sea',
              ],
              correctIndex: 0,
              rationale: 'It speaks of the inhabitants of the ceded territory.',
            },
            {
              id: 'je3-s2',
              question: 'Which question did it leave open for later conflict?',
              options: [
                'Whether slavery would spread in the new lands',
                'Whether France could ever own any colonies',
                'Whether the states could print their own money',
                'Whether the president could veto a law',
              ],
              correctIndex: 0,
              rationale: 'The Missouri crisis grew from land bought here.',
            },
            {
              id: 'je3-s3',
              question: 'The strongest evidence that the article did not protect all people is that',
              options: [
                'it was written in two different languages',
                'Native nations had not agreed to the sale',
                'it was signed in Paris rather than Washington',
                'it used the word inhabitants',
              ],
              correctIndex: 1,
              rationale: 'Native peoples were not parties to the deal.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE06',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the promise in the passage.',
              model: 'People living in Louisiana would become part of the United States.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason the United States wanted the land.',
              model: 'Western farmers needed New Orleans and the Mississippi to ship crops.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE group for whom the promise did not mean equality.',
              model: 'Native nations had not agreed, and enslaved people stayed enslaved.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Louisiana Purchase changed the United States by 1807.',
          reasoning: 'Causation and change',
          scaffold: [
            { label: 'Thesis', hint: 'Name the biggest change.' },
            { label: 'Context', hint: 'Farmers, the river and European war.' },
            { label: 'Change', hint: 'Double the land, a new claim to the West.' },
            { label: 'Continuity', hint: 'Native homeland and slavery.' },
            { label: 'Complexity', hint: 'Show the question it raised about federal power.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'A French emperor’s setback handed Jefferson a doubled nation.[^je3-1]',
      'Lewis and Clark turned a purchase on paper into maps and claims over Native homelands.[^je3-4]',
    ],
    keyEvents: [
      { date: '1802', title: 'Port closed', detail: 'Americans lose free use of New Orleans.' },
      { date: '1803', title: 'Louisiana Purchase', detail: 'The nation doubles.' },
      { date: '1804', title: 'Expedition sets out', detail: 'Lewis and Clark head west.' },
      { date: '1806', title: 'Return', detail: 'The Corps reaches St. Louis.' },
    ],
  },
  washington: {
    keyActors: ['Thomas Jefferson', 'Robert Livingston', 'James Monroe'],
    strategicObjective: 'Secure the river trade and room for farmers.',
    underlyingAssumptions: ['A republic of farmers needs land.[^je3-1]'],
    internalDebates: ['Whether an amendment was needed.[^je3-2]'],
    homeFrontConstraints: ['Speed mattered before France changed its mind.[^je3-2]'],
  },
  hanoi: {
    keyActors: ['Napoleon Bonaparte'],
    strategicObjective: 'Raise money and give up a lost cause.',
    underlyingAssumptions: ['An American empire could not be held without Haiti.[^je3-1]'],
    internalDebates: ['How much to sell.[^je3-1]'],
    homeFrontConstraints: ['War in Europe cost money.[^je3-2]'],
  },
  causalChain: {
    decision: { actor: 'Jefferson', action: 'He accepted the offer for all of Louisiana.', date: '1803' },
    assumption: { premise: 'The Constitution could be read to allow it.', blindSpot: 'The new land would reopen the fight over slavery.' },
    result: { immediate: 'The nation doubled.', counterAction: 'Explorers were sent west.' },
    unintendedConsequence: 'Federal power grew under a president who doubted it.',
    nextDecision: 'Who would live in and rule the new land?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could the young nation stay out of Europe’s wars?',
    framing: 'Britain and France were fighting again, and American ships were caught between them.',
  },
  citations: ['JE06', 'JE07', 'je3-1', 'je3-2', 'je3-3', 'je3-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
