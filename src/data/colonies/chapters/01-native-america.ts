import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-native-america',
  number: 1,
  timeframe: 'Before 1492',
  leadImageId: 'tenochtitlan-1524',
  title: 'The Americas before 1492',
  subtitle: 'Farmers, cities and nations across two continents',
  summary: 'Millions of people lived in the Americas long before Europeans arrived. Farming maize let some build great cities, such as Tenochtitlán in Mexico and Cahokia on the Mississippi. Most North American peoples lived in smaller towns tied together by family, clans and trade. Their ideas about family and land differed sharply from Europe’s.',
  layout: 'layered',
  sideLabels: ['Mexico and the Andes', 'North America'],
  story: {
    objectives: {
      ah1: [
        'Describe how farming maize changed life in the Americas',
        'Compare the Aztec and Inca empires with North American societies',
        'Explain how Native peoples organized families and used land',
      ],
      apush: [
        'Explain how Native societies adapted to their environments before 1492 (Topic 1.2)',
        'Compare the economic and social life of Native groups in different regions (Topic 1.2)',
        'Explain the point of view of a source (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'peoples',
        kicker: 'Before 1492',
        headline: 'An old world, not a new one',
        body: [
          'Europeans later called the Americas a New World. For the people already living there, it was home. Most Native origin stories say their nations have always lived in the Americas.[^co1-1]',
          'Many scholars think the first people crossed a land bridge from Asia between 9,000 and 15,000 years ago, or came along the coast by water.[^co1-1] By 1492 their descendants spoke hundreds of languages and lived in thousands of distinct cultures.[^co1-2]',
          'Some fished the salmon rivers of the Northwest. Others followed bison herds across the Plains or farmed river valleys. The way people lived depended on the land around them.[^co1-2]',
        ],
      },
      {
        id: 'maize',
        kicker: 'About 5000 BCE',
        headline: 'Corn changes everything',
        body: [
          'About 10,000 years ago, people in the Americas began to farm. In Mesoamerica, the region from central Mexico to Panama, farmers turned a wild grass into maize, or corn, by 5000 BCE.[^co1-1]',
          'Corn was full of calories and could be dried and stored. A steady food supply let people stay in one place, so villages grew into towns and cities.[^co1-2][^co1-1]',
          'Corn spread north across North America. Many farmers grew it with beans and squash, and it still holds a sacred place in many Native communities.[^co1-2][^co1-1]',
        ],
        checkId: 'co1-q1',
      },
      {
        id: 'empires',
        imageId: 'tenochtitlan-1524',
        kicker: '1325–1519',
        headline: 'Cities of Mexico and the Andes',
        body: [
          'The Mexica, also called the Aztec, began building Tenochtitlán on an island in a lake in 1325. By 1519 it held more than 200,000 people, probably more than any city in Europe. It had markets, two aqueducts for fresh water and gardens built on the lake. Its rulers collected tribute from conquered peoples, and its priests offered human sacrifices to their gods.[^co1-1]',
          'In South America, the Inca ruled an empire that stretched about 2,500 miles along the Andes. Runners carried messages on mountain roads. Officials kept records with knotted strings, and farmers owed the state labor on public works.[^co1-1]',
          'When Spanish soldiers first saw the cities of the Valley of Mexico in 1519, they were stunned. One of them, Bernal Díaz, later wrote: “Indeed, many of our men believed what they saw was a mere dream.”[^CO01]',
        ],
        visual: { kind: 'quote', citationId: 'CO01' },
        checkId: 'co1-q2',
      },
      {
        id: 'chaco-cahokia',
        kicker: '900–1300',
        headline: 'Chaco Canyon and Cahokia',
        body: [
          'North of Mexico, most societies were smaller, but a few built large towns. In the Southwest, Pueblo peoples built houses of stone and mud several stories high.[^co1-1] At Chaco Canyon, as many as 15,000 people lived between 900 and 1300. One building, Pueblo Bonito, rose five stories and held hundreds of rooms.[^co1-2]',
          'Along the Mississippi River, near present-day St. Louis, stood Cahokia. Around 1100 it held perhaps 10,000 to 30,000 people. No city north of Mexico would be as large until after the American Revolution. Seashells reached it from more than a thousand miles away.[^co1-2][^co1-1]',
          'Both places emptied out. A fifty-year drought began in 1130, and the Chaco towns were deserted soon after. By 1300 Cahokia had collapsed too, perhaps from war, quarrels among its leaders or strain on its land.[^co1-2]',
        ],
        checkId: 'co1-q3',
      },
      {
        id: 'woodlands',
        imageId: 'secotan-village',
        kicker: '1400s',
        headline: 'Clans and kin in the eastern woodlands',
        body: [
          'East of the Mississippi, most people lived in small towns run by their own leaders. Wars between neighbors were common.[^co1-1] Kinship held each community together.[^co1-2]',
          'Many of these societies traced family through the mother. Among the Lenape, a husband joined his wife’s clan. Lenape women ran farming and households and may have helped choose leaders.[^co1-2]',
          'Women usually grew the corn, beans and squash, while men hunted, fished and fought. In nations such as the Iroquois and the Cherokee, women had real power and passed on the nation’s traditions.[^co1-1]',
        ],
        checkId: 'co1-q4',
      },
      {
        id: 'land',
        kicker: '1492',
        headline: 'Two ideas about land',
        body: [
          'Native nations claimed hunting grounds and fought over them. But most did not believe a person could own land forever. The right to use land was not the right to keep it.[^co1-2][^co1-1]',
          'Europeans saw land as property that a person could buy, fence and pass on. They also believed God had told people to rule the earth and its animals.[^co1-1]',
          'This clash over land would become the greatest source of conflict between Native peoples and Europeans.[^co1-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co1-q5',
      },
    ],
    debate: {
      question: 'Was North America a wilderness when Europeans arrived?',
      agreed: 'Millions of people lived in the Americas before 1492.[^co1-2]',
      positions: [
        {
          label: 'A settled, changed land',
          claim: 'Native peoples had farmed, built towns and shaped the land for thousands of years.',
          evidence: ['Cahokia held tens of thousands of people.[^co1-2]', 'Corn farming spread across North America.[^co1-1]'],
        },
        {
          label: 'Smaller and more spread out',
          claim: 'Outside Mexico and the Andes, most societies were small and scattered.',
          evidence: ['Most eastern peoples lived in small towns.[^co1-1]', 'Chaco and Cahokia were empty by 1300.[^co1-2]'],
        },
      ],
    },
    evidence: ['CO01'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Maize is farmed in Mesoamerica', date: 'By 5000 BCE' },
            { label: 'Cahokia reaches its peak', date: 'About 1100' },
            { label: 'The Mexica begin Tenochtitlán', date: '1325' },
            { label: 'Spanish soldiers reach the Valley of Mexico', date: '1519' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did farming corn change life in the Americas?',
          starters: ['Corn gave people', 'Because of this', 'For example'],
          checklist: ['Mentions a steady food supply', 'Mentions towns or cities'],
          model: 'Corn gave people a food that could be stored. Because of this, many stopped moving and built villages, towns and cities. For example, corn fed the huge city of Tenochtitlán.',
        },
        {
          kind: 'explain',
          prompt: 'How did many eastern woodlands peoples organize families?',
          starters: ['Many traced family', 'Among the Lenape', 'Women'],
          checklist: ['Mentions the mother’s line', 'Mentions women’s roles'],
          model: 'Many traced family through the mother. Among the Lenape, a husband joined his wife’s clan. Women ran farming and households.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO01',
          intro: 'Read this line from Bernal Díaz, then answer the questions.',
          questions: [
            {
              id: 'co1-s1',
              question: 'What does the line suggest about the Spanish soldiers?',
              options: ['They had seen many larger cities', 'They had not expected such a city', 'They planned to leave at once', 'They had visited it before'],
              correctIndex: 1,
              rationale: 'They thought what they saw might be a dream.',
            },
            {
              id: 'co1-s2',
              question: 'What limits Díaz’s account as evidence?',
              options: ['He wrote it almost fifty years later', 'He never went to Mexico', 'He was born in Tenochtitlán', 'He wrote it in the year 1519'],
              correctIndex: 0,
              rationale: 'He finished his history in 1568, from notes and memory.',
            },
            {
              id: 'co1-s3',
              question: 'What made a city that large possible?',
              options: ['Gold from Spain', 'Horses and wheeled carts', 'Farming that fed many people', 'Trade with Europe'],
              correctIndex: 2,
              rationale: 'Maize and lake gardens fed the city.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CO01',
          intro: 'Answer (a), (b), and (c) using Díaz’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe how the Spanish reacted to what they saw.', model: 'They were amazed, and some thought it was a dream.' },
            { label: 'b', prompt: 'Briefly explain ONE feature of Tenochtitlán that could explain their reaction.', model: 'It held more than 200,000 people, with markets and aqueducts.' },
            { label: 'c', prompt: 'Briefly explain ONE way North American societies differed from the Aztec.', model: 'Most were smaller towns run by their own leaders.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which environment shaped the development of Native American societies before 1492.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the land and climate mattered.' },
            { label: 'Context', hint: 'Thousands of years of life in the Americas.' },
            { label: 'Evidence one', hint: 'Maize and the rise of cities.' },
            { label: 'Evidence two', hint: 'Drought at Chaco Canyon; hunting on the Plains.' },
            { label: 'Complexity', hint: 'Weigh environment against trade, war and family ties.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Farming maize let some Native peoples build cities, from Tenochtitlán to Cahokia.[^co1-1][^co1-2]',
      'Most North American peoples lived in smaller towns tied together by kinship and trade.[^co1-2]',
    ],
    keyEvents: [
      { date: 'By 5000 BCE', title: 'Maize farmed', detail: 'Farmers in Mesoamerica grow corn.' },
      { date: '900–1300', title: 'Chaco Canyon', detail: 'Pueblo peoples build great houses.' },
      { date: 'About 1100', title: 'Cahokia', detail: 'A Mississippian city reaches its peak.' },
      { date: '1325', title: 'Tenochtitlán founded', detail: 'The Mexica build on an island.' },
    ],
  },
  washington: {
    keyActors: ['The Mexica (Aztec)', 'The Inca'],
    strategicObjective: 'Build and rule large empires.',
    underlyingAssumptions: ['Conquered peoples owed tribute and labor.[^co1-1]'],
    internalDebates: ['How to hold together many peoples.[^co1-1]'],
    homeFrontConstraints: ['Many subject peoples resented their rule.[^co1-1]'],
  },
  hanoi: {
    keyActors: ['Pueblo peoples', 'Mississippians', 'Woodlands nations'],
    strategicObjective: 'Feed their families and keep their communities whole.',
    underlyingAssumptions: ['Land was for use, not for owning forever.[^co1-2]'],
    internalDebates: ['How to share land and settle quarrels with neighbors.[^co1-1]'],
    homeFrontConstraints: ['Drought and war could empty whole towns.[^co1-2]'],
  },
  causalChain: {
    decision: { actor: 'Farmers in Mesoamerica', action: 'They began growing maize.', date: 'By 5000 BCE' },
    assumption: { premise: 'A stored crop could feed more people.', blindSpot: 'Bigger towns depended on rain and good land.' },
    result: { immediate: 'Towns and cities grew.', counterAction: 'Corn farming spread north.' },
    unintendedConsequence: 'Drought could empty great centers like Chaco Canyon.',
    nextDecision: 'What happened when Europeans arrived?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened when two worlds met?', framing: 'In 1492 Christopher Columbus landed in the Caribbean. Chapter 2 follows the meeting of the Americas and Europe.' },
  citations: ['CO01', 'co1-1', 'co1-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
