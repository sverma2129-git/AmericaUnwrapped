import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-contact',
  number: 2,
  timeframe: '1492–1600',
  leadImageId: 'waldseemuller-1507',
  title: 'Columbus and the Columbian Exchange',
  subtitle: 'A voyage west joins two halves of the world',
  summary: 'In 1492 Christopher Columbus sailed west for Spain, hoping to reach Asia. He landed in the Caribbean instead. His voyages began the Columbian Exchange, the movement of plants, animals and germs across the Atlantic. New crops fed millions across the Old World, while European diseases killed most of the Native people of the Americas.',
  layout: 'layered',
  sideLabels: ['Europeans', 'Native peoples'],
  story: {
    objectives: {
      ah1: [
        'Explain why Spain paid for Columbus’s voyage',
        'Describe the Columbian Exchange',
        'Explain why so many Native people died after 1492',
      ],
      apush: [
        'Explain the causes of European exploration in the Americas (Topic 1.3)',
        'Explain the effects of the Columbian Exchange on both sides of the Atlantic (Topic 1.4)',
        'Explain how a source’s purpose shapes what it says (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'why-sail',
        kicker: '1400s–1492',
        headline: 'Europe looks west',
        body: [
          'Europeans wanted the goods of Asia. A sea route there would let them skip the Italian and Portuguese middlemen who controlled the trade.[^co2-2] Portuguese sailors pushed down the coast of Africa. Along the way Portugal took over islands in the Atlantic and used enslaved Africans to grow sugar there.[^co2-1]',
          'Spain had just become one kingdom. Ferdinand and Isabella married in 1469, and in 1492 they captured Granada, the last Muslim state in Spain. They wanted to spread the Catholic faith and to beat Portugal to the riches of Asia.[^co2-1]',
          'An Italian sailor named Christopher Columbus said he could reach Asia by sailing west. Experts told him the ocean was far wider than he thought. They were right, but the king and queen paid for his trip anyway.[^co2-1][^co2-2]',
        ],
      },
      {
        id: 'landfall',
        imageId: 'columbus-landing',
        kicker: 'October 12, 1492',
        headline: 'Landfall',
        body: [
          'After two months at sea, Columbus landed on an island in the Bahamas. Two large continents had been in his way. He thought he was near Asia and called the people he met Indians.[^co2-1][^co2-2] They were the Taíno, who fished and grew corn, yams and cassava.[^co2-2]',
          'In his journal that day, Columbus judged the Taíno by what they could do for Spain. He wrote: “They should be good servants and intelligent, for I observed that they quickly took in what was said to them, and I believe that they would easily be made Christians, as it appeared to me that they had no religion.”[^CO02]',
          'He sailed home with a dozen captured Taíno and promised the crown gold and enslaved workers.[^co2-2]',
        ],
        visual: { kind: 'quote', citationId: 'CO02' },
        checkId: 'co2-q1',
      },
      {
        id: 'tordesillas',
        imageId: 'waldseemuller-1507',
        kicker: '1493–1507',
        headline: 'Dividing a world',
        body: [
          'Columbus wrote a letter about his voyage to win the king and queen’s favor. It was full of exaggeration, but copies spread across Europe and stirred dreams of wealth.[^co2-1] On his second voyage he brought seventeen ships and more than a thousand men.[^co2-2]',
          'Portugal claimed the new lands too. In 1494 the two kingdoms signed the Treaty of Tordesillas. It drew a line from north to south on the map. Spain would get the lands west of it, and Portugal the lands east of it, including Brazil.[^co2-1]',
          'Another Italian, Amerigo Vespucci, saw that these lands were not part of Asia. In 1507 a German mapmaker put the name America on a map, and it stuck.[^co2-1]',
        ],
        checkId: 'co2-q2',
      },
      {
        id: 'exchange',
        kicker: 'After 1492',
        headline: 'The Columbian Exchange',
        body: [
          'Ships now carried plants, animals and germs across the Atlantic in both directions. Historians call this the Columbian Exchange.[^co2-3]',
          'Columbus brought pigs, horses, cows and chickens to the Caribbean. Horses later changed Native life on the Great Plains.[^co2-2] Sugarcane came too, and sugar became the most valuable crop of the Atlantic world.[^co2-3]',
          'American crops went the other way. Potatoes, tomatoes and other crops changed farming across the Old World and helped set off a boom in the world’s population.[^co2-2] Tobacco, unknown in Europe before 1492, became one of the first goods traded around the world.[^co2-3]',
        ],
        checkId: 'co2-q3',
      },
      {
        id: 'dying',
        imageId: 'codex-smallpox',
        kicker: '1500s–1600s',
        headline: 'The great dying',
        body: [
          'The deadliest part of the exchange was invisible. Native Americans had never been exposed to smallpox, measles, influenza and other diseases common in Europe and Africa. Their bodies had no immunity.[^co2-2][^co2-3]',
          'Epidemics swept through town after town. Some scholars estimate that as much as 90 percent of the people of the Americas died within 150 years of contact.[^co2-2] Along the New England coast, disease killed three of every four Native people between 1616 and 1618.[^co2-4]',
          'Sickness killed the old, who held a people’s knowledge, and the young, who were its future. Some nations raided their neighbors for captives to replace their dead.[^co2-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co2-q4',
      },
    ],
    debate: {
      question: 'Was the Columbian Exchange a gain or a disaster?',
      agreed: 'The exchange changed life on both sides of the Atlantic.[^co2-3]',
      positions: [
        {
          label: 'A gain for the world’s food',
          claim: 'New crops fed far more people across the Old World.',
          evidence: ['American crops helped the world’s population grow.[^co2-2]', 'Horses changed hunting on the Plains.[^co2-2]'],
        },
        {
          label: 'A disaster for the Americas',
          claim: 'Disease and conquest killed most Native people.',
          evidence: ['As much as 90 percent may have died.[^co2-2]', 'Some groups were wiped out entirely.[^co2-3]'],
        },
      ],
    },
    evidence: ['CO02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Ferdinand and Isabella marry', date: '1469' },
            { label: 'Columbus lands in the Bahamas', date: '1492' },
            { label: 'The Treaty of Tordesillas divides new lands', date: '1494' },
            { label: 'A map names America', date: '1507' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What was the Columbian Exchange?',
          starters: ['The Columbian Exchange was', 'For example', 'It also carried'],
          checklist: ['Mentions both directions', 'Gives one plant or animal', 'Mentions disease'],
          model: 'The Columbian Exchange was the movement of plants, animals and germs across the Atlantic. For example, horses came to the Americas and potatoes went to Europe. It also carried deadly diseases to Native peoples.',
        },
        {
          kind: 'explain',
          prompt: 'Why did so many Native people die after 1492?',
          starters: ['Native people had', 'Diseases such as', 'As a result'],
          checklist: ['Mentions immunity', 'Names a disease'],
          model: 'Native people had never been exposed to European diseases. Diseases such as smallpox spread fast. As a result, most Native people died within a few generations.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO02',
          intro: 'Read this entry from Columbus’s journal, then answer the questions.',
          questions: [
            {
              id: 'co2-s1',
              question: 'What did Columbus hope to gain from the Taíno?',
              options: ['Their maps of Asia', 'Their labor and their conversion', 'An alliance against Portugal', 'Ships for his return home'],
              correctIndex: 1,
              rationale: 'He called them good servants who could be made Christians.',
            },
            {
              id: 'co2-s2',
              question: 'Why should historians read this entry with care?',
              options: ['It survives only in a later shortened copy', 'Columbus wrote it in Portuguese', 'The Taíno wrote half of it', 'It was written in 1607'],
              correctIndex: 0,
              rationale: 'The original journal is lost; Las Casas made the copy.',
            },
            {
              id: 'co2-s3',
              question: 'Which development followed from attitudes like this one?',
              options: ['The Treaty of Tordesillas', 'The end of the sugar trade', 'Forced labor on Spanish islands', 'Free trade with the Taíno'],
              correctIndex: 2,
              rationale: 'Columbus promised the crown enslaved workers.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CO02',
          intro: 'Answer (a), (b), and (c) using the journal entry.',
          parts: [
            { label: 'a', prompt: 'Briefly describe how Columbus viewed the Taíno.', model: 'He saw them as future servants and converts.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Spain paid for his voyage.', model: 'Spain wanted to spread Catholicism and beat Portugal to Asia’s wealth.' },
            { label: 'c', prompt: 'Briefly explain ONE effect of the Columbian Exchange on Europe.', model: 'Potatoes and corn fed more people, so populations grew.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Columbian Exchange changed life in the Americas and in Europe from 1492 to 1600.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed, and where.' },
            { label: 'Context', hint: 'Spain and Portugal race for Asia.' },
            { label: 'Evidence one', hint: 'Disease and the great dying.' },
            { label: 'Evidence two', hint: 'Crops, sugar and horses.' },
            { label: 'Complexity', hint: 'Compare gains and losses on each side of the ocean.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Columbus reached the Caribbean in 1492 while trying to sail to Asia.[^co2-1]',
      'The Columbian Exchange moved crops, animals and diseases across the Atlantic.[^co2-3]',
    ],
    keyEvents: [
      { date: 'October 12, 1492', title: 'Columbus lands', detail: 'He reaches the Bahamas.' },
      { date: '1493', title: 'Columbus’s letter', detail: 'News of his voyage spreads across Europe.' },
      { date: '1494', title: 'Treaty of Tordesillas', detail: 'Spain and Portugal divide new lands.' },
      { date: '1616–1618', title: 'New England epidemics', detail: 'Disease kills most Native people on the coast.' },
    ],
  },
  washington: {
    keyActors: ['Ferdinand and Isabella', 'Christopher Columbus'],
    strategicObjective: 'Reach Asia, spread Catholicism and win wealth.',
    underlyingAssumptions: ['The people they met could be made to work for Spain.[^CO02]'],
    internalDebates: ['Whether the ocean was too wide to cross.[^co2-1]'],
    homeFrontConstraints: ['Portugal claimed the same lands.[^co2-1]'],
  },
  hanoi: {
    keyActors: ['The Taíno', 'Native nations of the mainland'],
    strategicObjective: 'Survive newcomers and the diseases they carried.',
    underlyingAssumptions: ['Visitors could be traded with or fought.[^co2-2]'],
    internalDebates: ['How to explain and answer mass death.[^co2-4]'],
    homeFrontConstraints: ['No immunity to European diseases.[^co2-3]'],
  },
  causalChain: {
    decision: { actor: 'Ferdinand and Isabella', action: 'They paid for Columbus to sail west.', date: '1492' },
    assumption: { premise: 'A short sea route to Asia existed.', blindSpot: 'Two continents stood in the way.' },
    result: { immediate: 'Columbus reached the Caribbean.', counterAction: 'Spain and Portugal split new lands at Tordesillas.' },
    unintendedConsequence: 'Diseases killed most Native people of the Americas.',
    nextDecision: 'How would Spain rule the lands it claimed?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did Spain build an empire?', framing: 'Within thirty years Spanish soldiers had toppled the Aztec Empire. Chapter 3 follows the conquest and the colonies Spain built.' },
  citations: ['CO02', 'co2-1', 'co2-2', 'co2-3', 'co2-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
