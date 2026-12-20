import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-embargo',
  number: 4,
  timeframe: '1805–1812',
  leadImageId: 'embargo-ograbme',
  title: 'Neutral rights and Native resistance',
  subtitle: 'Impressment, an embargo that hurt Americans, Tecumseh and the road to war',
  summary: 'Britain and France seized American ships, and Britain forced sailors into its navy. Jefferson’s embargo hurt Americans more than Europe. In the West, Tecumseh built an alliance against American expansion. In 1812 Congress declared war on Britain.',
  layout: 'layered',
  sideLabels: ['War', 'Peace'],
  story: {
    objectives: {
      ah1: ['Explain why Americans were angry at Britain', 'Explain why the embargo failed', 'Describe Tecumseh’s goals'],
      apush: [
        'Explain the causes of the War of 1812 (Topic 4.4)',
        'Explain how Native nations resisted expansion (Topic 4.3)',
        'Explain debates over foreign policy (Topic 4.4)',
      ],
    },
    beats: [
      {
        id: 'impress',
        kicker: '1803–1807',
        headline: 'Sailors seized',
        body: [
          'Britain and France were at war, and each tried to cut off the other’s trade. American merchants, as neutrals, hoped to sell to both. Instead both powers seized American ships, about 900 of them between 1807 and 1812.[^je4-1]',
          'Britain’s Royal Navy went further and took sailors from American vessels, a practice called impressment. British captains needed crews and did not accept that a British subject could become an American. About 6,000 people were impressed from 1803 to 1812.[^je4-1] In 1807 the British ship Leopard fired on the American frigate Chesapeake off Virginia and carried off four men, and the public was furious.[^je4-2]',
        ],
        checkId: 'je4-q1',
      },
      {
        id: 'embargo',
        kicker: '1807',
        headline: 'Stop all trade',
        body: [
          'Jefferson wanted to avoid war with a much stronger navy. His answer was the Embargo Act of 1807, which kept American ships in port and halted their foreign trade.[^je4-2]',
          'He reasoned that Britain and France needed American food and raw materials. If they lost those goods, they would agree to respect neutral rights. This was economic pressure used in place of armed force.[^je4-2] The policy also required the national government to watch harbors and borders closely, an odd role for a president who had promised to leave people alone. The gamble depended on Europe feeling the pain before Americans did.',
        ],
        checkId: 'je4-q2',
      },
      {
        id: 'pain',
        kicker: '1808',
        headline: 'The pain at home',
        body: [
          'The pain came first at home. Exports fell from 108 million dollars in 1807 to 22 million in 1808.[^je4-1] Farmers could not sell surplus crops, sailors and dockworkers lost their jobs, and merchants in New England watched ships rot at the wharves.',
          'Smuggling spread, especially across the border with British Canada, and enforcement grew harsher. Britain and France did not change course. Just before leaving office, Jefferson accepted the end of the embargo, and Congress replaced it with a narrower law that banned trade only with Britain and France.[^je4-2] The episode gave the Federalists new life in New England, though it also pushed some merchants toward investing in manufacturing.',
        ],
        checkId: 'je4-q3',
      },
      {
        id: 'tecumseh',
        imageId: 'tenskwatawa',
        kicker: '1809–1810',
        headline: 'One land for all',
        body: [
          'Trouble was also building in the West. Settlers and government purchases were taking more Native land. Tecumseh was a Shawnee leader. His brother, Tenskwatawa, was a religious prophet. The two urged the nations to unite again. They also called on them to reject American ways, including alcohol.[^je4-2]',
          'Tecumseh argued that no single tribe could sell what belonged to all. He told Governor William Henry Harrison, “The way, and the only way, to check and to stop this evil, is for all the red men to unite in claiming a common and equal right in the land.”[^JE08] His idea challenged how the government gained land. Officials liked to deal with one group at a time.[^je4-3]',
        ],
        visual: { kind: 'quote', citationId: 'JE08' },
        checkId: 'je4-q4',
      },
      {
        id: 'tippecanoe',
        kicker: '1811',
        headline: 'Battle at Prophetstown',
        body: [
          'Harrison saw the growing confederacy as a threat. In 1811, while Tecumseh was away seeking allies, Harrison marched on Prophetstown, the brothers’ town near the Tippecanoe River.[^je4-2]',
          'After the fighting the Americans destroyed the town. They also found British weapons that had reached Native fighters, despite earlier treaties.[^je4-2] Many westerners concluded that the source of their trouble lay in British Canada. The battle weakened Tenskwatawa’s influence, but it did not end resistance. Instead it drew Tecumseh closer to Britain and added western anger to the grievances about ships and sailors.',
        ],
        checkId: 'je4-q5',
      },
      {
        id: 'war',
        kicker: 'June 1812',
        headline: 'War Hawks',
        body: [
          'A group of young Republicans in Congress, called War Hawks, argued that national honor and safety required war. Henry Clay of Kentucky and John C. Calhoun of South Carolina were among them. Some also hoped to seize Canada.[^je4-1]',
          'In June 1812 Madison listed the grievances, including that citizens “have been torn from their country.”[^JE09] Congress declared war later that month, on June 18.[^je4-1] The vote was divided. Federalists, especially in New England, opposed it because war would wreck the maritime trade on which their region depended.[^je4-2] A country with a small army and navy had chosen to fight the world’s leading sea power.',
        ],
        visual: { kind: 'quote', citationId: 'JE09' },
        checkId: 'je4-q6',
      },
    ],
    debate: {
      question: 'Should the United States have gone to war in 1812?',
      agreed: 'Britain had seized sailors and ships.[^je4-1]',
      positions: [
        {
          label: 'War',
          claim: 'Only force would protect rights and the frontier.',
          evidence: ['Impressment took thousands.[^je4-1]', 'British weapons reached Native allies.[^je4-2]'],
        },
        {
          label: 'Peace',
          claim: 'War would cost more than it could gain.',
          evidence: ['The embargo showed how much trade mattered.[^je4-1]', 'New England opposed it.[^je4-2]'],
        },
      ],
    },
    evidence: ['JE08', 'JE09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Chesapeake is attacked', date: '1807' },
            { label: 'Tecumseh states his case to Harrison', date: '1810' },
            { label: 'Battle of Tippecanoe', date: '1811' },
            { label: 'Congress declares war', date: 'June 1812' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the embargo fail?',
          starters: ['The embargo', 'Americans', 'Meanwhile'],
          checklist: ['Mentions cost to Americans', 'Mentions smuggling or Europe'],
          model: 'The embargo stopped American trade. Americans lost sales and work and many smuggled. Meanwhile Britain and France did not change course.',
        },
        {
          kind: 'explain',
          prompt: 'How were events in the West linked to the war with Britain?',
          starters: ['Native nations', 'Americans believed', 'This'],
          checklist: ['Mentions Tecumseh', 'Mentions British weapons'],
          model: 'Native nations led by Tecumseh resisted settlement. Americans believed Britain supplied them. This made war with Britain seem like a way to secure the West.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE09',
          intro: 'Read this part of Madison’s war message, then answer the questions.',
          questions: [
            {
              id: 'je4-s1',
              question: 'The practice described here is',
              options: ['the embargo', 'a state’s nullification', 'neutrality', 'impressment'],
              correctIndex: 3,
              rationale: 'It is the forced taking of sailors.',
            },
            {
              id: 'je4-s2',
              question: 'Which was another cause of the war named by Americans?',
              options: [
                'British support for Native resistance',
                'Spanish control of the whole of the Florida coast',
                'A French demand for a large loan',
                'A tax on American whiskey',
              ],
              correctIndex: 0,
              rationale: 'Westerners blamed Britain for arming Native nations.',
            },
            {
              id: 'je4-s3',
              question: 'A historian would treat the message as',
              options: [
                'a neutral count of every British act',
                'a private letter with no public aim',
                'a case made to win support for war',
                'proof that Britain had no grievances',
              ],
              correctIndex: 2,
              rationale: 'Its purpose was persuasion.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE08',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Tecumseh’s proposal.', model: 'All Native peoples should unite and claim the land together.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE action by the United States he was responding to.',
              model: 'Officials bought land through treaties with only some Native leaders.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE outcome of the conflict that followed.',
              model: 'Harrison destroyed Prophetstown in 1811, and war spread.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the relative importance of causes of the War of 1812.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the leading cause.' },
            { label: 'Context', hint: 'War between Britain and France.' },
            { label: 'Cause one', hint: 'Impressment and ship seizures.' },
            { label: 'Cause two', hint: 'Conflict with Native nations and British aid.' },
            { label: 'Complexity', hint: 'Explain why New England disagreed.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Caught between two empires, Jefferson tried trade pressure and hurt his own people.[^je4-1] [^je4-2]',
      'War Hawks and western anger at Britain pushed the country to war in 1812.[^je4-1]',
    ],
    keyEvents: [
      { date: '1807', title: 'Chesapeake and embargo', detail: 'Trade is stopped.' },
      { date: '1809', title: 'Confederacy revived', detail: 'Tecumseh organizes.' },
      { date: '1811', title: 'Tippecanoe', detail: 'Prophetstown is destroyed.' },
      { date: '1812', title: 'Declaration of war', detail: 'Congress votes for war.' },
    ],
  },
  washington: {
    keyActors: ['Henry Clay', 'John C. Calhoun', 'James Madison'],
    strategicObjective: 'Defend trade, sailors and the frontier.',
    underlyingAssumptions: ['National honor was at stake.[^je4-1]'],
    internalDebates: ['Whether the army was ready.[^je4-1]'],
    homeFrontConstraints: ['The navy was small.[^je4-1]'],
  },
  hanoi: {
    keyActors: ['Tecumseh', 'Tenskwatawa'],
    strategicObjective: 'Stop the loss of Native land.',
    underlyingAssumptions: ['Land belongs to all Native people.[^je4-3]'],
    internalDebates: ['How to win other nations to the cause.[^je4-2]'],
    homeFrontConstraints: ['Not every nation joined.[^je4-2]'],
  },
  causalChain: {
    decision: { actor: 'Jefferson', action: 'He signed the Embargo Act.', date: '1807' },
    assumption: { premise: 'Europe needed American trade badly enough to yield.', blindSpot: 'Americans would suffer more than Europe.' },
    result: { immediate: 'Trade collapsed.', counterAction: 'Congress replaced the law.' },
    unintendedConsequence: 'Pressure for war built.',
    nextDecision: 'Would war do what trade could not?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could a nation with a small army fight Britain?', framing: 'The war began badly, and the capital itself was in danger.' },
  citations: ['JE08', 'JE09', 'je4-1', 'je4-2', 'je4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
