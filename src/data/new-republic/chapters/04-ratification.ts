import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-ratification',
  number: 4,
  timeframe: '1787–1791',
  leadImageId: 'madison-vanderlyn',
  title: 'The fight over ratification',
  subtitle: 'Federalists, Antifederalists and the Bill of Rights',
  summary: 'The Constitution needed the approval of nine state conventions. Antifederalists feared a distant government that could crush liberty. Federalists argued that a large republic could protect it. The Constitution took effect in 1788, and a Bill of Rights was added in 1791.',
  layout: 'layered',
  sideLabels: ['Federalists', 'Antifederalists'],
  story: {
    objectives: {
      ah1: [
        'Describe the two sides in the ratification fight',
        'Explain Madison’s argument for a large republic',
        'Explain why the Bill of Rights was added',
      ],
      apush: [
        'Explain arguments for and against ratification (Topic 3.8)',
        'Explain how the Federalist essays defended the plan (Topic 3.9)',
        'Explain the purpose of the Bill of Rights (Topic 3.9)',
      ],
    },
    beats: [
      {
        id: 'nine',
        kicker: 'September 1787',
        headline: 'Nine states needed',
        body: [
          'The convention finished its draft in September 1787. The framers did not ask state legislatures to approve it, since those bodies stood to lose power. Instead each state would elect a special convention, and the Constitution would take effect once nine of the thirteen had agreed. This also set aside the rule that changes to the Articles needed every state.[^nr4-1]',
          'Success was far from certain. When the plan became public, most people who had an opinion opposed it. Its supporters took the name Federalists, which suggested a sharing of power between nation and states. Their critics were called Antifederalists. Both sides wrote essays, gave speeches and fought for seats in the conventions.[^nr4-1]',
        ],
        checkId: 'nr4-q1',
      },
      {
        id: 'brutus',
        kicker: 'October 1787',
        headline: 'Too large to be free',
        body: [
          'One of the sharpest critics wrote under the name Brutus. Following a common belief of the age, he held that a republic could survive only in a small country where citizens were much alike. He warned that “a free republic cannot succeed over a country of such immense extent.”[^NR11]',
          'Other Antifederalists shared the fear. They believed the new government would swallow the powers of the states and resemble the distant rule they had just thrown off. A small number of representatives would likely be wealthy men who did not know ordinary people’s lives. Above all, the draft had no bill of rights to protect speech, religion or trial by jury.[^nr4-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR11' },
        checkId: 'nr4-q2',
      },
      {
        id: 'federalist',
        kicker: '1787–1788',
        headline: 'Madison turns the argument',
        body: [
          'John Jay, Alexander Hamilton and James Madison defended the plan in a series of newspaper essays later collected as The Federalist Papers. They argued that the Confederation was too weak to protect either liberty or property and that a stronger union was the remedy.[^nr4-1]',
          'In the tenth essay Madison turned the argument about size around. He worried about factions, groups that pursue their own interest at the expense of others. A faction could easily seize control of a small republic. A large one would hold so many interests that no single group could dominate. In his words, “Extend the sphere, and you take in a greater variety of parties and interests.”[^NR12] Elected representatives would also help cool sudden passions.[^nr4-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR12' },
        checkId: 'nr4-q3',
      },
      {
        id: 'checks',
        kicker: '1788',
        headline: 'Power against power',
        body: [
          'The Federalists also had to answer the charge that the new government could become a tyranny. Their reply was that power was divided. Congress, the president and the courts had separate jobs, and the national government shared authority with the states, an arrangement known as federalism.[^nr4-1]',
          'One essay stated the problem plainly: “If men were angels, no government would be necessary.”[^NR13] Because rulers are ordinary people, the structure could not depend on their goodness. Each branch needed the means and the motive to resist the others. The president could veto laws, the Senate had to approve major appointments and Congress controlled money.[^NR13]',
        ],
        visual: { kind: 'quote', citationId: 'NR13' },
        checkId: 'nr4-q4',
      },
      {
        id: 'votes',
        kicker: '1788',
        headline: 'Close votes',
        body: [
          'The contest in the states was close. Several conventions approved the plan only with the understanding that amendments would follow.[^nr4-2] New Hampshire became the ninth state in June 1788, which put the Constitution into effect.[^nr4-3]',
          'Nine was not really enough, because the union could hardly work without Virginia and New York. Virginia agreed by a vote of 89 to 79, and New York by only 30 to 27.[^nr4-1] North Carolina and Rhode Island held out longer. Elections for the first Congress went ahead, and George Washington took office as president in April 1789.[^nr4-3]',
        ],
        checkId: 'nr4-q5',
      },
      {
        id: 'rights',
        kicker: '1789–1791',
        headline: 'The Bill of Rights',
        body: [
          'Madison had first argued that a bill of rights was unnecessary and might suggest that unlisted rights did not exist. Running for Congress, he promised voters that he would seek one, and in 1789 he introduced the amendments.[^nr4-2] Ten of them were adopted in 1791.',
          'The First Amendment begins, “Congress shall make no law respecting an establishment of religion, or prohibiting the free exercise thereof.”[^NR14] It also protects speech, the press, assembly and petition. Other amendments guard against unreasonable searches and guarantee jury trials, and the last reserves undelegated powers to the states or the people.[^nr4-3] These limits applied to the national government, not yet to the states. Their passage softened opposition and won the new government wider trust.[^nr4-2]',
        ],
        visual: { kind: 'quote', citationId: 'NR14' },
        checkId: 'nr4-q6',
      },
    ],
    debate: {
      question: 'Who were the better friends of liberty, Federalists or Antifederalists?',
      agreed: 'Both sides said they were protecting the Revolution.[^nr4-1]',
      positions: [
        {
          label: 'Federalists',
          claim: 'A well-built union protects liberty.',
          evidence: ['A large republic checks factions.[^NR12]', 'Branches restrain one another.[^NR13]'],
        },
        {
          label: 'Antifederalists',
          claim: 'Liberty is safest in smaller, closer governments.',
          evidence: ['A free republic cannot cover such a vast land.[^NR11]', 'The draft had no bill of rights.[^nr4-1]'],
        },
      ],
    },
    evidence: ['NR11', 'NR12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Brutus publishes his first essay', date: '1787' },
            { label: 'New Hampshire becomes the ninth state', date: '1788' },
            { label: 'Washington takes office', date: '1789' },
            { label: 'The Bill of Rights is ratified', date: '1791' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Antifederalists want a bill of rights?',
          starters: ['They feared', 'Without a list', 'So they'],
          checklist: ['Mentions national power', 'Mentions specific liberties'],
          model: 'They feared the new government’s power. Without a list, speech, worship and jury trials might be lost. So they made rights a condition of support.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Federalists use the size of the nation in their favor?',
          starters: ['Madison argued', 'With many groups', 'Therefore'],
          checklist: ['Mentions factions', 'Mentions the large republic'],
          model: 'Madison argued that a large republic holds many interests. With many groups, no single faction can easily control the government. Therefore size protects liberty.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR12',
          intro: 'Read this line from the tenth Federalist essay, then answer the questions.',
          questions: [
            {
              id: 'nr4-s1',
              question: 'Madison is mainly concerned about',
              options: [
                'the states refusing to pay their taxes',
                'foreign armies invading the frontier',
                'the president serving too many terms',
                'one faction overpowering the others',
              ],
              correctIndex: 3,
              rationale: 'He wants many interests so that none can dominate.',
            },
            {
              id: 'nr4-s2',
              question: 'Madison’s argument directly challenged the belief that',
              options: [
                'republics could survive only if small',
                'governments rest on consent of the people',
                'property owners should be able to vote',
                'Parliament could not tax the colonies',
              ],
              correctIndex: 0,
              rationale: 'Critics such as Brutus held that a republic had to be small.',
            },
            {
              id: 'nr4-s3',
              question: 'Which event of the 1780s shaped this concern most directly?',
              options: ['the passage of the Stamp Act', 'the hard winter the army spent at Valley Forge', 'Shays’ Rebellion in Massachusetts', 'the signing of the peace treaty'],
              correctIndex: 2,
              rationale: 'The rising raised fears of disorder within a single state.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR11',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the argument Brutus makes.', model: 'A republic cannot stay free over so large a country.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE Federalist answer to it.',
              model: 'Madison argued that a large republic contains many interests, so no faction can easily rule.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE result of Antifederalist pressure.',
              model: 'A Bill of Rights was added to the Constitution in 1791.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the ratification debate changed the Constitution.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say what the debate changed and what it left.' },
            { label: 'Context', hint: 'The draft of 1787.' },
            { label: 'Change', hint: 'The first ten amendments.' },
            { label: 'Continuity', hint: 'The structure of government and the slavery clauses.' },
            { label: 'Complexity', hint: 'Consider how arguments lived on after 1791.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Federalists and Antifederalists fought over whether a strong national government would protect or destroy liberty.[^nr4-1]',
      'The Constitution won by close votes in key states, and the Bill of Rights answered a main objection.[^nr4-1][^nr4-3]',
    ],
    keyEvents: [
      { date: '1787', title: 'Public debate', detail: 'Essays for and against appear.' },
      { date: 'June 1788', title: 'Ninth state', detail: 'The Constitution takes effect.' },
      { date: 'April 1789', title: 'Washington takes office', detail: 'The new government begins.' },
      { date: '1791', title: 'Bill of Rights', detail: 'Ten amendments are ratified.' },
    ],
  },
  washington: {
    keyActors: ['James Madison', 'Alexander Hamilton', 'John Jay'],
    strategicObjective: 'Win approval of the Constitution.',
    underlyingAssumptions: ['A stronger union would secure liberty and order.[^nr4-1]'],
    internalDebates: ['Whether to accept amendments.[^nr4-2]'],
    homeFrontConstraints: ['Several states were closely divided.[^nr4-1]'],
  },
  hanoi: {
    keyActors: ['Brutus', 'Patrick Henry', 'George Mason'],
    strategicObjective: 'Protect state power and personal rights.',
    underlyingAssumptions: ['Distant governments tend toward tyranny.[^nr4-1]'],
    internalDebates: ['Whether to reject the plan or amend it.[^nr4-2]'],
    homeFrontConstraints: ['They had to answer the failures of the Articles.[^nr4-1]'],
  },
  causalChain: {
    decision: { actor: 'The state conventions', action: 'Several approved while asking for amendments.', date: '1788' },
    assumption: { premise: 'Changes could follow approval.', blindSpot: 'Congress might have ignored the requests.' },
    result: { immediate: 'The Constitution took effect.', counterAction: 'Madison drafted a bill of rights.' },
    unintendedConsequence: 'The fight produced the best known part of the Constitution.',
    nextDecision: 'How would the new government use its powers?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What would the new government do first?',
    framing: 'Washington’s team had to pay the debts and decide how far federal power reached.',
  },
  citations: ['NR11', 'NR12', 'NR13', 'NR14', 'NR25', 'nr4-1', 'nr4-2', 'nr4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
