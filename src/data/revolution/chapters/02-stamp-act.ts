import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'revolution-stamp-act',
  number: 2,
  timeframe: '1765–1766',
  leadImageId: 'stamp-repeal-1766',
  title: 'The Stamp Act crisis',
  subtitle: 'The first direct tax and the movement that beat it',
  summary: 'In 1765 Parliament taxed printed paper in the colonies. It was the first direct tax Parliament had laid on them. Assemblies passed resolutions, merchants stopped importing and crowds forced the tax officials to quit. Parliament gave up the tax in 1766 but declared that it could still make laws for the colonies on any matter.',
  layout: 'layered',
  sideLabels: ['Britain', 'The colonies'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Stamp Act taxed and why it was new',
        'Describe three ways colonists resisted',
        'Explain what the Declaratory Act claimed',
      ],
      apush: [
        'Explain the disagreement over representation (Topic 3.3)',
        'Explain how resistance brought colonies and social groups together (Topic 3.3)',
        'Explain why repeal did not settle the dispute (Topic 3.3)',
      ],
    },
    beats: [
      {
        id: 'stamps',
        kicker: 'March 1765',
        headline: 'A tax on paper',
        body: [
          'In 1765 Parliament passed the Stamp Act. Newspapers, legal papers and even playing cards had to be printed on stamped paper.[^rv2-1]',
          'The tax was meant to raise £60,000 a year to help pay for troops. It would start on November 1.[^rv2-1]',
          'This was new. The Sugar Act had collected a duty on trade. The Stamp Act was a direct tax, and Parliament had never laid one on the colonists before.[^rv2-2] It touched printers, lawyers and sailors alike.[^rv2-2]',
        ],
        checkId: 'rv2-q1',
      },
      {
        id: 'representation',
        kicker: '1765',
        headline: 'Who speaks for us?',
        body: [
          'Colonists elected no members to Parliament. So they said Parliament could not tax them.[^rv2-2]',
          'British leaders answered that colonists had virtual representation. Members of Parliament spoke for all British subjects, even those who did not vote for them.[^rv2-1]',
          'Colonists rejected the idea. James Otis argued that taxation without representation was tyranny.[^rv2-1] In Virginia, Patrick Henry pushed resolutions against the tax.[^rv2-1]',
        ],
        checkId: 'rv2-q2',
      },
      {
        id: 'congress',
        kicker: 'October 1765',
        headline: 'Nine colonies meet',
        body: [
          'Delegates from nine colonies met in New York. It was called the Stamp Act Congress.[^rv2-1]',
          'First, they said they were loyal. They owed Parliament “all due subordination.”[^RV06] Second, they set a limit. They insisted that “no taxes be imposed on them, but with their own consent.”[^RV04]',
          'The colonies spoke together about their rights. They still called themselves loyal subjects.[^RV06]',
        ],
        visual: { kind: 'quote', citationId: 'RV04' },
        checkId: 'rv2-q3',
      },
      {
        id: 'crowds',
        kicker: 'August 1765',
        headline: 'The Sons of Liberty',
        body: [
          'In Boston, artisans and shopkeepers formed the Sons of Liberty.[^rv2-1] On August 14 a crowd attacked the property of Andrew Oliver, who was to sell the stamps. He resigned the next day.[^rv2-1]',
          'A later crowd wrecked the house of Lieutenant Governor Thomas Hutchinson.[^rv2-1]',
          'By November all twelve original stamp distributors had quit. With no one to hand out stamps, the law could not be enforced.[^rv2-2]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rv2-q4',
      },
      {
        id: 'boycott',
        kicker: '1765–1766',
        headline: 'Stop buying',
        body: [
          'Merchants in port cities agreed not to import British goods.[^rv2-2] Women joined in. The Daughters of Liberty refused British goods and held spinning bees to make their own cloth.[^rv2-1]',
          'The boycott hurt British businesses. By January 1766, London merchants told Parliament it was ruining them.[^rv2-2]',
          'The merchants lobbied for repeal. Grenville had already been dismissed, and a new government under Lord Rockingham listened.[^rv2-1]',
        ],
        checkId: 'rv2-q5',
      },
      {
        id: 'repeal',
        imageId: 'stamp-repeal-1766',
        kicker: '1766',
        headline: 'Repeal with a warning',
        body: [
          'Parliament repealed the Stamp Act in early 1766. Colonists celebrated.[^rv2-2]',
          'Parliament also passed the Declaratory Act. It claimed “full power and authority to make laws” that would bind the colonies.[^RV05]',
          'That power held “in all cases whatsoever.”[^RV05] Few colonists paid much attention. They were busy cheering the repeal.[^rv2-2]',
        ],
        visual: { kind: 'quote', citationId: 'RV05' },
        checkId: 'rv2-q6',
      },
    ],
    debate: {
      question: 'What made Parliament repeal the Stamp Act?',
      agreed: 'The act could not be enforced once the distributors quit.[^rv2-2]',
      positions: [
        {
          label: 'Crowds',
          claim: 'Popular protest made the tax impossible to collect.',
          evidence: ['Crowds forced Oliver to resign.[^rv2-1]', 'All twelve original distributors quit.[^rv2-2]'],
        },
        {
          label: 'Trade',
          claim: 'The boycott hurt British merchants, who pushed Parliament.',
          evidence: ['London merchants said they faced ruin.[^rv2-2]', 'Merchants lobbied a new government for repeal.[^rv2-1]'],
        },
      ],
    },
    evidence: ['RV04', 'RV06', 'RV05'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Parliament passes the Stamp Act', date: 'March 1765' },
            { label: 'A Boston crowd attacks Andrew Oliver’s property', date: 'August 1765' },
            { label: 'The Stamp Act Congress meets', date: 'October 1765' },
            { label: 'Parliament repeals the Stamp Act', date: '1766' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Stamp Act cause more anger than the Sugar Act?',
          starters: ['The Stamp Act was', 'It touched', 'The Sugar Act mostly'],
          checklist: ['Mentions a direct tax', 'Mentions who paid it'],
          model: 'The Stamp Act was a direct tax, which was new. It touched printers, lawyers and sailors. The Sugar Act mostly affected merchants.',
        },
        {
          kind: 'explain',
          prompt: 'How did colonists force Parliament to back down?',
          starters: ['Crowds', 'Merchants', 'As a result'],
          checklist: ['Mentions resignations or protest', 'Mentions the boycott'],
          model: 'Crowds made the stamp distributors quit. Merchants stopped importing British goods. As a result, British merchants asked Parliament to repeal the tax.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RV04',
          intro: 'Read this resolution of the Stamp Act Congress, then answer the questions.',
          questions: [
            {
              id: 'rv2-s1',
              question: 'The resolution rests most directly on the idea that',
              options: ['the colonies were already independent nations', 'taxes require the consent of the taxed', 'only the king may lay taxes on his subjects', 'trade duties are always against the law'],
              correctIndex: 1,
              rationale: 'The delegates tied taxation to consent given in person or by representatives.',
            },
            {
              id: 'rv2-s2',
              question: 'Which British idea did the resolution reject?',
              options: ['virtual representation', 'salutary neglect', 'trial by jury', 'freedom of the press'],
              correctIndex: 0,
              rationale: 'Parliament said it represented all subjects. The delegates said only those they chose could tax them.',
            },
            {
              id: 'rv2-s3',
              question: 'Which later claim answered this kind of argument?',
              options: ['The king’s ban on western settlement', 'The colonies’ own plan of union', 'The Declaratory Act’s claim of full power', 'The offer of freedom to servants'],
              correctIndex: 2,
              rationale: 'The Declaratory Act said Parliament could bind the colonies in all cases.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RV05',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the power Parliament claimed.', model: 'It claimed full power to make laws binding the colonies in every case.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Parliament made this claim in 1766.', model: 'It was giving up the Stamp Act and did not want to seem to give up its authority.' },
            { label: 'c', prompt: 'Briefly explain ONE way colonists had challenged that power.', model: 'The Stamp Act Congress said taxes required the consent of the people or their representatives.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Stamp Act crisis united the colonists.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far the crisis brought colonists together.' },
            { label: 'Context', hint: 'War debt and the earlier trade laws.' },
            { label: 'Evidence one', hint: 'The Stamp Act Congress.' },
            { label: 'Evidence two', hint: 'Crowds, merchants and women.' },
            { label: 'Complexity', hint: 'Show the limits, such as colonies that sent no delegates and continued loyalty.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The Stamp Act laid a direct tax on printed paper, and colonists resisted it with resolutions, boycotts and crowds.[^rv2-1][^rv2-2]',
      'Parliament repealed the tax but kept its claim to full power over the colonies.[^RV05]',
    ],
    keyEvents: [
      { date: 'March 1765', title: 'Stamp Act', detail: 'Parliament taxes printed paper.' },
      { date: 'August 1765', title: 'Boston riot', detail: 'The stamp distributor resigns.' },
      { date: 'October 1765', title: 'Stamp Act Congress', detail: 'Nine colonies meet in New York.' },
      { date: '1766', title: 'Repeal', detail: 'Parliament also passes the Declaratory Act.' },
    ],
  },
  washington: {
    keyActors: ['George Grenville', 'Lord Rockingham', 'Parliament'],
    strategicObjective: 'Raise money while keeping authority over the colonies.',
    underlyingAssumptions: ['Parliament represented all British subjects.[^rv2-1]'],
    internalDebates: ['Whether to enforce the tax or give it up.[^rv2-1]'],
    homeFrontConstraints: ['British merchants lost trade during the boycott.[^rv2-2]'],
  },
  hanoi: {
    keyActors: ['The Sons of Liberty', 'The Daughters of Liberty', 'Colonial assemblies'],
    strategicObjective: 'Defeat the tax and protect the right to consent.',
    underlyingAssumptions: ['Only their own representatives could tax them.[^RV04]'],
    internalDebates: ['Resistance ran from formal resolutions to street violence.[^rv2-2]'],
    homeFrontConstraints: ['Delegates still described themselves as loyal subjects.[^RV06]'],
  },
  causalChain: {
    decision: { actor: 'Parliament', action: 'It laid a direct tax on printed paper.', date: 'March 1765' },
    assumption: { premise: 'The colonies would pay a tax for their own defense.', blindSpot: 'Colonists saw consent as a basic right.' },
    result: { immediate: 'Protest and boycotts spread.', counterAction: 'Stamp distributors resigned.' },
    unintendedConsequence: 'Colonies and social groups learned to act together.',
    nextDecision: 'Could Britain raise money another way?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did Britain try again?', framing: 'Parliament still needed money and still claimed power. The next chapter follows new duties, soldiers in Boston and a deadly night in 1770.' },
  citations: ['RV04', 'RV06', 'RV05', 'rv2-1', 'rv2-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
