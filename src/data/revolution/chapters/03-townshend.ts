import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-townshend',
  number: 3,
  timeframe: '1767–1773',
  leadImageId: 'bloody-massacre-1770',
  title: 'Duties, soldiers and the Boston Massacre',
  subtitle: 'Boycotts, troops in the streets and new ways to organize',
  summary: 'In 1767 Parliament put duties on goods the colonies imported. Colonists boycotted them, and women spun their own cloth. Britain sent troops to Boston, and in 1770 soldiers killed five people. Parliament dropped every duty except the one on tea. Colonists then built committees to keep each other informed.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Describe the Townshend duties and the response',
        'Explain what happened in the Boston Massacre',
        'Explain what committees of correspondence did',
      ],
      apush: [
        'Explain how colonists’ ideas about power shaped resistance (Topic 3.4)',
        'Explain how resistance grew more organized (Topic 3.3)',
        'Analyze a piece of propaganda from 1770 (Topic 3.3)',
      ],
    },
    beats: [
      {
        id: 'duties',
        kicker: '1767',
        headline: 'A new set of duties',
        body: [
          'In 1767 Parliament passed the Townshend Acts. They put duties on paper, paint, lead, tea and glass.[^rv3-1]',
          'The money would pay royal governors and judges.[^rv3-1] Colonial assemblies had paid those salaries, and that had given them power over the officials.[^rv3-2]',
          'The acts also added customs officers in Boston and more courts without juries.[^rv3-1]',
        ],
        checkId: 'rv3-q1',
      },
      {
        id: 'ideas',
        kicker: '1767–1768',
        headline: 'A tax by another name',
        body: [
          'John Dickinson wrote a set of letters in the voice of a farmer.[^rv3-1] He accepted duties that guided trade. He did not accept duties meant to raise money.[^RV07]',
          'He wrote that such duties “are as much taxes upon us, as those imposed by the Stamp Act.”[^RV07]',
          'Many colonists shared ideas called republicanism. Power corrupts, they believed. So citizens had to stay alert and put the public good first.[^rv3-2]',
        ],
        visual: { kind: 'quote', citationId: 'RV07' },
        checkId: 'rv3-q2',
      },
      {
        id: 'homespun',
        kicker: '1768–1769',
        headline: 'Homespun and boycotts',
        body: [
          'Colonists boycotted British goods again. People signed lists promising not to buy, and committees watched for anyone who broke the promise.[^rv3-2]',
          'Women were central. They signed the lists, joined spinning clubs and wore homespun cloth.[^rv3-2]',
          'Wearing plain cloth became a public sign of loyalty to the cause. Ordinary people who could not vote now had a political role.[^rv3-2]',
        ],
        checkId: 'rv3-q3',
      },
      {
        id: 'massacre',
        imageId: 'bloody-massacre-1770',
        kicker: 'March 5, 1770',
        headline: 'Blood on King Street',
        body: [
          'In 1768 Britain sent 4,000 troops to Boston. Off-duty soldiers took part-time jobs, which angered local workers.[^rv3-1]',
          'On March 5, 1770, a crowd taunted soldiers, and the soldiers fired. Five people died. The first was Crispus Attucks, a dockworker of Wampanoag and African descent.[^rv3-1]',
          'Paul Revere’s engraving showed soldiers firing on a peaceful crowd. It did not show the event as it happened, but it spread anger across the colonies.[^rv3-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv3-q4',
      },
      {
        id: 'trial',
        kicker: '1770',
        headline: 'A lawyer for the soldiers',
        body: [
          'The soldiers stood trial in Boston. John Adams, who opposed British policy, agreed to defend them.[^rv3-1]',
          'Adams told the jury: “Facts are stubborn things; and whatever may be our wishes, our inclinations, or the dictates of our passions, they cannot alter the state of facts and evidence.”[^RV08]',
          'Six soldiers were acquitted. Two were convicted of manslaughter.[^rv3-1] That same year Parliament dropped every duty except the one on tea.[^rv3-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV08' },
        checkId: 'rv3-q5',
      },
      {
        id: 'committees',
        kicker: '1772',
        headline: 'Staying in touch',
        body: [
          'Calm did not last. In 1772 Rhode Islanders burned the British customs ship Gaspée. A royal commission could send suspects to Britain for trial.[^rv3-3]',
          'In Boston, Samuel Adams and others revived a committee of correspondence.[^rv3-3] Its job was to share news and arguments.',
          'Other towns and colonies formed committees too.[^rv3-3] Together with newspapers, they helped colonists feel part of one political community.[^rv3-2]',
        ],
        checkId: 'rv3-q6',
      },
    ],
    debate: {
      question: 'Was the Boston Massacre a massacre?',
      agreed: 'Soldiers fired and five people died.[^rv3-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'Armed soldiers killed civilians in the street.',
          evidence: ['Five Bostonians died.[^rv3-1]', 'Two soldiers were convicted of manslaughter.[^rv3-1]'],
        },
        {
          label: 'The name misleads',
          claim: 'The soldiers faced an angry crowd.',
          evidence: ['A jury acquitted six soldiers.[^rv3-1]', 'Revere’s picture was propaganda.[^rv3-2]'],
        },
      ],
    },
    evidence: ['RV07', 'RV08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Parliament passes the Townshend Acts', date: '1767' },
            { label: 'Troops arrive in Boston', date: '1768' },
            { label: 'Soldiers fire on King Street', date: 'March 1770' },
            { label: 'Colonists burn the Gaspée', date: '1772' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did colonists object to the Townshend duties?',
          starters: ['The duties were meant', 'The money would', 'Dickinson argued'],
          checklist: ['Mentions raising money', 'Mentions salaries or assemblies'],
          model: 'The duties were meant to raise money. The money would pay governors and judges, so assemblies lost control. Dickinson argued that they were taxes.',
        },
        {
          kind: 'explain',
          prompt: 'How did women take part in resistance?',
          starters: ['Women signed', 'They also', 'This mattered because'],
          checklist: ['Mentions the boycott', 'Mentions spinning or homespun'],
          model: 'Women signed promises not to buy British goods. They also spun cloth at home. This mattered because a boycott only works if households join it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV07',
          intro: 'Read this passage from John Dickinson, then answer the questions.',
          questions: [
            {
              id: 'rv3-s1',
              question: 'Dickinson’s main point is that',
              options: ['all trade between Britain and the colonies should end', 'a duty meant to raise money is a tax', 'the Stamp Act was lawful but unwise', 'colonists should pay no duty of any kind'],
              correctIndex: 1,
              rationale: 'He judged the duty by its purpose, which was revenue.',
            },
            {
              id: 'rv3-s2',
              question: 'Which power would Dickinson most likely accept from Parliament?',
              options: ['regulating the trade of the empire', 'paying colonial judges from duties', 'trying colonists without juries', 'taxing printed paper'],
              correctIndex: 0,
              rationale: 'He accepted duties laid to regulate commerce.',
            },
            {
              id: 'rv3-s3',
              question: 'Dickinson’s argument continued the reasoning of',
              options: ['the Proclamation of 1763', 'the Declaratory Act', 'the Stamp Act Congress', 'the lawyers for the crown'],
              correctIndex: 2,
              rationale: 'The Congress had said taxes required consent.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV08',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Adams asked the jury to do.', model: 'He asked them to decide by the facts and the law, not by their feelings.' },
            { label: 'b', prompt: 'Briefly explain ONE reason feelings ran high at the trial.', model: 'Troops had occupied Boston since 1768, and five people had been killed.' },
            { label: 'c', prompt: 'Briefly explain ONE way the event was used to build opposition to Britain.', model: 'Revere’s engraving showed a peaceful crowd being shot and was reprinted across the colonies.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which colonial resistance changed between 1765 and 1773.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the methods changed.' },
            { label: 'Context', hint: 'The Stamp Act crisis.' },
            { label: 'Continuity', hint: 'Boycotts, crowds and arguments about consent.' },
            { label: 'Change', hint: 'Signed lists, women’s roles and committees of correspondence.' },
            { label: 'Complexity', hint: 'Show that calm and loyalty returned for a time after 1770.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The Townshend duties set off a wider and better organized boycott, and troops in Boston led to deadly violence.[^rv3-1][^rv3-2]',
      'Parliament kept only the tea duty, while colonists built committees that linked towns and colonies.[^rv3-1][^rv3-3]',
    ],
    keyEvents: [
      { date: '1767', title: 'Townshend Acts', detail: 'New duties on imported goods.' },
      { date: '1768', title: 'Troops in Boston', detail: 'Britain sends 4,000 soldiers.' },
      { date: '1770', title: 'Boston Massacre', detail: 'Five people die on King Street.' },
      { date: '1772', title: 'Gaspée', detail: 'Rhode Islanders burn a customs ship.' },
    ],
  },
  washington: {
    keyActors: ['Parliament', 'Lord North', 'British troops'],
    strategicObjective: 'Collect revenue and enforce the law.',
    underlyingAssumptions: ['Duties on trade would be easier to accept than direct taxes.[^rv3-2]'],
    internalDebates: ['Whether to keep the duties or give them up.[^rv3-2]'],
    homeFrontConstraints: ['Boycotts cut into British sales.[^rv3-1]'],
  },
  hanoi: {
    keyActors: ['John Dickinson', 'Samuel Adams', 'Women who joined the boycott'],
    strategicObjective: 'Stop taxation without consent.',
    underlyingAssumptions: ['Unchecked power would grow into tyranny.[^rv3-2]'],
    internalDebates: ['How long to keep the boycott after most duties were gone.[^rv3-2]'],
    homeFrontConstraints: ['Soldiers occupied Boston.[^rv3-1]'],
  },
  causalChain: {
    decision: { actor: 'Britain', action: 'It sent troops to Boston.', date: '1768' },
    assumption: { premise: 'Soldiers would restore order and help collect duties.', blindSpot: 'Daily friction made violence more likely.' },
    result: { immediate: 'Soldiers fired and five people died.', counterAction: 'Colonists spread the news and Revere’s picture.' },
    unintendedConsequence: 'The army became a symbol of British tyranny.',
    nextDecision: 'What would Britain do about tea?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Why did a tax on tea lead to war?', framing: 'One duty was left. The next chapter follows the tea into Boston Harbor and the troops to Lexington.' },
  citations: ['RV07', 'RV08', 'rv3-1', 'rv3-2', 'rv3-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
