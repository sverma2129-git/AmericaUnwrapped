import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-war-of-1812',
  number: 5,
  timeframe: '1812–1815',
  leadImageId: 'burning-washington',
  title: 'The War of 1812',
  subtitle: 'Lost battles, a burned capital, a Federalist protest and a peace that changed little',
  summary: 'The war began badly for the United States. American ships and later armies won some victories. The British burned Washington, and New England Federalists protested. The peace treaty restored the old borders, but Jackson’s win at New Orleans lifted spirits.',
  layout: 'layered',
  sideLabels: ['Victory', 'Stalemate'],
  story: {
    objectives: {
      ah1: ['Describe how the war went', 'Explain who paid the heaviest price', 'Evaluate what the peace changed'],
      apush: [
        'Explain causes and effects of the War of 1812 (Topic 4.4)',
        'Explain how the war affected Native nations (Topic 4.3)',
        'Explain how sectional differences appeared (Topic 4.3)',
      ],
    },
    beats: [
      {
        id: 'canada',
        kicker: '1812',
        headline: 'A poor start',
        body: [
          'The United States expected to take Canada with ease. Instead the invasion of 1812 failed. The British and their Native allies, led in part by Tecumseh, threw the American army back and captured Detroit.[^je5-1] The militia was poorly trained, and the War Department was badly prepared.',
          'At sea the small navy did better. The frigate Constitution defeated the British warship Guerriere and earned the name Old Ironsides.[^je5-1] Victories like this lifted American spirits, but they could not stop the much larger Royal Navy from blockading the coast. The early months showed how far the country’s war aims had outrun its means.',
        ],
        checkId: 'je5-q1',
      },
      {
        id: 'tecumseh',
        kicker: '1813',
        headline: 'Lake Erie and the Thames',
        body: [
          'Control of the Great Lakes was the key to the northwestern front. In 1813 Oliver Hazard Perry’s squadron defeated the British on Lake Erie, which allowed the Americans to retake Detroit and move into Canada.[^je5-2]',
          'The British began to retreat, and Tecumseh urged their commander to stand and fight. He told him, “We are determined to defend our lands, and if it is his will, we wish to leave our bones upon them.”[^JE10] He died at the Battle of the Thames later that year. His alliance broke apart, and organized Native resistance in the region declined, opening Indiana and Michigan to settlement.[^je5-2]',
        ],
        visual: { kind: 'quote', citationId: 'JE10' },
        checkId: 'je5-q2',
      },
      {
        id: 'creeks',
        kicker: '1814',
        headline: 'War in the South',
        body: [
          'War also came to the South, where the Creek people were divided. A faction called the Red Sticks rejected American influence and fought settlers and other Creeks. Andrew Jackson led a force of Tennessee militia, aided by Native allies, and crushed them at Horseshoe Bend in 1814.[^je5-1]',
          'The treaty that followed forced the Creeks to give up fourteen million acres, including land held by some who had fought on the American side.[^je5-1] The cession opened much of present-day Alabama to white settlement and cotton. Jackson emerged with a military reputation and with a policy toward Native nations that he would later carry into the White House.',
        ],
        checkId: 'je5-q3',
      },
      {
        id: 'washington',
        imageId: 'fort-mchenry',
        kicker: 'August 1814',
        headline: 'The capital burns',
        body: [
          'In 1814 Napoleon’s defeat in Europe freed British troops and ships for America. The British blockaded ports, landed on the Chesapeake and, in August, burned the Capitol and the president’s house in Washington.[^je5-2] President Madison fled the city.',
          'The British then moved against Baltimore. This time the defenses held, and Fort McHenry withstood a heavy bombardment. Francis Scott Key watched the attack and wrote the poem that became the Star Spangled Banner.[^je5-1] The successful defense did not reverse the war’s course, but after the humiliation at Washington it gave Americans something to celebrate.',
        ],
        checkId: 'je5-q4',
      },
      {
        id: 'hartford',
        kicker: 'December 1814',
        headline: 'New England protests',
        body: [
          'By late 1814 New England was deeply unhappy. The war had damaged its trade, and many Federalists resented the long hold of Virginia slaveholders on the presidency. In December twenty-six Federalists met at Hartford, Connecticut, and some talked of leaving the union.[^je5-2]',
          'The group did not vote to leave. It asked for changes to the Constitution. One said that “Congress shall not make or declare war, or authorize acts of hostility against any foreign nation, without the concurrence of two-thirds of both Houses.”[^JE11] The delegates carried their demands toward Washington just as news of peace and victory arrived, and the timing made them look foolish and disloyal.[^je5-2]',
        ],
        visual: { kind: 'quote', citationId: 'JE11' },
        checkId: 'je5-q5',
      },
      {
        id: 'peace',
        imageId: 'new-orleans-battle',
        kicker: '1814–1815',
        headline: 'Ghent and New Orleans',
        body: [
          'American and British diplomats signed the Treaty of Ghent in December 1814. It declared, “There shall be a firm and universal Peace between His Britannic Majesty and the United States.”[^JE12] Borders stayed as before, and impressment was not mentioned.[^je5-2]',
          'News traveled slowly. In January 1815 Jackson’s troops crushed a British assault at New Orleans, killing more than two thousand enemy soldiers. The battle made Jackson a national hero and let many Americans remember the war as a triumph. The Federalists now looked disloyal and soon faded as a national party.[^je5-2] National pride grew, even though the war had gained no territory from Britain.[^je5-1]',
        ],
        checkId: 'je5-q6',
      },
    ],
    debate: {
      question: 'Did the United States win the War of 1812?',
      agreed: 'The treaty kept borders as before.[^je5-2]',
      positions: [
        {
          label: 'Victory',
          claim: 'The nation stood up to Britain and grew prouder.',
          evidence: ['New Orleans was a great win.[^je5-2]', 'National feeling rose.[^je5-1]'],
        },
        {
          label: 'Stalemate',
          claim: 'Nothing named as a war aim was gained.',
          evidence: ['The borders did not change.[^je5-2]', 'The capital was burned.[^je5-1]'],
        },
      ],
    },
    evidence: ['JE10', 'JE12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The invasion of Canada fails', date: '1812' },
            { label: 'Tecumseh is killed at the Thames', date: '1813' },
            { label: 'The British burn Washington', date: '1814' },
            { label: 'Jackson wins at New Orleans', date: '1815' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the war end so badly for Native nations?',
          starters: ['Tecumseh', 'The Red Sticks', 'As a result'],
          checklist: ['Mentions Tecumseh’s death', 'Mentions lost land'],
          model: 'Tecumseh died and his alliance broke. The Red Sticks were beaten and the Creeks lost land. As a result, Native resistance weakened.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the Federalists decline after the war?',
          starters: ['They had', 'The victory', 'So'],
          checklist: ['Mentions Hartford', 'Mentions timing or patriotism'],
          model: 'They had protested in the middle of war. The victory at New Orleans made the protest look disloyal. So the party lost support.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE11',
          intro: 'Read this proposed amendment, then answer the questions.',
          questions: [
            {
              id: 'je5-s1',
              question: 'The authors wanted to limit the power to',
              options: ['collect taxes', 'admit new judges', 'print money', 'start a war'],
              correctIndex: 3,
              rationale: 'It concerns declaring war.',
            },
            {
              id: 'je5-s2',
              question: 'Which region did the authors mainly come from?',
              options: ['the Deep South', 'the Ohio Valley', 'New England', 'the Pacific coast'],
              correctIndex: 2,
              rationale: 'The Hartford Convention was a New England meeting.',
            },
            {
              id: 'je5-s3',
              question: 'Their proposal reflects',
              options: ['a region protecting its own trade', 'a wish to expand the army', 'full support for the party of Jefferson', 'a plan to take Canada'],
              correctIndex: 0,
              rationale: 'War had disrupted New England commerce.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE10',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Tecumseh asks of his ally.', model: 'He asks them to stay and fight for the land.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason he allied with Britain.',
              model: 'He needed help against American settlement and attacks.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE way the war changed Native resistance.',
              model: 'After his death the alliance broke and resistance weakened.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the War of 1812 changed the United States.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say what changed most.' },
            { label: 'Context', hint: 'Sea seizures and frontier war.' },
            { label: 'Change', hint: 'Pride rose and Federalists fell.' },
            { label: 'Continuity', hint: 'Borders and British power.' },
            { label: 'Complexity', hint: 'Judge the outcome for Native nations.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The war began with failure and ended with a famous battle.[^je5-1] [^je5-2]',
      'The borders stayed put, but Native resistance was broken in much of the West and the South.[^je5-1]',
    ],
    keyEvents: [
      { date: '1812', title: 'War declared', detail: 'Canada invasion fails.' },
      { date: '1813', title: 'Thames', detail: 'Tecumseh dies.' },
      { date: '1814', title: 'Washington burned', detail: 'Ghent is signed.' },
      { date: '1815', title: 'New Orleans', detail: 'Jackson wins.' },
    ],
  },
  washington: {
    keyActors: ['James Madison', 'Andrew Jackson'],
    strategicObjective: 'Defend the nation and push back the British.',
    underlyingAssumptions: ['A victory would protect rights and borders.[^je5-1]'],
    internalDebates: ['How to pay and supply the war.[^je5-2]'],
    homeFrontConstraints: ['New England resisted.[^je5-2]'],
  },
  hanoi: {
    keyActors: ['Tecumseh', 'British commanders'],
    strategicObjective: 'Stop American expansion.',
    underlyingAssumptions: ['British help could protect Native land.[^je5-1]'],
    internalDebates: ['Whether to keep fighting in the West.[^je5-1]'],
    homeFrontConstraints: ['Britain was also fighting in Europe.[^je5-2]'],
  },
  causalChain: {
    decision: { actor: 'New England Federalists', action: 'They met at Hartford to protest.', date: '1814' },
    assumption: { premise: 'The war was going badly and would end in failure.', blindSpot: 'A victory and a treaty would arrive just after.' },
    result: { immediate: 'Their ideas reached Washington too late.', counterAction: 'Newspapers called them disloyal.' },
    unintendedConsequence: 'The Federalist party faded.',
    nextDecision: 'Who would compete with the Republicans now?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What would a proud, growing nation build next?', framing: 'Peace turned attention to banks, roads and courts.' },
  citations: ['JE10', 'JE11', 'JE12', 'je5-1', 'je5-2', 'je5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
