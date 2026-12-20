import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-confederation',
  number: 1,
  timeframe: '1776–1787',
  leadImageId: 'seven-ranges-plat',
  title: 'States and the Confederation',
  subtitle: 'New state constitutions, a weak Congress and a plan for western land',
  summary: 'After 1776 each state wrote its own constitution. The Articles of Confederation joined the states loosely, and Congress could not tax. It did set rules for selling western land and making new states. The Northwest Ordinance of 1787 banned slavery north of the Ohio River.',
  layout: 'layered',
  sideLabels: ['A weak center', 'A stronger center'],
  story: {
    objectives: {
      ah1: ['Describe how state constitutions differed', 'Explain what Congress could and could not do', 'Explain what the Northwest Ordinance did'],
      apush: [
        'Explain how ideas about liberty shaped state governments (Topic 3.7)',
        'Explain the powers and limits of the Articles of Confederation (Topic 3.7)',
        'Explain the effects of policy toward western land (Topic 3.12)',
      ],
    },
    beats: [
      {
        id: 'constitutions',
        kicker: '1776–1780',
        headline: 'Thirteen experiments',
        body: [
          'Independence removed royal government, so each new state had to build one of its own. John Adams, who urged the colonies to write constitutions, had read the French thinker Montesquieu on the separation of powers. He advised three branches, executive, legislative and judicial, that would check one another. He did not call for democracy. Like many wealthy Patriots, he feared that majority rule could threaten property and order.[^nr1-1]',
          'The states did not agree on how far to trust voters. Pennsylvania dropped its property rule, so a man of twenty-one who had paid taxes and lived in one place for a year could vote. It had a single house and no governor. Adams called the plan “so democratical that it must produce confusion and every evil work.”[^NR01] Maryland went the other way and reserved high office for men with large estates. The 1780 Massachusetts constitution, largely Adams’s work, had two houses, a strong governor and property rules.[^nr1-1]',
        ],
        checkId: 'nr1-q1',
      },
      {
        id: 'change',
        kicker: 'Who gained?',
        headline: 'Liberty, with limits',
        body: [
          'The Revolution’s talk of equality raised hard questions about who was included. Slaveholders in Virginia freed some ten thousand people, and reformers formed antislavery societies in Pennsylvania and New York. Court cases undermined slavery in Massachusetts. Yet the change was slow and partial. More than 36,000 people remained enslaved in the North, most of them in New York and New Jersey, and slavery was stronger still in the South.[^nr1-2]',
          'Married women stayed under coverture, a rule that gave a wife no legal identity apart from her husband, so she could not buy or sell property on her own. Writers such as Judith Sargent Murray argued that girls deserved the same education as boys. Many leaders agreed that mothers needed schooling in order to raise virtuous citizens, an idea later called republican motherhood.[^nr1-2] States also began to cut their ties to official churches, though Massachusetts did not end support for a church until 1833.[^nr1-3]',
        ],
        checkId: 'nr1-q2',
      },
      {
        id: 'articles',
        kicker: '1777–1781',
        headline: 'A league of friendship',
        body: [
          'A national government was harder to agree on than the state governments. Most Americans were loyal first to their own states, and they remembered how Britain had tried to rule them from far away.[^nr1-1] The Articles of Confederation called the union a league of friendship and stated, “Each state retains its sovereignty, freedom, and independence.”[^NR02] Congress finished the plan in 1777, but quarrels over claims to western land delayed approval until 1781.[^nr1-1]',
          'The new government was simply Congress itself. It had one house, and state legislatures chose its members. There was no president to carry out laws and no national court to settle disputes. Congress could handle foreign affairs and Native affairs, but each state could decide whether to comply with what Congress passed.[^nr1-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR02' },
        checkId: 'nr1-q3',
      },
      {
        id: 'limits',
        kicker: 'The 1780s',
        headline: 'A Congress without taxes',
        body: [
          'The most serious weakness was money. Congress could not tax anyone. It could only send requests to the states, which had war costs of their own, and they paid less than half of what was asked. By 1784 the national debt stood in the tens of millions.[^nr1-1]',
          'Fixing the problem proved nearly impossible. An ordinary major measure needed nine states, and any change to the Articles needed all thirteen. A group called the nationalists, including Alexander Hamilton, James Madison and Robert Morris, proposed a 5 percent tax on imports that could have paid off the debt. Rhode Island rejected it, and that one state was enough to stop the plan.[^nr1-1]',
        ],
        checkId: 'nr1-q4',
      },
      {
        id: 'land',
        kicker: '1785',
        headline: 'Squares on the land',
        body: [
          'Congress could not tax, but it did hold a vast public domain west of the mountains, and land could be sold. The ordinance of 1785 told surveyors to mark off townships six miles square before settlers bought them. Each township was divided into 36 sections of 640 acres, which could be split into smaller farms.[^nr1-1]',
          'Land was to be sold at public auction for at least one dollar an acre. Congress hoped the sales would help pay its bills and give order to western settlement. The sales did not bring in enough to solve the money problem, but the grid lasted. Much of the western United States still shows it from the air.[^nr1-1]',
        ],
        checkId: 'nr1-q5',
      },
      {
        id: 'northwest',
        kicker: '1787',
        headline: 'The Northwest Ordinance',
        body: [
          'Two years later Congress settled how this land would be governed. The Ordinance of 1787 created the Northwest Territory, north of the Ohio River. Congress would appoint a governor at first. When the territory had 5,000 free adult settlers, they could elect a legislature, and at 60,000 people a new state could join as an equal of the old ones. The western lands would not remain colonies of the East.[^nr1-1]',
          'The law also declared, “There shall be neither slavery nor involuntary servitude in the said territory.”[^NR03] The Southwest Territory, by contrast, was left open to slavery.[^nr1-1] The ordinance promised the “utmost good faith” toward Indians.[^NR04] In practice the land was still Native homeland. The treaty that ended the Revolutionary War had not mentioned Native peoples at all, and Americans moved aggressively to take control.[^nr1-2]',
        ],
        visual: { kind: 'quote', citationId: 'NR03' },
        checkId: 'nr1-q6',
      },
    ],
    debate: {
      question: 'Were the Articles of Confederation a failure?',
      agreed: 'Congress could not tax or enforce its requests.[^nr1-1]',
      positions: [
        {
          label: 'A weak center',
          claim: 'The Articles did what a free people wanted.',
          evidence: ['Congress set up a way to sell land and add states.[^nr1-1]', 'States kept their own freedom and independence.[^NR02]'],
        },
        {
          label: 'A stronger center',
          claim: 'The Articles left the nation unable to act.',
          evidence: ['States paid less than half of what Congress asked.[^nr1-1]', 'One state could block a change.[^nr1-1]'],
        },
      ],
    },
    evidence: ['NR02', 'NR03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The states begin writing constitutions', date: '1776' },
            { label: 'The Articles take effect', date: '1781' },
            { label: 'Congress orders land surveyed in squares', date: '1785' },
            { label: 'Congress passes the Northwest Ordinance', date: '1787' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Articles give Congress so little power?',
          starters: ['Americans had', 'They feared', 'So each state'],
          checklist: ['Mentions experience with Britain', 'Mentions state power'],
          model: 'Americans had just fought a distant government that taxed them. They feared a new one like it. So each state kept most of the power.',
        },
        {
          kind: 'explain',
          prompt: 'How did Congress manage to shape the West without a power to tax?',
          starters: ['Congress held', 'The ordinances', 'This allowed'],
          checklist: ['Mentions land sales or surveys', 'Mentions new states'],
          model: 'Congress held western land. The ordinances surveyed it for sale and set steps to statehood. This allowed Congress to raise money and plan new states.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR03',
          intro: 'Read this article of the Northwest Ordinance, then answer the questions.',
          questions: [
            {
              id: 'nr1-s1',
              question: 'This article applied to',
              options: [
                'every state that had signed the Articles',
                'all land held by Spain west of the river',
                'the territory northwest of the Ohio River',
                'the southern states along the Atlantic coast',
              ],
              correctIndex: 2,
              rationale: 'The ordinance governed the Northwest Territory only.',
            },
            {
              id: 'nr1-s2',
              question: 'Which earlier development best explains why such a ban was possible?',
              options: [
                'Parliament had ordered a complete end to colonial slavery in 1763',
                'Slavery had already ended in all thirteen states',
                'Native nations had asked Congress for the ban',
                'Revolutionary ideals had raised doubts about slavery',
              ],
              correctIndex: 3,
              rationale: 'Antislavery societies and northern laws grew out of the Revolution.',
            },
            {
              id: 'nr1-s3',
              question: 'A historian would be most careful to add that the ban',
              options: [
                'was repealed by Congress within a single year',
                'also freed every person who was enslaved in the southern states',
                'did not end slavery where it already had deep roots',
                'gave free Black settlers equal rights to vote',
              ],
              correctIndex: 2,
              rationale: 'It covered one region, and the same article required the return of people who fled.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR01',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the concern Adams expresses.',
              model: 'He fears that a government so open to ordinary voters will bring disorder.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE feature of a state constitution that he might have preferred.',
              model: 'Massachusetts had two houses, a strong governor and property rules.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE group whose position changed little under the new state governments.',
              model: 'Enslaved people in most states remained enslaved, and married women remained under coverture.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the governments formed between 1776 and 1787 broke with colonial practice.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say what changed most and what stayed.' },
            { label: 'Context', hint: 'Independence left each colony without royal rule.' },
            { label: 'Change', hint: 'Written constitutions, wider voting in some states, no king.' },
            { label: 'Continuity', hint: 'Property rules, slavery and coverture.' },
            { label: 'Complexity', hint: 'Compare two states that chose differently.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The new states wrote constitutions that ranged from open to guarded, and the Articles joined them in a loose league.[^nr1-1]',
      'Congress could not tax, yet its land laws shaped how the West would become states.[^nr1-1]',
    ],
    keyEvents: [
      { date: '1776', title: 'State constitutions', detail: 'States begin writing new governments.' },
      { date: '1781', title: 'Articles of Confederation', detail: 'The first national plan takes effect.' },
      { date: '1785', title: 'Land ordinance', detail: 'Western land is surveyed for sale.' },
      { date: '1787', title: 'Northwest Ordinance', detail: 'A path to statehood, without slavery.' },
    ],
  },
  washington: {
    keyActors: ['State legislatures', 'Supporters of state power'],
    strategicObjective: 'Keep government close to the people.',
    underlyingAssumptions: ['A distant government would become a tyranny.[^nr1-1]'],
    internalDebates: ['How much voters should be trusted.[^nr1-1]'],
    homeFrontConstraints: ['States had heavy war costs of their own.[^nr1-1]'],
  },
  hanoi: {
    keyActors: ['James Madison', 'Alexander Hamilton', 'Robert Morris'],
    strategicObjective: 'Give Congress money and authority.',
    underlyingAssumptions: ['A nation needs its own revenue to pay its debts.[^nr1-1]'],
    internalDebates: ['Which tax the states might accept.[^nr1-1]'],
    homeFrontConstraints: ['Any change needed every state.[^nr1-1]'],
  },
  causalChain: {
    decision: { actor: 'The Continental Congress', action: 'It proposed a loose league of states.', date: '1777' },
    assumption: { premise: 'States would supply money when asked.', blindSpot: 'States had their own debts and interests.' },
    result: { immediate: 'Congress could not pay what it owed.', counterAction: 'Some leaders sought the power to tax.' },
    unintendedConsequence: 'Land policy became the main success of a weak Congress.',
    nextDecision: 'Would the government survive hard times?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What happened when debts came due?',
    framing: 'A government that could not tax now faced unpaid soldiers, foreign powers and angry farmers.',
  },
  citations: ['NR01', 'NR02', 'NR03', 'NR04', 'nr1-1', 'nr1-2', 'nr1-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
