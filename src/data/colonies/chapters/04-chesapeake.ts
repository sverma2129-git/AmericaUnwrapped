import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-chesapeake',
  number: 4,
  timeframe: '1607–1700',
  leadImageId: 'jamestown-map',
  title: 'Jamestown and the Chesapeake',
  subtitle: 'Tobacco, servants and the turn to slavery',
  summary: 'In 1607 English settlers founded Jamestown in Virginia. Most died in the first years, but tobacco soon made the colony pay. Planters brought over young English servants to grow it and took more Native land. After Bacon’s Rebellion in 1676, Chesapeake planters turned more and more to enslaved Africans, and new laws made slavery last for life.',
  layout: 'layered',
  sideLabels: ['English colonists', 'Powhatan and Africans'],
  story: {
    objectives: {
      ah1: [
        'Explain why Jamestown nearly failed',
        'Describe how tobacco shaped life in Virginia and Maryland',
        'Explain why Chesapeake planters turned to slavery',
      ],
      apush: [
        'Explain how the Chesapeake colonies developed (Topic 2.3)',
        'Explain the causes and effects of Bacon’s Rebellion (Topic 2.5)',
        'Explain how slavery took hold in the English colonies (Topic 2.4)',
      ],
    },
    beats: [
      {
        id: 'jamestown',
        imageId: 'jamestown-map',
        kicker: '1607–1610',
        headline: 'A hard start at Jamestown',
        body: [
          'English merchants paid for colonies through joint-stock companies. Investors put up the money and took the risk, hoping for a profit. In 1607 the Virginia Company’s settlers landed at Jamestown, about forty miles up the James River.[^co4-4][^co4-1]',
          'They chose a poor spot, with bad soil and salty water that spread disease. Most of the settlers were gentlemen who were not ready for hard work, and many hunted for gold instead of growing food.[^co4-1][^co4-4]',
          'The land belonged to the Powhatan, a powerful union of about thirty Algonquian peoples who grew corn, beans and squash.[^co4-4][^co4-1] During the starving time of 1609 and 1610, all but sixty settlers died. By 1616, four of every five English migrants to Jamestown were dead.[^co4-1]',
        ],
        checkId: 'co4-q1',
      },
      {
        id: 'tobacco',
        kicker: '1614–1618',
        headline: 'Tobacco saves the colony',
        body: [
          'In 1613 colonists captured Pocahontas, the daughter of the Powhatan leader. She married a colonist named John Rolfe, and the marriage helped end a war in 1614.[^co4-4] Rolfe grew a new kind of tobacco from Caribbean and South American seeds, and Virginia began shipping it to England. It saved the colony.[^co4-1][^co4-4]',
          'Tobacco needed land and many hands. Some 100,000 indentured servants came to the Chesapeake in the 1600s, most of them poor young men. They agreed to work for a master, usually for five to seven years, in return for the trip across the ocean.[^co4-4]',
          'In 1618 the company began the headright system. Anyone who moved to Virginia got fifty acres, and fifty more for each person whose passage they paid.[^co4-1] The more servants a planter brought, the more land he got.[^co4-1]',
        ],
        checkId: 'co4-q2',
      },
      {
        id: 'year-1619',
        kicker: '1619',
        headline: 'Self-rule and the first Africans',
        body: [
          'In 1619 the House of Burgesses met for the first time in Jamestown. It gave colonists a voice in making their own laws, but only a narrow one. Its members were all white landowners.[^co4-1]',
          'That same year, a ship sold twenty Africans to Virginia colonists.[^co4-1]',
          'At first the line between servant and slave was not fixed. Africans faced longer terms and harsher punishments than English servants, but some earned their freedom. Anthony Johnson, from Angola, finished his term and became a prosperous tobacco planter.[^co4-1]',
        ],
        checkId: 'co4-q3',
      },
      {
        id: 'war-maryland',
        kicker: '1622–1634',
        headline: 'War, and a second colony',
        body: [
          'As tobacco farms spread, colonists took more Powhatan land. In 1622 Powhatan’s brother, Opechancanough, led a surprise attack. In a single day his warriors killed more than 350 colonists, a third of all the English in Virginia.[^co4-1]',
          'Later, King Charles I granted land north of Virginia to Cecilius Calvert, Lord Baltimore. Calvert wanted profit and a refuge for fellow Catholics. Catholic and Protestant settlers arrived in Maryland in 1634.[^co4-2]',
          'Maryland grew rich on tobacco too.[^co4-2] By then the Chesapeake had a pattern: tobacco, scattered farms, young servants and a hunger for land.[^co4-1]',
        ],
      },
      {
        id: 'bacon',
        kicker: '1675–1677',
        headline: 'Bacon’s Rebellion',
        body: [
          'By the 1670s many former servants had finished their terms and wanted land of their own, but good land was scarce near the coast.[^co4-4] In 1675 a quarrel with the Doeg people grew into war with the Susquehannock. Governor William Berkeley chose to build forts rather than attack, which enraged settlers on the frontier.[^co4-2]',
          'They chose Nathaniel Bacon, a wealthy young planter, to lead them. Bacon attacked friendly Native peoples as well as enemies. In July 1676 he charged Berkeley with crimes against the colony. One charge read: “For haveing, protected, favoured, and Imboldned the Indians against his Majesties loyall subjects.”[^CO06][^co4-2]',
          'White servants and enslaved Black people fought on both sides after both sides promised them freedom. Bacon’s forces burned Jamestown.[^co4-4] Bacon died of disease that fall, and the rebellion collapsed early in 1677.[^co4-2]',
        ],
        visual: { kind: 'quote', citationId: 'CO06' },
        checkId: 'co4-q4',
      },
      {
        id: 'slavery',
        kicker: '1660s–1700',
        headline: 'Slavery for life',
        body: [
          'In the 1660s Virginia began writing slavery into law. A 1662 law said that “all children borne in this country shalbe held bond or free only according to the condition of the mother.” A child born to an enslaved woman would be enslaved for life.[^CO07][^co4-2]',
          'Under English common law, a child’s status usually followed the father. The new rule reversed that and made slavery something a person inherited at birth.[^CO07] In 1672 the crown gave the Royal African Company the sole right to carry enslaved Africans to English colonies.[^co4-3]',
          'After Bacon’s Rebellion, Virginia’s leaders improved conditions for poor white colonists while planters bought more enslaved Africans. By the late 1600s the Chesapeake depended on slave labor.[^co4-2][^co4-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co4-q5',
      },
    ],
    debate: {
      question: 'Why did Chesapeake planters turn from servants to slaves?',
      agreed: 'By 1700 the Chesapeake depended on enslaved Africans.[^co4-3]',
      positions: [
        {
          label: 'Fear of poor white colonists',
          claim: 'Bacon’s Rebellion showed planters how dangerous former servants could be, especially when Black and white workers joined forces.',
          evidence: ['Black and white servants fought together in the rebellion.[^co4-4]', 'Afterward, planters bought more enslaved Africans.[^co4-2]'],
        },
        {
          label: 'Law and the slave trade',
          claim: 'New laws and a growing slave trade made slavery easier and cheaper.',
          evidence: ['The 1662 law made slavery pass from mother to child.[^CO07]', 'The Royal African Company carried about 350,000 people.[^co4-3]'],
        },
      ],
    },
    evidence: ['CO06', 'CO07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Jamestown is founded', date: '1607' },
            { label: 'The House of Burgesses first meets', date: '1619' },
            { label: 'Virginia ties slavery to the mother', date: '1662' },
            { label: 'Bacon’s Rebellion', date: '1676' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did tobacco change Virginia?',
          starters: ['Tobacco made', 'Planters needed', 'They also wanted'],
          checklist: ['Mentions profit', 'Mentions servants or land'],
          model: 'Tobacco made the colony profitable. Planters needed many workers, so they brought over indentured servants. They also wanted more land, which led to war with the Powhatan.',
        },
        {
          kind: 'explain',
          prompt: 'What did the 1662 Virginia law do?',
          starters: ['The law said', 'This meant', 'It changed'],
          checklist: ['Mentions the mother', 'Mentions slavery for life'],
          model: 'The law said a child’s status followed the mother. This meant a child born to an enslaved woman was enslaved for life. It changed the English rule that status followed the father.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO06',
          intro: 'Read this charge from Bacon’s declaration, then answer the questions.',
          questions: [
            {
              id: 'co4-s1',
              question: 'What was Bacon’s main complaint in this charge?',
              options: ['Berkeley taxed tobacco too lightly', 'Berkeley shielded Native peoples from settlers', 'Berkeley freed too many servants', 'Berkeley obeyed the king too closely'],
              correctIndex: 1,
              rationale: 'Bacon accused the governor of protecting Native peoples instead of settlers.',
            },
            {
              id: 'co4-s2',
              question: 'Which group most supported Bacon?',
              options: ['Wealthy planters near Jamestown', 'Royal officials in London', 'Poor and landless frontier settlers', 'The Powhatan and their allies'],
              correctIndex: 2,
              rationale: 'Frontier settlers, many of them former servants who wanted land, chose Bacon to lead them.',
            },
            {
              id: 'co4-s3',
              question: 'Which change followed the rebellion?',
              options: ['Planters relied more on enslaved Africans', 'Virginia banned tobacco farming', 'The House of Burgesses was shut down', 'Native peoples gained more land'],
              correctIndex: 0,
              rationale: 'Planters bought more enslaved Africans and gave poor white colonists more rights.',
            },
          ],
        },
        {
          kind: 'saq',
          citationIds: ['CO06', 'CO07'],
          intro: 'Answer (a), (b), and (c) using the two documents.',
          parts: [
            { label: 'a', prompt: 'Briefly describe ONE grievance of Bacon’s followers.', model: 'They believed the governor protected Native peoples and blocked settlers from frontier land.' },
            { label: 'b', prompt: 'Briefly explain how the 1662 law changed slavery in Virginia.', model: 'It made slavery pass from mother to child, so it lasted for life and across generations.' },
            { label: 'c', prompt: 'Briefly explain ONE reason planters shifted from servants to enslaved Africans.', model: 'Former servants had joined Bacon’s Rebellion, so planters turned to workers who would never go free.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which tobacco shaped the development of the Chesapeake colonies from 1607 to 1700.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much tobacco mattered compared with other causes.' },
            { label: 'Context', hint: 'Joint-stock companies and the search for profit.' },
            { label: 'Evidence one', hint: 'Servants, headrights and the hunger for land.' },
            { label: 'Evidence two', hint: 'Bacon’s Rebellion and the turn to slavery.' },
            { label: 'Complexity', hint: 'Weigh tobacco against law, fear and religion in Maryland.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Jamestown nearly failed, but tobacco made Virginia and Maryland profitable.[^co4-1][^co4-2]',
      'After Bacon’s Rebellion, planters turned to enslaved Africans, and laws made slavery inherited and lifelong.[^co4-2][^CO07]',
    ],
    keyEvents: [
      { date: '1607', title: 'Jamestown', detail: 'The Virginia Company’s settlers land.' },
      { date: '1619', title: 'House of Burgesses', detail: 'Virginia’s assembly first meets.' },
      { date: '1662', title: 'Slavery law', detail: 'A child’s status follows the mother.' },
      { date: '1676', title: 'Bacon’s Rebellion', detail: 'Frontier settlers rise against the governor.' },
    ],
  },
  washington: {
    keyActors: ['The Virginia Company', 'Tobacco planters', 'Governor William Berkeley'],
    strategicObjective: 'Make the colony pay through tobacco.',
    underlyingAssumptions: ['More land and more workers meant more profit.[^co4-1]'],
    internalDebates: ['Whether to fight Native peoples or defend with forts.[^co4-2]'],
    homeFrontConstraints: ['Former servants wanted land of their own.[^co4-4]'],
  },
  hanoi: {
    keyActors: ['Powhatan', 'Opechancanough', 'Enslaved and free Africans'],
    strategicObjective: 'Keep their land, or win freedom.',
    underlyingAssumptions: ['The English could be traded with and contained.[^co4-1]'],
    internalDebates: ['Whether to make peace with the English or drive them out.[^co4-1]'],
    homeFrontConstraints: ['English numbers and laws kept growing.[^co4-2]'],
  },
  causalChain: {
    decision: { actor: 'Virginia planters', action: 'They grew tobacco with indentured servants.', date: '1616' },
    assumption: { premise: 'Servants would work their terms and move on.', blindSpot: 'Freed servants would want land and power.' },
    result: { immediate: 'Tobacco made the colony rich.', counterAction: 'Landless settlers joined Bacon’s Rebellion.' },
    unintendedConsequence: 'Planters turned to slavery for life.',
    nextDecision: 'Could a colony be built on faith instead of profit?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What kind of society did the Puritans build?', framing: 'Far to the north, English families came for religious reasons. Chapter 5 follows the founding of New England.' },
  citations: ['CO06', 'CO07', 'co4-1', 'co4-2', 'co4-3', 'co4-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
