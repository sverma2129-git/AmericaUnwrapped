import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-society',
  number: 7,
  timeframe: '1775–1783',
  leadImageId: 'deverger-soldiers',
  title: 'War and society',
  subtitle: 'Loyalists, enslaved people, Native nations and women',
  summary: 'The Revolution was also a civil war. Loyalists lost land and many left the country. Thousands of enslaved people escaped to the British, while some Black men fought for the Patriots. Native nations faced hard choices and lost ground after the war. Women kept farms and businesses going, but gained few legal rights.',
  layout: 'layered',
  sideLabels: ['Patriots', 'Others in the war'],
  story: {
    objectives: {
      ah1: [
        'Describe who the Loyalists were and what happened to them',
        'Explain the choices enslaved people faced',
        'Describe how the war affected Native nations and women',
      ],
      apush: [
        'Explain how the Revolution affected different groups (Topic 3.6)',
        'Explain how revolutionary ideals were applied unevenly (Topic 3.6)',
        'Explain the war’s effects on Native nations (Topic 3.6)',
      ],
    },
    beats: [
      {
        id: 'loyalists',
        kicker: '1775–1783',
        headline: 'Loyalists',
        body: [
          'Perhaps a fifth to nearly a third of colonists stayed loyal to Britain. Even Benjamin Franklin’s son William, a royal governor, took the king’s side.[^rv7-1]',
          'States seized Loyalist property and demanded oaths of loyalty.[^rv7-1]',
          'As many as 100,000 people left the new nation. Many went to Canada.[^rv7-1]',
        ],
        checkId: 'rv7-q1',
      },
      {
        id: 'dunmore',
        kicker: 'November 1775',
        headline: 'An offer of freedom',
        body: [
          'Virginia’s royal governor, Lord Dunmore, made a bold offer. He declared free all rebels’ servants and enslaved people who were “able and willing to bear Arms” for the king.[^RV17]',
          'His aim was to weaken the rebellion, not to end slavery.[^rv7-3] The offer alarmed slaveholders and pushed some of them toward independence.[^rv7-2]',
          'Thousands of enslaved people escaped to the British during the war, including people held by Washington and Jefferson.[^rv7-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV17' },
        checkId: 'rv7-q2',
      },
      {
        id: 'black-soldiers',
        imageId: 'deverger-soldiers',
        kicker: '1775–1783',
        headline: 'Black soldiers and freedom',
        body: [
          'Black men also fought for the Patriots. Washington resisted at first and then allowed them to serve.[^rv7-3]',
          'For those with the British, peace brought fear. Boston King wrote that it brought joy to all parties “except us, who had escaped from slavery and taken refuge in the English army.”[^RV18]',
          'British commanders took thousands of freed people away with them.[^rv7-3] In the North, most new states soon began to end slavery slowly.[^rv7-3]',
        ],
        visual: { kind: 'quote', citationId: 'RV18' },
        checkId: 'rv7-q3',
      },
      {
        id: 'native',
        imageId: 'brant-stuart',
        kicker: '1775–1783',
        headline: 'Native nations choose',
        body: [
          'In 1775 the Oneida told New England they would stay neutral and asked that other Native people not be drawn in.[^RV20]',
          'Many nations, including the Creek, Cherokee and many Iroquois, sided with Britain, hoping to hold back settlers. The Mohawk leader Joseph Brant fought for the king.[^rv7-3][^rv7-1]',
          'Britain did not keep its promises to protect their land. The American victory opened the way for expansion westward.[^rv7-1][^rv7-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv7-q4',
      },
      {
        id: 'women',
        imageId: 'edenton-ladies',
        kicker: '1774–1783',
        headline: 'Women and the war',
        body: [
          'Women ran farms and shops, made cloth and nursed soldiers. Some followed the army as cooks and washerwomen.[^rv7-1][^rv7-3]',
          'Abigail Adams wrote to her husband John in 1776: “I desire you would Remember the Ladies.”[^RV19] He treated it as a joke.[^RV19]',
          'Women did not gain equal rights. Still, the idea that mothers should raise good citizens gave a new reason to educate women.[^rv7-3]',
        ],
        visual: { kind: 'quote', citationId: 'RV19' },
        checkId: 'rv7-q5',
      },
      {
        id: 'money',
        kicker: '1775–1781',
        headline: 'Paying for war',
        body: [
          'Congress and the states printed paper money to pay for the war. It lost value fast.[^rv7-1]',
          'By 1781 it took 146 Continental dollars to equal one dollar in gold.[^rv7-1]',
          'War debt and weak money weighed on the economy. The new nation would have to rebuild after the war.[^rv7-3]',
        ],
        checkId: 'rv7-q6',
      },
    ],
    debate: {
      question: 'How revolutionary was the American Revolution?',
      agreed: 'The war replaced royal government in thirteen colonies.[^rv7-3]',
      positions: [
        {
          label: 'Deeply',
          claim: 'It opened new questions about equality.',
          evidence: ['Northern states began to end slavery.[^rv7-3]', 'Abigail Adams asked for women to be remembered.[^RV19]'],
        },
        {
          label: 'With sharp limits',
          claim: 'Many people gained little or lost much.',
          evidence: ['Some owners in the Lower South took back offers of freedom.[^rv7-3]', 'Native nations lost land and protection.[^rv7-1]'],
        },
      ],
    },
    evidence: ['RV17', 'RV18', 'RV20', 'RV19'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Oneida declare neutrality', date: 'June 1775' },
            { label: 'Dunmore offers freedom', date: 'November 1775' },
            { label: 'Abigail Adams writes to John', date: 'March 1776' },
            { label: 'British ships carry Black Loyalists away', date: '1783' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did thousands of enslaved people join the British?',
          starters: ['The British offered', 'Many enslaved people', 'For them'],
          checklist: ['Mentions the offer of freedom', 'Mentions escape from slavery'],
          model: 'The British offered freedom to those who left rebel owners. Many enslaved people saw a real chance to escape. For them, the British side could mean liberty.',
        },
        {
          kind: 'explain',
          prompt: 'Why did many Native nations side with Britain?',
          starters: ['Settlers wanted', 'Britain had', 'So many nations'],
          checklist: ['Mentions settlers and land', 'Mentions Britain as a check'],
          model: 'Settlers wanted Native land. Britain had tried to hold them back with a western line. So many nations saw Britain as the safer side.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV19',
          intro: 'Read this passage from Abigail Adams’s letter, then answer the questions.',
          questions: [
            {
              id: 'rv7-s1',
              question: 'Adams wrote as she did because',
              options: ['women had just won the right to vote', 'new laws might soon be written', 'she opposed independence itself', 'her husband had asked for her draft'],
              correctIndex: 1,
              rationale: 'She expected independence to require a new code of laws.',
            },
            {
              id: 'rv7-s2',
              question: 'Her request drew most directly on which revolutionary idea?',
              options: ['protection from unchecked power', 'loyalty to the crown', 'the right to western land', 'freedom of the seas for trade'],
              correctIndex: 0,
              rationale: 'Patriots warned against unlimited power, and she applied the warning to husbands.',
            },
            {
              id: 'rv7-s3',
              question: 'What happened to the legal position of married women then?',
              options: ['They gained full property rights', 'They could vote in every state', 'It did not change much', 'Congress passed a law to protect them'],
              correctIndex: 2,
              rationale: 'John Adams dismissed the request, and women did not gain civic equality.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV18',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe how peace felt to King and others like him.', model: 'Peace brought fear, because they thought they might be returned to their owners.' },
            { label: 'b', prompt: 'Briefly explain ONE reason enslaved people joined the British.', model: 'The British offered freedom to enslaved people who fled rebel owners.' },
            { label: 'c', prompt: 'Briefly explain ONE way British commanders acted in 1783.', model: 'They took thousands of freed people to Canada, the Caribbean or Britain.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the American Revolution expanded liberty.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say whose liberty grew and whose did not.' },
            { label: 'Context', hint: 'The ideals of the Declaration.' },
            { label: 'Change', hint: 'Northern emancipation and new roles for women.' },
            { label: 'Continuity', hint: 'Southern slavery, unequal rights for women and Native loss.' },
            { label: 'Complexity', hint: 'Show that the British side offered freedom to some.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The war divided communities, and Loyalists, enslaved people and Native nations often saw Britain as the better choice.[^rv7-1][^rv7-3]',
      'Some northern states began to end slavery and women took on new work, but equality remained limited.[^rv7-3]',
    ],
    keyEvents: [
      { date: '1775', title: 'Oneida neutrality', detail: 'The Oneida try to stay out of the war.' },
      { date: '1775', title: 'Dunmore’s offer', detail: 'Freedom for those who fight for the king.' },
      { date: '1776', title: 'Remember the Ladies', detail: 'Abigail Adams writes to John.' },
      { date: '1783', title: 'Loyalists leave', detail: 'Many depart for Canada and elsewhere.' },
    ],
  },
  washington: {
    keyActors: ['The new state governments', 'Washington', 'Slaveholders'],
    strategicObjective: 'Win the war and hold communities to the Patriot side.',
    underlyingAssumptions: ['Liberty did not have to extend to everyone.[^RV12]'],
    internalDebates: ['Whether Black men should serve in the army.[^rv7-3]'],
    homeFrontConstraints: ['Paper money lost value fast.[^rv7-1]'],
  },
  hanoi: {
    keyActors: ['Loyalists', 'Enslaved people', 'Native nations and women'],
    strategicObjective: 'Protect their homes, freedom and land.',
    underlyingAssumptions: ['The war could be used to gain freedom or hold off settlers.[^rv7-3]'],
    internalDebates: ['Native nations had to choose a side or stay neutral.[^RV20]'],
    homeFrontConstraints: ['Defeat or a broken promise could cost them everything.[^rv7-1]'],
  },
  causalChain: {
    decision: { actor: 'Lord Dunmore', action: 'He offered freedom to those held by rebels.', date: 'November 1775' },
    assumption: { premise: 'The offer would weaken the rebellion.', blindSpot: 'It also alarmed slaveholders and hardened their support for the rebellion.' },
    result: { immediate: 'Enslaved people fled to the British.', counterAction: 'Slaveholders grew more committed to the Patriot side.' },
    unintendedConsequence: 'The war became a chance to escape slavery.',
    nextDecision: 'How would the new states govern themselves?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How would the new nation govern itself?', framing: 'Independence was won. The states now had to write constitutions and make a union that worked.' },
  citations: ['RV17', 'RV18', 'RV19', 'RV20', 'RV12', 'rv7-1', 'rv7-2', 'rv7-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
