import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-new-spain',
  number: 3,
  timeframe: '1519–1692',
  leadImageId: 'lienzo-tlaxcala',
  title: 'The Spanish empire',
  subtitle: 'Conquest, silver and the first colonies in North America',
  summary: 'Within fifteen years of 1519, Spanish soldiers had toppled the Aztec and Inca empires, helped by Native allies and smallpox. Silver from the Americas made Spain rich. The Spanish forced Native people to work for them, and a priest named Bartolomé de Las Casas condemned their cruelty. Spain founded St. Augustine in Florida and Santa Fe in New Mexico, where the Pueblo rose up in 1680.',
  layout: 'layered',
  sideLabels: ['Spain', 'Native peoples'],
  story: {
    objectives: {
      ah1: [
        'Explain how a small Spanish force toppled the Aztec Empire',
        'Describe how the Spanish used Native and African labor',
        'Explain why the Pueblo rose up in 1680',
      ],
      apush: [
        'Explain how Spain built its empire in the Americas (Topic 1.4)',
        'Explain how Native peoples resisted and adapted to Spanish rule (Topic 1.5)',
        'Explain how a source’s purpose shapes what it says (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'conquest',
        imageId: 'lienzo-tlaxcala',
        kicker: '1519–1521',
        headline: 'The fall of Tenochtitlán',
        body: [
          'In 1519 Hernán Cortés marched into Tenochtitlán with a small Spanish force and took the emperor Moctezuma hostage. A Nahua woman named Malintzin, who had been given to Cortés, translated for him.[^co3-1]',
          'After the Spanish killed Mexica nobles at a festival, the city rose up and drove them out. Cortés came back with tens of thousands of Native allies who resented Aztec rule. The Tlaxcalans alone sent as many as 200,000 fighters.[^co3-1]',
          'During the 85-day siege, smallpox swept through the city. Disease did more to destroy Tenochtitlán than Spanish weapons did. The city fell in August 1521.[^co3-1][^co3-4]',
        ],
        checkId: 'co3-q1',
      },
      {
        id: 'silver',
        imageId: 'potosi-1553',
        kicker: '1532–1600',
        headline: 'Inca gold and Spanish silver',
        body: [
          'Smallpox reached the Inca before the Spanish did. It killed their emperor in 1525 and set off a war over who would rule.[^co3-4] In 1532 Francisco Pizarro captured the new emperor, Atahualpa. He executed him the next year, and his small force took the Inca capital.[^co3-1][^co3-4]',
          'Other Spaniards searched North America for gold. Hernando de Soto marched through the Southeast and Francisco Vásquez de Coronado through the Southwest. Neither found any.[^co3-1]',
          'The real treasure was silver. A mountain of it at Potosí, in the Andes, poured wealth into Spain.[^co3-2] Spain believed in mercantilism, the idea that a nation grows strong by piling up gold and silver. Colonies existed to make the home country rich.[^co3-2]',
        ],
        checkId: 'co3-q2',
      },
      {
        id: 'encomienda',
        imageId: 'las-casas',
        kicker: '1500s',
        headline: 'Forced labor and a priest’s protest',
        body: [
          'Spain rewarded conquistadors with encomiendas, the legal right to the labor of Native people. In return, the Spanish were supposed to teach them Christianity. In practice the system was brutal.[^co3-2] Spaniards ruled at the top of colonial society, with Native peoples and Africans beneath them.[^co3-3]',
          'Bartolomé de Las Casas came to the Caribbean as a settler and held Native workers himself. In 1515 he set them free and became a fierce critic of Spanish rule.[^co3-2] In 1542 he wrote an account for the future king. Of Hispaniola, he wrote that “of Three Millions of Persons, which lived in Hispaniola itself, there is at present but the inconsiderable remnant of scarce Three Hundred.”[^CO03]',
          'His account was printed in 1552. Spain’s rivals, England among them, later used it to paint Spain as uniquely cruel and to justify their own colonies.[^co3-2] As Native people died, the Spanish brought in enslaved Africans to do the work.[^co3-2]',
        ],
        visual: { kind: 'quote', citationId: 'CO03' },
        checkId: 'co3-q3',
      },
      {
        id: 'borderlands',
        imageId: 'st-augustine-1589',
        kicker: '1565–1610',
        headline: 'Florida and New Mexico',
        body: [
          'Spain also planted outposts north of Mexico. In 1565 Pedro Menéndez founded St. Augustine in Florida. It is the oldest European settlement in the continental United States.[^co3-3] The Timucua people of Florida fell from about 200,000 to about 1,000 by 1700.[^co3-3]',
          'In 1598 Juan de Oñate led about 400 settlers, soldiers and missionaries into New Mexico. When the people of Acoma Pueblo resisted, his soldiers killed nearly half of them.[^co3-5]',
          'Santa Fe, founded in 1610, became the capital of New Mexico.[^co3-5][^co3-3] Franciscan priests built missions and worked to convert the Pueblo peoples.[^co3-3]',
        ],
        checkId: 'co3-q4',
      },
      {
        id: 'pueblo-revolt',
        imageId: 'taos-pueblo',
        kicker: '1680',
        headline: 'The Pueblo Revolt',
        body: [
          'At first many Pueblo people blended Catholic practice with their own beliefs. The priests demanded that they give up their old ways entirely. Friars burned sacred objects and punished religious leaders.[^co3-3][^co3-6]',
          'In the 1670s drought and raids by the Apache and Navajo added to the suffering.[^co3-3] By 1680 the Pueblo population had fallen from as many as 60,000 to about 17,000.[^co3-5]',
          'That year a religious leader named Popé led a revolt. The Pueblo killed about 400 Spaniards, including 21 priests, and drove 2,000 settlers out of New Mexico.[^co3-6] The Spanish did not return until 1692, twelve years later.[^co3-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co3-q5',
      },
    ],
    debate: {
      question: 'Why did the Aztec Empire fall so quickly?',
      agreed: 'Cortés captured Tenochtitlán in 1521 after a long siege.[^co3-1]',
      positions: [
        {
          label: 'Disease and Native allies',
          claim: 'Smallpox and tens of thousands of Native allies did most of the work.',
          evidence: ['Smallpox swept the city during the siege.[^co3-1]', 'The Tlaxcalans sent as many as 200,000 fighters.[^co3-1]'],
        },
        {
          label: 'Spanish leadership',
          claim: 'Cortés made bold moves and used Aztec divisions to his advantage.',
          evidence: ['He took Moctezuma hostage.[^co3-1]', 'He built alliances with peoples who resented the Aztec.[^co3-1]'],
        },
      ],
    },
    evidence: ['CO03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Tenochtitlán falls', date: '1521' },
            { label: 'Pizarro captures Atahualpa', date: '1532' },
            { label: 'St. Augustine is founded', date: '1565' },
            { label: 'The Pueblo Revolt', date: '1680' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did a small Spanish force defeat the Aztec Empire?',
          starters: ['Cortés had help from', 'Smallpox', 'As a result'],
          checklist: ['Mentions Native allies', 'Mentions disease'],
          model: 'Cortés had help from tens of thousands of Native allies who hated Aztec rule. Smallpox killed many people in the city during the siege. As a result, Tenochtitlán fell in 1521.',
        },
        {
          kind: 'explain',
          prompt: 'What was the encomienda?',
          starters: ['The encomienda was', 'In return', 'In practice'],
          checklist: ['Mentions forced labor', 'Mentions Christianity'],
          model: 'The encomienda was a grant of the right to Native people’s labor. In return, the Spanish were supposed to teach Christianity. In practice it was brutal forced labor.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO03',
          intro: 'Read this passage from Las Casas, then answer the questions.',
          questions: [
            {
              id: 'co3-s1',
              question: 'Las Casas wrote mainly to',
              options: ['persuade Spain’s rulers to stop the abuse', 'encourage more Spaniards to settle', 'praise the conquistadors', 'describe Native religion'],
              correctIndex: 0,
              rationale: 'He wrote for the future king and lobbied for laws to protect Native people.',
            },
            {
              id: 'co3-s2',
              question: 'Why should historians treat his numbers with care?',
              options: ['He never went to the Americas', 'They are estimates made to persuade', 'He wrote in 1800', 'He worked for the English'],
              correctIndex: 1,
              rationale: 'Las Casas wanted to shock his readers into action, and no one had counted the population.',
            },
            {
              id: 'co3-s3',
              question: 'How did England later use accounts like this one?',
              options: ['To praise Spanish missions', 'To end its own slave trade', 'To justify its own colonies', 'To make peace with Spain'],
              correctIndex: 2,
              rationale: 'Spain’s rivals used Las Casas to paint Spain as uniquely cruel.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CO03',
          intro: 'Answer (a), (b), and (c) using the passage.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the change Las Casas reports on Hispaniola.', model: 'He says the island’s Native population fell from millions to a few hundred.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of that change.', model: 'Disease and forced labor under the encomienda killed huge numbers of people.' },
            { label: 'c', prompt: 'Briefly explain ONE way Native peoples resisted Spanish rule.', model: 'In 1680 the Pueblo rose up and drove the Spanish out of New Mexico.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Spanish empire changed the lives of Native peoples in the Americas from 1519 to 1692.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed, and what lasted.' },
            { label: 'Context', hint: 'The Columbian Exchange and disease.' },
            { label: 'Evidence one', hint: 'Conquest and the encomienda.' },
            { label: 'Evidence two', hint: 'Missions and the Pueblo Revolt.' },
            { label: 'Complexity', hint: 'Show how Native peoples blended, resisted and survived.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Spanish soldiers toppled the Aztec and Inca empires with the help of Native allies and smallpox.[^co3-1][^co3-4]',
      'Spain forced Native people to work, founded outposts in Florida and New Mexico, and faced the Pueblo Revolt in 1680.[^co3-2][^co3-3]',
    ],
    keyEvents: [
      { date: '1521', title: 'Tenochtitlán falls', detail: 'Cortés and his allies take the Aztec capital.' },
      { date: '1533', title: 'Inca capital taken', detail: 'Pizarro’s force takes Cuzco.' },
      { date: '1565', title: 'St. Augustine', detail: 'Spain founds an outpost in Florida.' },
      { date: '1680', title: 'Pueblo Revolt', detail: 'Popé drives the Spanish from New Mexico.' },
    ],
  },
  washington: {
    keyActors: ['Hernán Cortés', 'Francisco Pizarro', 'Spanish priests'],
    strategicObjective: 'Win gold, silver and converts for Spain.',
    underlyingAssumptions: ['Colonies existed to make Spain rich.[^co3-2]'],
    internalDebates: ['Whether Native people could be forced to work, as Las Casas asked.[^co3-2]'],
    homeFrontConstraints: ['Native workers died in huge numbers.[^co3-2]'],
  },
  hanoi: {
    keyActors: ['The Tlaxcalans', 'The Mexica', 'The Pueblo peoples'],
    strategicObjective: 'Survive, and turn the newcomers against old enemies or drive them out.',
    underlyingAssumptions: ['The Spanish could be useful allies against the Aztec.[^co3-1]'],
    internalDebates: ['Whether to blend Catholic practice with their own beliefs.[^co3-3]'],
    homeFrontConstraints: ['Disease, drought and raids weakened their towns.[^co3-3]'],
  },
  causalChain: {
    decision: { actor: 'Spain', action: 'It rewarded conquistadors with Native labor.', date: '1500s' },
    assumption: { premise: 'Native people would work and convert.', blindSpot: 'Disease and abuse would kill most of them.' },
    result: { immediate: 'Spain grew rich on American silver.', counterAction: 'Las Casas pressed for laws to protect Native people.' },
    unintendedConsequence: 'Spain brought in enslaved Africans to replace Native workers.',
    nextDecision: 'How would England build colonies of its own?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Could England build a colony that lasted?', framing: 'In 1607 English settlers landed at Jamestown. Chapter 4 follows the struggle to make Virginia pay.' },
  citations: ['CO03', 'co3-1', 'co3-2', 'co3-3', 'co3-4', 'co3-5', 'co3-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
