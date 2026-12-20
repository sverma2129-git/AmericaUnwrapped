import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-war',
  number: 6,
  timeframe: '1776–1783',
  leadImageId: 'washington-delaware',
  title: 'Winning the war',
  subtitle: 'Survival, a French alliance and Yorktown',
  summary: 'Britain had the larger army, and Washington lost New York. He kept his army alive and struck when he could. Victory at Saratoga in 1777 brought France into the war. The fighting then moved south. In 1781 French and American forces trapped a British army at Yorktown, and in 1783 Britain accepted independence.',
  layout: 'layered',
  sideLabels: ['Britain', 'The Patriots'],
  story: {
    objectives: {
      ah1: [
        'Explain how Washington kept his army fighting',
        'Explain why Saratoga mattered',
        'Describe how the war ended',
      ],
      apush: [
        'Explain why the Patriots could win against a stronger army (Topic 3.5)',
        'Explain the role of foreign allies (Topic 3.5)',
        'Describe the terms of the Treaty of Paris (Topic 3.5)',
      ],
    },
    beats: [
      {
        id: 'new-york',
        kicker: '1776',
        headline: 'Losing New York',
        body: [
          'In 1776 Britain sent the largest expedition in its history, with thousands of German soldiers called Hessians.[^rv6-3]',
          'General William Howe beat Washington on Long Island and took New York City.[^rv6-1]',
          'Washington learned a hard lesson. His army could not win head-on battles with British regulars. If he kept it alive, the war would go on.[^rv6-3]',
        ],
        checkId: 'rv6-q1',
      },
      {
        id: 'trenton',
        imageId: 'washington-delaware',
        kicker: 'December 1776',
        headline: 'Across the Delaware',
        body: [
          'By December the army had retreated and morale was low. Paine wrote: “These are the times that try men’s souls.”[^RV14]',
          'Washington struck back. He crossed the Delaware River and surprised the Hessians at Trenton, capturing more than nine hundred.[^rv6-1]',
          'Days later he won again at Princeton. The two victories raised spirits after the disasters in New York.[^rv6-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV14' },
        checkId: 'rv6-q2',
      },
      {
        id: 'saratoga',
        imageId: 'burgoyne-surrender',
        kicker: 'October 1777',
        headline: 'Saratoga',
        body: [
          'Britain planned to cut New England off from the other colonies. But Howe went to take Philadelphia instead of joining General Burgoyne.[^rv6-1][^rv6-3]',
          'Surrounded in New York, Burgoyne surrendered his army at Saratoga on October 17, 1777.[^rv6-1]',
          'This was the turning point. France now agreed to an alliance with the Americans, sending money, gunpowder, troops and ships.[^rv6-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv6-q3',
      },
      {
        id: 'valley-forge',
        kicker: '1777–1778',
        headline: 'Valley Forge',
        body: [
          'The British held Philadelphia while Washington’s army wintered at Valley Forge.[^rv6-1]',
          'Washington wrote: “For some days past, there has been little less than a famine in camp.”[^RV15] About 2,500 soldiers died, and many others deserted.[^rv6-1]',
          'A Prussian officer, Friedrich von Steuben, drilled the survivors. The army came out of the winter better trained.[^rv6-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV15' },
        checkId: 'rv6-q4',
      },
      {
        id: 'south',
        kicker: '1778–1781',
        headline: 'The war moves south',
        body: [
          'Britain turned to the South, hoping for help from Loyalists. It took Savannah and then Charleston, where a whole American army surrendered.[^rv6-2]',
          'Fighting between Patriots and Loyalists became a bitter civil war.[^rv6-3]',
          'General Nathanael Greene took command and divided his forces. His army did not need to win every battle, only to stay in the field and wear the British down.[^rv6-2]',
        ],
        checkId: 'rv6-q5',
      },
      {
        id: 'yorktown',
        imageId: 'cornwallis-surrender',
        kicker: '1781–1783',
        headline: 'Yorktown and peace',
        body: [
          'In 1781 American and French troops surrounded General Cornwallis at Yorktown. A French fleet blocked escape by sea, and he surrendered on October 19.[^rv6-2]',
          'Britain was also fighting France and Spain, and support for the war had faded.[^rv6-3]',
          'The Treaty of Paris of 1783 recognized the states “to be free sovereign and independent states.”[^RV16] The new nation reached west to the Mississippi River.[^rv6-2]',
        ],
        visual: { kind: 'quote', citationId: 'RV16' },
        checkId: 'rv6-q6',
      },
    ],
    debate: {
      question: 'Why did the Americans win?',
      agreed: 'The army survived long enough for Britain to lose the will to fight.[^rv6-3]',
      positions: [
        {
          label: 'American endurance',
          claim: 'Washington and Greene kept their armies alive.',
          evidence: ['Washington avoided risking his whole army.[^rv6-3]', 'Greene wore down the British in the South.[^rv6-2]'],
        },
        {
          label: 'Foreign help',
          claim: 'France made victory possible.',
          evidence: ['French money and troops arrived after Saratoga.[^rv6-1]', 'A French fleet trapped Cornwallis.[^rv6-2]'],
        },
      ],
    },
    evidence: ['RV14', 'RV15', 'RV16'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Washington wins at Trenton', date: 'December 1776' },
            { label: 'Burgoyne surrenders at Saratoga', date: 'October 1777' },
            { label: 'Charleston falls to the British', date: '1780' },
            { label: 'Cornwallis surrenders at Yorktown', date: 'October 1781' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was Saratoga a turning point?',
          starters: ['At Saratoga', 'This led France', 'France then'],
          checklist: ['Mentions the surrender', 'Mentions French help'],
          model: 'At Saratoga a whole British army surrendered. This convinced France to make an alliance. France then sent money, troops and ships.',
        },
        {
          kind: 'explain',
          prompt: 'How could an army that lost many battles still win?',
          starters: ['Washington avoided', 'As long as', 'Britain found'],
          checklist: ['Mentions keeping the army alive', 'Mentions British cost or fading support'],
          model: 'Washington avoided risking his whole army. As long as it existed, the war went on. Britain found the war too costly, and support faded.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV14',
          intro: 'Read this passage from Thomas Paine, then answer the questions.',
          questions: [
            {
              id: 'rv6-s1',
              question: 'Paine wrote these words mainly to',
              options: ['report the number of soldiers lost in New York', 'keep Americans loyal to the cause', 'ask Britain for terms of peace', 'argue that the colonies should stay in the empire'],
              correctIndex: 1,
              rationale: 'He praised those who would stand firm in a hard season.',
            },
            {
              id: 'rv6-s2',
              question: 'The passage reflects which situation in late 1776?',
              options: ['defeats and retreat', 'a new French alliance', 'a victory at Yorktown', 'peace talks in Paris'],
              correctIndex: 0,
              rationale: 'The army had lost New York and was retreating.',
            },
            {
              id: 'rv6-s3',
              question: 'Which event soon afterward helped answer the worry?',
              options: ['the fall of Charleston', 'the winter at Valley Forge', 'the victory at Trenton', 'the loss of Philadelphia'],
              correctIndex: 2,
              rationale: 'The surprise victory raised morale.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV15',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the problem Washington reported.', model: 'The soldiers at Valley Forge did not have enough food.' },
            { label: 'b', prompt: 'Briefly explain ONE reason supplying the army was so hard.', model: 'Paper money lost value quickly, so it bought little.' },
            { label: 'c', prompt: 'Briefly explain ONE development that strengthened the army after this winter.', model: 'Von Steuben drilled the troops, and the French alliance brought help.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which French help decided the outcome of the war.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the alliance mattered.' },
            { label: 'Context', hint: 'Britain’s larger army and early victories.' },
            { label: 'French help', hint: 'Money, troops and the fleet at Yorktown.' },
            { label: 'American effort', hint: 'Trenton, Saratoga and Greene’s campaign.' },
            { label: 'Complexity', hint: 'Show how Britain’s wider war also mattered.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'After early defeats the Continental Army survived, and victory at Saratoga brought France into the war.[^rv6-1]',
      'A French and American force trapped Cornwallis at Yorktown, and the 1783 treaty recognized independence.[^rv6-2]',
    ],
    keyEvents: [
      { date: '1776', title: 'Trenton', detail: 'Washington surprises the Hessians.' },
      { date: '1777', title: 'Saratoga', detail: 'Burgoyne surrenders.' },
      { date: '1781', title: 'Yorktown', detail: 'Cornwallis surrenders.' },
      { date: '1783', title: 'Treaty of Paris', detail: 'Britain recognizes independence.' },
    ],
  },
  washington: {
    keyActors: ['William Howe', 'John Burgoyne', 'Charles Cornwallis'],
    strategicObjective: 'Take key cities, split the colonies and rally Loyalists.',
    underlyingAssumptions: ['Loyalists in the South would help hold the ground.[^rv6-2]'],
    internalDebates: ['Commanders followed competing plans in 1777.[^rv6-1]'],
    homeFrontConstraints: ['Public support for the war faded by 1781.[^rv6-3]'],
  },
  hanoi: {
    keyActors: ['George Washington', 'Nathanael Greene', 'French allies'],
    strategicObjective: 'Keep an army in the field until Britain gave up.',
    underlyingAssumptions: ['Survival mattered more than holding cities.[^rv6-3]'],
    internalDebates: ['Some in Congress wanted to replace Washington.[^rv6-1]'],
    homeFrontConstraints: ['Food, supplies and soldiers were often short.[^rv6-1]'],
  },
  causalChain: {
    decision: { actor: 'General Howe', action: 'He went to take Philadelphia instead of meeting Burgoyne.', date: '1777' },
    assumption: { premise: 'Capturing the capital would weaken the rebellion.', blindSpot: 'It left the northern army without support.' },
    result: { immediate: 'Burgoyne surrendered at Saratoga.', counterAction: 'France agreed to an alliance.' },
    unintendedConsequence: 'A colonial rebellion became a world war for Britain.',
    nextDecision: 'What did the Revolution mean for people at home?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who gained and who lost?', framing: 'The war changed lives far from the battlefields. The last chapter looks at Loyalists, enslaved people, Native nations and women.' },
  citations: ['RV14', 'RV15', 'RV16', 'rv6-1', 'rv6-2', 'rv6-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
