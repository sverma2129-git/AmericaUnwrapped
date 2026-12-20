import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-convention',
  number: 3,
  timeframe: '1787',
  leadImageId: 'constitution-signing-christy',
  title: 'Writing the Constitution',
  subtitle: 'Plans, compromises and slavery at the Philadelphia convention',
  summary: 'In 1787 delegates met in Philadelphia to revise the Articles and wrote a new plan instead. Large and small states compromised on Congress. Northern and southern states made bargains that protected slavery. The plan made a much stronger national government with three branches.',
  layout: 'layered',
  sideLabels: ['Large states', 'Small states'],
  story: {
    objectives: {
      ah1: [
        'Describe the Virginia and New Jersey plans',
        'Explain the compromises over representation',
        'Explain how the Constitution protected slavery',
      ],
      apush: [
        'Explain the differing ideals behind the convention (Topic 3.8)',
        'Explain the compromises over representation and slavery (Topic 3.8)',
        'Explain how the Constitution changed federal power (Topic 3.9)',
      ],
    },
    beats: [
      {
        id: 'gather',
        kicker: 'May 1787',
        headline: 'A closed room in Philadelphia',
        body: [
          'Efforts to reform the Articles began before the rising ended. A 1786 meeting on trade at Annapolis drew delegates from only five states, but they called for a second gathering. After Shays’ Rebellion, Congress approved it, with the stated purpose of revising the Articles. Every state except Rhode Island sent delegates to Philadelphia in May 1787.[^nr3-1]',
          'Fifty-five men, mostly wealthy and experienced in public life, met in secret. Historians know what was said largely because James Madison kept careful notes.[^nr3-1] Madison had no intention of patching the old system. He arrived ready to replace it with a national government that could act directly, and that choice set the agenda.[^nr3-2] Two New York delegates later walked out, saying the convention had no authority to do this.[^nr3-1]',
        ],
        checkId: 'nr3-q1',
      },
      {
        id: 'virginia',
        kicker: 'The first plan',
        headline: 'The Virginia Plan',
        body: [
          'Madison’s proposal, known as the Virginia Plan, broke sharply with the Articles. It created three branches, so the nation would now have an executive and courts as well as a legislature. Congress would have two houses. The people would elect the lower house, and seats in both houses would be based on population.[^nr3-1]',
          'The national government would be powerful enough to overturn state laws. Large states welcomed the plan, since more people would mean more votes. Virginia, the most populous state, stood to gain the most, and its interests, including slavery, would be well protected. Delegates from small states saw at once what they stood to lose.[^nr3-1]',
        ],
        checkId: 'nr3-q2',
      },
      {
        id: 'jersey',
        kicker: 'The answer',
        headline: 'The New Jersey Plan',
        body: [
          'William Paterson of New Jersey answered with a different plan. Congress would remain a single house in which every state had one equal vote, as under the Articles. A small state could not then be outvoted simply because it had fewer people.[^nr3-1]',
          'Paterson’s plan was not a defense of the old system as it stood. It would have let Congress regulate commerce, raise money from import duties and postage, and force states to pay what was asked of them. Even delegates who opposed Madison agreed that the national government needed more power. The fight was over how representation would work and how strong the center should be.[^nr3-1]',
        ],
        checkId: 'nr3-q3',
      },
      {
        id: 'compromise',
        kicker: 'The bargain',
        headline: 'Two houses, two rules',
        body: [
          'The dispute over representation threatened to break up the meeting. Roger Sherman of Connecticut offered a way out, often called the Great Compromise. Seats in the House of Representatives would follow population, which satisfied large states. In the Senate each state would have two members, which protected small ones. Every law would need to pass both.[^nr3-1]',
          'James Wilson warned that no government “could long subsist without the confidence of the people.”[^NR08] Still, the framers limited how directly the people would rule. Voters elected only the House. State legislatures chose senators until 1913, and the president was picked by an Electoral College, in which each state had as many electors as it had senators and representatives.[^nr3-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR08' },
        checkId: 'nr3-q4',
      },
      {
        id: 'three-fifths',
        kicker: 'Counting people',
        headline: 'The three fifths rule',
        body: [
          'Slavery shaped the argument over representation. Southern delegates wanted enslaved people counted in the population, which would give their states more seats, although those people could not vote and had no voice. Some northerners, such as Gouverneur Morris, objected to giving slaveholders any reward for holding people in bondage.[^nr3-1]',
          'The delegates settled on a formula Congress had already used for dividing tax requests, counting free people and “three fifths of all other Persons.”[^NR09] The same count would apply to direct taxes. In practice the rule gave slave states extra strength in the House. Since electors were based on seats in Congress, it also gave them more weight in choosing presidents.[^nr3-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR09' },
        checkId: 'nr3-q5',
      },
      {
        id: 'trade',
        kicker: 'A second bargain',
        headline: 'Twenty more years',
        body: [
          'The Atlantic slave trade brought another clash. Some delegates wanted it abolished, arguing that it mocked the principles of the Revolution. South Carolina and Georgia insisted that their plantations depended on new captives from Africa and made clear that they wanted the trade left alone.[^nr3-1]',
          'The delegates postponed the question. The Constitution said the trade “shall not be prohibited by the Congress prior to the Year one thousand eight hundred and eight.”[^NR10] It also required that people who escaped slavery be returned. In the bargaining, southern states accepted that trade laws could pass by a simple majority.[^nr3-2] The word slave appears nowhere in the document, yet its protections for slavery were real.[^nr3-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR10' },
        checkId: 'nr3-q6',
      },
    ],
    debate: {
      question: 'Was the Constitution a democratic document?',
      agreed: 'The delegates made a far stronger government than the Articles had.[^nr3-1]',
      positions: [
        {
          label: 'Large states',
          claim: 'Power should follow the number of people.',
          evidence: ['The Virginia Plan shared seats by population.[^nr3-1]', 'Wilson tied government to the people’s confidence.[^NR08]'],
        },
        {
          label: 'Small states',
          claim: 'States are members and deserve an equal voice.',
          evidence: ['The New Jersey Plan gave each state one vote.[^nr3-1]', 'The Senate gives every state two seats.[^nr3-1]'],
        },
      ],
    },
    evidence: ['NR09', 'NR10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Delegates meet at Annapolis', date: '1786' },
            { label: 'Congress approves a convention', date: 'February 1787' },
            { label: 'Delegates gather in Philadelphia', date: 'May 1787' },
            { label: 'The draft Constitution is signed', date: 'September 1787' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did representation cause so much conflict?',
          starters: ['Large states', 'Small states', 'The rule chosen'],
          checklist: ['Mentions both kinds of state', 'Mentions votes in Congress'],
          model: 'Large states wanted seats by population. Small states wanted equal votes. The rule chosen would decide who controlled Congress.',
        },
        {
          kind: 'explain',
          prompt: 'Why did northern delegates accept protections for slavery?',
          starters: ['They wanted', 'Southern states', 'So they traded'],
          checklist: ['Mentions keeping the union or trade', 'Mentions a specific clause'],
          model: 'They wanted a stronger union. Southern states would not join a plan that threatened slavery. So they traded the counting rule and the trade clause for agreement.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR10',
          intro: 'Read this clause of the Constitution, then answer the questions.',
          questions: [
            {
              id: 'nr3-s1',
              question: 'The clause mainly limits the power of Congress over',
              options: ['the Atlantic slave trade', 'the sale of western lands', 'taxes on goods sent abroad', 'the admission of new states'],
              correctIndex: 0,
              rationale: 'It bars a ban on importing people before 1808.',
            },
            {
              id: 'nr3-s2',
              question: 'The clause was chiefly a concession to',
              options: ['South Carolina and Georgia', 'the small northern states', 'the merchants of Britain', 'Native nations in the West'],
              correctIndex: 0,
              rationale: 'Those states wanted the trade to continue.',
            },
            {
              id: 'nr3-s3',
              question: 'A later effect of this clause was that',
              options: [
                'slavery ended in the South within twenty years',
                'the trade went on until Congress could act',
                'no enslaved person could be sold across states',
                'the three fifths rule was repealed in 1808',
              ],
              correctIndex: 1,
              rationale: 'The ban could come only from 1808.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR09',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe what the phrase was used to count.',
              model: 'It counted three fifths of enslaved people when seats and direct taxes were shared among the states.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE group that gained from the rule.',
              model: 'Slaveholding states gained more seats in the House and more electors.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other compromise made at the convention.',
              model: 'The Great Compromise gave equal seats in the Senate and seats by population in the House.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which compromise shaped the Constitution.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the final plan came from bargains.' },
            { label: 'Context', hint: 'The failures of the Confederation.' },
            { label: 'Evidence one', hint: 'The bargain over Congress.' },
            { label: 'Evidence two', hint: 'The bargains over slavery.' },
            { label: 'Complexity', hint: 'Note where delegates agreed from the start.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Delegates set aside the Articles and wrote a stronger national government with three branches.[^nr3-1][^nr3-2]',
      'Bargains over representation and slavery made agreement possible and left slavery protected.[^nr3-1][^nr3-2]',
    ],
    keyEvents: [
      { date: '1786', title: 'Annapolis meeting', detail: 'Five states call for a larger convention.' },
      { date: 'May 1787', title: 'Convention opens', detail: 'Delegates meet in secret.' },
      { date: '1787', title: 'Great Compromise', detail: 'Two houses with two rules.' },
      { date: 'September 1787', title: 'Constitution signed', detail: 'The draft goes to the states.' },
    ],
  },
  washington: {
    keyActors: ['James Madison', 'James Wilson', 'Virginia delegates'],
    strategicObjective: 'A strong government with seats by population.',
    underlyingAssumptions: ['A large republic can work.[^nr3-2]'],
    internalDebates: ['How the executive should be chosen.[^nr3-2]'],
    homeFrontConstraints: ['Small states could walk out.[^nr3-1]'],
  },
  hanoi: {
    keyActors: ['William Paterson', 'Roger Sherman'],
    strategicObjective: 'Keep an equal voice for every state.',
    underlyingAssumptions: ['States joined as equals and should stay equals.[^nr3-1]'],
    internalDebates: ['Whether to accept a two-house plan.[^nr3-1]'],
    homeFrontConstraints: ['Their states could be outvoted on every question.[^nr3-1]'],
  },
  causalChain: {
    decision: { actor: 'The convention', action: 'It split Congress into two houses with different rules.', date: '1787' },
    assumption: { premise: 'Each side would accept half of what it wanted.', blindSpot: 'The deal left slavery stronger in the new government.' },
    result: { immediate: 'Delegates could finish a draft.', counterAction: 'Critics organized against it.' },
    unintendedConsequence: 'Slave states gained lasting weight in national politics.',
    nextDecision: 'Would the states approve?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Would Americans accept the new plan?',
    framing: 'The draft had to win in special state conventions, and many people opposed it.',
  },
  citations: ['NR08', 'NR09', 'NR10', 'nr3-1', 'nr3-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
