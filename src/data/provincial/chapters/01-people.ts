import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-people',
  number: 1,
  timeframe: '1700–1760',
  leadImageId: 'mitchell-map-1755',
  title: 'A growing and changing people',
  subtitle: 'Large families, new immigrants and the founding of Georgia',
  summary: 'The colonies grew fast in the 1700s. Cheap land let colonists marry young and raise large families, and Benjamin Franklin guessed that their numbers doubled every twenty years. Germans and Scots-Irish poured into Pennsylvania, many as servants sold at the dock. Georgia began in 1732 as a refuge for the poor, but it soon allowed slavery. Married women lost their legal rights to their husbands.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Explain why the colonial population grew so fast',
        'Describe who came to the colonies in the 1700s and how',
        'Explain how Georgia’s founders’ plans changed',
      ],
      apush: [
        'Explain how immigration changed the makeup of colonial society (Topic 2.4)',
        'Explain the causes and effects of population growth in British America (Topic 2.4)',
        'Explain how the founding goals of Georgia gave way to slavery (Topic 2.5)',
      ],
    },
    beats: [
      {
        id: 'growth',
        imageId: 'mitchell-map-1755',
        kicker: '1751',
        headline: 'A people that doubled',
        body: [
          'In 1751 Benjamin Franklin wrote an essay on why the colonies grew so fast. Land was cheap, he said, so young people could marry early and raise big families. Workers soon left to farm their own land, so labor stayed scarce.[^pv1-1]',
          'Franklin guessed that more than a million English people already lived in North America, though fewer than 80,000 had crossed the ocean. He wrote that “our People must at least be doubled every 20 Years.”[^PV02]',
          'Historians agree that plentiful land let colonists marry earlier and have more children than people in Europe.[^pv1-2]',
        ],
        visual: { kind: 'quote', citationId: 'PV02' },
        checkId: 'pv1-q1',
      },
      {
        id: 'newcomers',
        kicker: '1700s',
        headline: 'Germans and Scots-Irish',
        body: [
          'Newcomers also swelled the colonies. Hundreds of thousands of immigrants from all over Europe landed at Philadelphia. Many arrived as servants and dreamed of owning land.[^pv1-4]',
          'Two groups stood out, Germans and the Scots-Irish. The Scots-Irish were Protestant families from Scotland and England who had lived in Ireland before moving to America. Both groups did well in Pennsylvania.[^pv1-4]',
          'Germans kept their own language. From the 1730s Christopher Sauer printed German newspapers and religious books in Philadelphia.[^pv1-2] The colonial population was growing more diverse.[^pv1-2]',
        ],
        checkId: 'pv1-q2',
      },
      {
        id: 'redemptioners',
        kicker: '1750',
        headline: 'Sold at the dock',
        body: [
          'Gottlieb Mittelberger sailed from Germany to Pennsylvania in 1750. The voyage took seven to twelve weeks. Bad food, foul water and sickness killed many passengers.[^pv1-3]',
          'At Philadelphia, passengers who could not pay their fare had to stay on board until a buyer paid it. Adults signed on to serve three to six years. Children aged ten to fifteen served until they turned twenty-one.[^pv1-3]',
          'Mittelberger wrote: “Many parents must sell and trade away their children like so many head of cattle.” Parents and children often lost track of each other for years.[^PV01][^pv1-3]',
        ],
        visual: { kind: 'quote', citationId: 'PV01' },
        checkId: 'pv1-q3',
      },
      {
        id: 'franklin-fears',
        kicker: '1751',
        headline: 'Who counts as English?',
        body: [
          'Not everyone welcomed the newcomers. In the same 1751 essay, Franklin complained about the Germans of Pennsylvania.[^PV12]',
          'He asked: “Why should Pennsylvania, founded by the English, become a Colony of Aliens, who will shortly be so numerous as to Germanize us instead of our Anglifying them.”[^PV12]',
          'Franklin feared that the Germans would never adopt English ways. His words show that some colonists worried about who belonged.[^PV12]',
        ],
        visual: { kind: 'quote', citationId: 'PV12' },
        checkId: 'pv1-q4',
      },
      {
        id: 'georgia',
        kicker: '1732–1750',
        headline: 'Georgia',
        body: [
          'James Oglethorpe, a member of Parliament, had seen the misery of debtors’ prisons. He asked for a new colony where the poor could start over. In 1732 King George II granted it to Oglethorpe and twenty other trustees.[^pv1-5]',
          'The king had his own reason. Georgia would stand as a buffer between South Carolina and Spanish Florida. Parliament paid to send 2,500 settlers, and each man got fifty acres, tools and a year of supplies.[^pv1-5]',
          'The trustees banned alcohol and slavery. Settlers from other colonies ignored the bans, and by 1750 slavery was legal. By the 1750s enslaved people grew rice in Georgia.[^pv1-5][^pv1-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv1-q5',
      },
      {
        id: 'women',
        kicker: '1700s',
        headline: 'Women and the family',
        body: [
          'Colonial women married young and raised large families.[^pv1-2] Under a legal rule called coverture, a married woman lost her political and economic rights to her husband.[^pv1-2]',
          'A few women found room to act. In 1740 a young South Carolinian, Eliza Lucas, ran her father’s three plantations while he was away.[^pv1-6]',
          'She wrote: “I have the business of 3 plantations to transact, which requires much writing and more business and fatigue of other sorts than you can imagine.”[^PV03] Her family owned several plantations.[^pv1-6]',
        ],
        visual: { kind: 'quote', citationId: 'PV03' },
        checkId: 'pv1-q6',
      },
    ],
    debate: {
      question: 'Were the colonies a land of opportunity in the 1700s?',
      agreed: 'The colonial population grew very fast.[^pv1-1]',
      positions: [
        {
          label: 'Yes, for many',
          claim: 'Cheap land let ordinary families rise.',
          evidence: ['Germans and Scots-Irish improved their lot in Pennsylvania.[^pv1-4]', 'Young people could marry early and farm their own land.[^pv1-1]'],
        },
        {
          label: 'Only for some',
          claim: 'Many people had little or no freedom.',
          evidence: ['Poor immigrants were sold into years of service.[^pv1-3]', 'Married women lost their rights, and Georgia turned to slavery.[^pv1-2]'],
        },
      ],
    },
    evidence: ['PV02', 'PV01', 'PV12', 'PV03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Georgia’s charter is granted', date: '1732' },
            { label: 'Eliza Lucas runs three plantations', date: '1740' },
            { label: 'Mittelberger sails to Pennsylvania', date: '1750' },
            { label: 'Franklin’s essay on population', date: '1751' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the colonial population grow so fast?',
          starters: ['Land was', 'Colonists married', 'Immigrants also'],
          checklist: ['Mentions cheap land or early marriage', 'Mentions immigration'],
          model: 'Land was cheap, so colonists married young and had many children. Colonists married earlier than people in Europe. Immigrants also came by the hundreds of thousands.',
        },
        {
          kind: 'explain',
          prompt: 'How did Georgia change from what its founders planned?',
          starters: ['Oglethorpe wanted', 'The trustees banned', 'By 1750'],
          checklist: ['Mentions the ban on slavery', 'Mentions that slavery became legal'],
          model: 'Oglethorpe wanted a fresh start for the poor. The trustees banned slavery and alcohol. By 1750 slavery was legal, and enslaved people soon grew rice there.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV01',
          intro: 'Read this passage from Gottlieb Mittelberger, then answer the questions.',
          questions: [
            {
              id: 'pv1-s1',
              question: 'Mittelberger is describing a labor system most similar to',
              options: ['the encomienda in New Spain', 'indentured servitude', 'the task system on rice farms', 'the fur trade in New France'],
              correctIndex: 1,
              rationale: 'Like indentured servants, these immigrants worked for a set number of years to pay for their passage.',
            },
            {
              id: 'pv1-s2',
              question: 'Which fact most limits Mittelberger’s reliability as a source?',
              options: ['He wrote to warn Germans not to emigrate', 'He never saw the port of Philadelphia himself', 'He wrote in English for British readers', 'He worked as a ship captain in the trade'],
              correctIndex: 0,
              rationale: 'He wrote after returning home to warn others away, so he stressed the worst.',
            },
            {
              id: 'pv1-s3',
              question: 'Why were immigrants willing to accept these terms?',
              options: ['The law forced every German to emigrate', 'They wanted to join the British army', 'They hoped to own land after serving', 'Slavery had been banned in Pennsylvania'],
              correctIndex: 2,
              rationale: 'Pennsylvania offered poor newcomers a hope of owning land once their service ended.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV12',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Franklin’s complaint about German immigrants.', model: 'He feared that the Germans would keep their own language and customs and outnumber the English.' },
            { label: 'b', prompt: 'Briefly explain ONE reason so many Germans settled in Pennsylvania.', model: 'Pennsylvania offered religious freedom and the hope of land to poor newcomers.' },
            { label: 'c', prompt: 'Briefly explain ONE way the colonial population was more diverse than England’s.', model: 'Germans, Scots-Irish and enslaved Africans joined English settlers.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which immigration changed colonial society from 1700 to 1760.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the newcomers changed the colonies.' },
            { label: 'Context', hint: 'Cheap land and a fast-growing population.' },
            { label: 'Evidence one', hint: 'Germans and Scots-Irish in Pennsylvania.' },
            { label: 'Evidence two', hint: 'Servants sold at the dock, and the growth of slavery.' },
            { label: 'Complexity', hint: 'Show what stayed English, such as law and government.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Cheap land, early marriage and immigration made the colonial population grow very fast.[^pv1-1][^pv1-4]',
      'Many newcomers paid for their passage with years of service, and Georgia turned from a refuge for the poor into a slave colony.[^pv1-3][^pv1-5]',
    ],
    keyEvents: [
      { date: '1732', title: 'Georgia', detail: 'Oglethorpe and the trustees receive a charter.' },
      { date: '1740', title: 'Eliza Lucas', detail: 'A young woman runs three plantations.' },
      { date: '1750', title: 'Mittelberger', detail: 'A German sails to Pennsylvania.' },
      { date: '1751', title: 'Franklin’s essay', detail: 'He argues the colonies double every twenty years.' },
    ],
  },
  washington: {
    keyActors: ['Parliament', 'George II', 'James Oglethorpe'],
    strategicObjective: 'Fill the colonies with people who would strengthen the empire.',
    underlyingAssumptions: ['A growing colonial population would add to Britain’s power.[^pv1-1]'],
    internalDebates: ['Whether to welcome non-English immigrants.[^PV12]'],
    homeFrontConstraints: ['Settlers ignored rules such as Georgia’s ban on slavery.[^pv1-5]'],
  },
  hanoi: {
    keyActors: ['German and Scots-Irish immigrants', 'Colonial families', 'Servants sold at the dock'],
    strategicObjective: 'Win land and a better life.',
    underlyingAssumptions: ['Years of service would lead to land of their own.[^pv1-4]'],
    internalDebates: ['Whether to keep old languages and customs or adopt English ones.[^pv1-2]'],
    homeFrontConstraints: ['Debts, contracts and coverture limited what many could do.[^pv1-3][^pv1-2]'],
  },
  causalChain: {
    decision: { actor: 'Georgia’s trustees', action: 'They banned slavery in the new colony.', date: '1730s' },
    assumption: { premise: 'Small farms worked by free settlers could thrive.', blindSpot: 'Settlers who came from South Carolina expected to use enslaved labor.' },
    result: { immediate: 'Settlers from other colonies ignored the ban.', counterAction: 'Slavery was legal throughout the region by 1750.' },
    unintendedConsequence: 'A colony meant for poor whites became a rice colony worked by enslaved people.',
    nextDecision: 'How did slavery shape the colonies in the 1700s?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did slavery shape the colonies?', framing: 'As the colonies grew, so did slavery. The next chapter follows enslaved Africans from the Middle Passage to the rice fields and the cities.' },
  citations: ['PV02', 'PV01', 'PV12', 'PV03', 'pv1-1', 'pv1-2', 'pv1-3', 'pv1-4', 'pv1-5', 'pv1-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
