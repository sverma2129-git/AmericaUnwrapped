import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-independence',
  number: 5,
  timeframe: '1775–1776',
  leadImageId: 'declaration-trumbull',
  title: 'Choosing independence',
  subtitle: 'From a petition to the king to the Declaration',
  summary: 'After fighting began, Congress raised an army and still asked the king for peace. The king called the colonies rebels. In January 1776 Thomas Paine’s Common Sense argued for a republic without a king. On July 4, 1776, Congress approved the Declaration of Independence.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Explain why Congress hoped for peace while preparing for war',
        'Describe the argument of Common Sense',
        'Explain the main ideas of the Declaration',
      ],
      apush: [
        'Explain how Enlightenment ideas shaped the case for independence (Topic 3.4)',
        'Explain why opinion moved toward independence in 1776 (Topic 3.5)',
        'Analyze the limits of the Declaration’s promise of equality (Topic 3.6)',
      ],
    },
    beats: [
      {
        id: 'two-paths',
        kicker: '1775',
        headline: 'War and a petition',
        body: [
          'The Second Continental Congress met in May 1775, after the fighting had begun. It created an army and put George Washington in command.[^rv5-2]',
          'Delegates disagreed. Some from New England wanted bold action. Many from the middle colonies wanted another try at peace.[^rv5-2]',
          'So Congress did both. It backed the army and sent the king the Olive Branch Petition, asking to restore harmony.[^rv5-2]',
        ],
        checkId: 'rv5-q1',
      },
      {
        id: 'bunker-hill',
        kicker: 'June 1775',
        headline: 'Bunker Hill and a king’s answer',
        body: [
          'Militia surrounded Boston. On June 17 the British attacked their position at Breed’s Hill, in the battle named for Bunker Hill.[^rv5-1]',
          'The British took the ground only when the defenders ran out of powder and shot. More than two hundred British soldiers died and eight hundred were wounded.[^rv5-1]',
          'The king did not accept the petition. He declared the colonies in rebellion.[^rv5-1][^rv5-2] In March 1776 Washington’s cannons forced the British out of Boston.[^rv5-1]',
        ],
        checkId: 'rv5-q2',
      },
      {
        id: 'common-sense',
        imageId: 'common-sense-1776',
        kicker: 'January 1776',
        headline: 'Common Sense',
        body: [
          'Thomas Paine, who had come from England in 1774, published a pamphlet called Common Sense.[^rv5-1]',
          'He blamed the king himself and attacked monarchy. He wrote that “there is something very absurd, in supposing a continent to be perpetually governed by an island.”[^RV11]',
          'Paine wrote in plain language for ordinary readers and argued for a republic. The pamphlet spread through all thirteen colonies.[^rv5-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV11' },
        checkId: 'rv5-q3',
      },
      {
        id: 'vote',
        kicker: 'June–July 1776',
        headline: 'The vote',
        body: [
          'In May 1776 Congress told colonies to set up new governments of their own.[^rv5-2]',
          'On June 7 Richard Henry Lee of Virginia moved that the colonies were free and independent states. Delegates went back to their colonies for instructions.[^rv5-2]',
          'On July 2 the motion passed. Twelve delegations voted yes, and New York did not vote. Two days later Congress approved a public declaration.[^rv5-2]',
        ],
        checkId: 'rv5-q4',
      },
      {
        id: 'declaration',
        imageId: 'declaration-trumbull',
        kicker: 'July 4, 1776',
        headline: 'All men are created equal',
        body: [
          'Thomas Jefferson wrote the draft, and Congress changed it.[^rv5-2] It said that “all men are created equal” and have “certain unalienable Rights.”[^RV12]',
          'Governments exist to secure those rights, “deriving their just powers from the consent of the governed.”[^RV13] When a government destroys them, the people may replace it.[^RV13]',
          'Most of the document listed complaints against the king. Congress also sent it to France and Spain, hoping for help.[^rv5-1]',
        ],
        visual: { kind: 'quote', citationId: 'RV12' },
        checkId: 'rv5-q5',
      },
      {
        id: 'limits',
        kicker: '1776',
        headline: 'A promise with limits',
        body: [
          'A passage blaming Britain for the slave trade was cut before approval.[^rv5-2]',
          'Many signers held people in slavery. The new states did not give enslaved people, women or Native nations equal rights.[^RV12]',
          'Still, the words about equality stayed. Later movements would use them to demand the rights they promised.[^rv5-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv5-q6',
      },
    ],
    debate: {
      question: 'Was independence bound to happen by 1775?',
      agreed: 'War began more than a year before independence was declared.[^rv5-2]',
      positions: [
        {
          label: 'Yes',
          claim: 'The fighting and the king’s response left little room for peace.',
          evidence: ['The king declared the colonies in rebellion.[^rv5-1]', 'Congress had already raised an army.[^rv5-2]'],
        },
        {
          label: 'No',
          claim: 'Many delegates still wanted to settle the quarrel.',
          evidence: ['Congress sent the Olive Branch Petition.[^rv5-2]', 'It took until July 1776 to vote.[^rv5-2]'],
        },
      ],
    },
    evidence: ['RV11', 'RV12', 'RV13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Battle of Bunker Hill', date: 'June 1775' },
            { label: 'Common Sense is published', date: 'January 1776' },
            { label: 'Lee moves for independence', date: 'June 1776' },
            { label: 'Congress approves the Declaration', date: 'July 1776' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Common Sense change the argument?',
          starters: ['Before, colonists mostly blamed', 'Paine attacked', 'He argued for'],
          checklist: ['Mentions the king or monarchy', 'Mentions a republic or independence'],
          model: 'Before, colonists mostly blamed Parliament. Paine attacked the king and monarchy itself. He argued for an independent republic.',
        },
        {
          kind: 'explain',
          prompt: 'According to the Declaration, when may people replace a government?',
          starters: ['Governments exist to', 'Their power comes from', 'So when'],
          checklist: ['Mentions rights', 'Mentions consent'],
          model: 'Governments exist to protect rights. Their power comes from the consent of the governed. So when one destroys those rights, the people may replace it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV13',
          intro: 'Read this phrase from the Declaration of Independence, then answer the questions.',
          questions: [
            {
              id: 'rv5-s1',
              question: 'The idea in the phrase comes most directly from',
              options: ['the teaching that kings rule by divine right', 'Enlightenment ideas about government by agreement', 'the mercantile theory of colonial trade', 'the revival preaching of the 1730s alone'],
              correctIndex: 1,
              rationale: 'Thinkers such as John Locke held that government rests on the agreement of the governed.',
            },
            {
              id: 'rv5-s2',
              question: 'Which earlier colonial demand fits the phrase best?',
              options: ['no taxes without consent', 'no settlement in the West', 'no paper money in trade', 'no troops in the frontier forts'],
              correctIndex: 0,
              rationale: 'Colonists had argued since 1765 that only their representatives could tax them.',
            },
            {
              id: 'rv5-s3',
              question: 'Which fact shows a limit of the idea in 1776?',
              options: ['Congress sent copies to France', 'The pamphlets were widely read', 'Many people had no voice in government', 'The vote was taken in summer'],
              correctIndex: 2,
              rationale: 'Voting was limited, and enslaved people, women and Native nations were left out.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV11',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Paine’s argument.', model: 'He argued that an island should not rule a continent forever, so America should separate.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the pamphlet reached so many people.', model: 'Paine wrote in simple, direct language for ordinary readers.' },
            { label: 'c', prompt: 'Briefly explain ONE event after January 1776 that moved toward independence.', model: 'In May Congress told colonies to set up new governments, and in July it voted for independence.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which ideas, rather than events, led the colonies to declare independence.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh ideas against events.' },
            { label: 'Context', hint: 'The quarrel since 1763.' },
            { label: 'Ideas', hint: 'Republicanism, consent and Common Sense.' },
            { label: 'Events', hint: 'War, Bunker Hill and the king’s response.' },
            { label: 'Complexity', hint: 'Show how events made the ideas persuasive.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Congress tried to make peace while it made war, but the king treated the colonists as rebels.[^rv5-2]',
      'Common Sense moved opinion, and Congress declared independence in July 1776.[^rv5-1][^rv5-2]',
    ],
    keyEvents: [
      { date: 'May 1775', title: 'Second Congress', detail: 'Washington takes command.' },
      { date: 'June 1775', title: 'Bunker Hill', detail: 'The British win at a high cost.' },
      { date: 'January 1776', title: 'Common Sense', detail: 'Paine argues for a republic.' },
      { date: 'July 1776', title: 'Declaration', detail: 'Congress declares independence.' },
    ],
  },
  washington: {
    keyActors: ['George III', 'Parliament', 'British commanders'],
    strategicObjective: 'Put down the rebellion.',
    underlyingAssumptions: ['The resistance was aimed at independence.[^rv5-2]'],
    internalDebates: ['The king dismissed the colonists’ petition.[^rv5-2]'],
    homeFrontConstraints: ['Bunker Hill showed that victory would be costly.[^rv5-1]'],
  },
  hanoi: {
    keyActors: ['The Continental Congress', 'Thomas Paine', 'Thomas Jefferson'],
    strategicObjective: 'Defend colonial rights, and then win independence.',
    underlyingAssumptions: ['Government rests on consent.[^RV13]'],
    internalDebates: ['Whether to reconcile or to separate.[^rv5-2]'],
    homeFrontConstraints: ['Some delegations needed new instructions before voting.[^rv5-2]'],
  },
  causalChain: {
    decision: { actor: 'George III', action: 'He declared the colonies in rebellion.', date: 'August 1775' },
    assumption: { premise: 'Firmness would end the rising.', blindSpot: 'It weakened those who wanted to make peace.' },
    result: { immediate: 'Hopes for reconciliation faded.', counterAction: 'Congress voted for independence.' },
    unintendedConsequence: 'A quarrel about rights became a war to found a new nation.',
    nextDecision: 'Could the new states win the war?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the Americans win?', framing: 'Declaring independence was one thing. Winning it was another. The next chapter follows the war.' },
  citations: ['RV11', 'RV12', 'RV13', 'rv5-1', 'rv5-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
