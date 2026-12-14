import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-johnson',
  number: 2,
  timeframe: '1863–1866',
  leadImageId: 'andrew-johnson-portrait',
  title: 'Johnson’s plan and the Black Codes',
  subtitle: 'Easy pardons, new laws that limited freedom and a fight with Congress',
  summary:
    'President Andrew Johnson let Southern states return on easy terms. He pardoned many former Confederates. The new state governments passed Black Codes that limited how Black people could live and work. Congress answered with a civil rights bill. Johnson vetoed it, and Congress passed it anyway.',
  layout: 'layered',
  sideLabels: ['Johnson and white Southern leaders', 'Congress and Black Americans'],
  story: {
    objectives: {
      ah1: [
        'Compare Lincoln’s wartime plan with the plan Congress wanted',
        'Describe Johnson’s plan for the South',
        'Explain what the Black Codes did',
        'Explain why Congress and the president fought',
      ],
      apush: [
        'Explain how Reconstruction changed relations between states and the federal government (Topic 5.10)',
        'Explain the effects of government policy on freed people (Topic 5.10)',
        'Explain how evidence supports a source’s argument (Skill 3.D)',
      ],
    },
    beats: [
      {
        id: 'wartime-plans',
        kicker: '1863–1864',
        headline: 'Lincoln’s plan and Congress’s plan',
        body: [
          'Planning for peace began during the war. In December 1863 Lincoln offered the Ten Percent Plan. When one in ten of a state’s prewar voters swore loyalty, they could form a new state government. Lincoln hoped it would pull states away from the Confederacy, and governments under the plan formed in Louisiana, Tennessee and Arkansas.[^rc2-4][^rc2-6]',
          'Radical Republicans in Congress thought the plan was far too easy on men who had fought the Union. In 1864 they passed the Wade-Davis Bill. A majority of a state’s white men would have to swear loyalty, and only men who swore they had never willingly helped the Confederacy could vote.[^rc2-5][^rc2-6] Lincoln let the bill die without signing it after Congress went home, a move called a pocket veto.[^rc2-4]',
        ],
        checkId: 'rc2-q8',
      },
      {
        id: 'pardons',
        imageId: 'andrew-johnson-portrait',
        kicker: '1865',
        headline: 'A quick return',
        body: [
          'Andrew Johnson became president when Lincoln died. He was a Tennessee Democrat who believed in states’ rights, and he was openly racist. His plan asked little of the South. Each state had to cancel its secession, refuse to pay Confederate debts and ratify the 13th Amendment. Otherwise it could run its own affairs.[^rc2-6]',
          'Johnson offered pardons to most Southerners who swore loyalty. A pardon forgave them and restored their rights. Rich planters, with more than $20,000 in property, had to ask him one by one.[^rc2-1][^rc2-6] He pardoned thousands, and many old Confederate leaders soon ran their states again.[^rc2-1]',
        ],
        checkId: 'rc2-q1',
      },
      {
        id: 'codes',
        imageId: 'selling-a-freedman-1867',
        kicker: 'Late 1865',
        headline: 'The Black Codes',
        body: [
          'The new state governments passed laws called Black Codes. South Carolina and Mississippi went first. The codes let Black Southerners marry, own property and sign contracts. They also barred them from juries, refused to let them testify against white people and bound orphans to their former owners as apprentices.[^rc2-6]',
          'Mississippi made Black residents carry proof of a home or a job. A man without it could be arrested and fined, and if he could not pay, the sheriff could rent him out to whoever paid the fine.[^rc2-2][^rc2-6] One rule said that “if the laborer shall quit the service of the employer before expiration of his term of service without good cause, he shall forfeit his wages for that year”.[^RC05] Forfeit means lose.',
        ],
        visual: { kind: 'quote', citationId: 'RC06' },
        checkId: 'rc2-q2',
      },
      {
        id: 'demand',
        kicker: '1865',
        headline: 'What Black leaders asked',
        body: [
          'Black leaders had asked for the vote before the war ended. In January 1865 Frederick Douglass spoke to an antislavery meeting in Boston. He said Black men needed to be free to vote, study and work. “If you see him going to the ballot box, let him alone, don’t disturb him!”[^RC07]',
          'Under Johnson’s plan, Southern states ignored that demand. None gave Black men the vote. When their newly elected members arrived in Washington, Republicans in Congress refused to seat them.[^rc2-6]',
        ],
        checkId: 'rc2-q3',
      },
      {
        id: 'veto',
        kicker: 'March 1866',
        headline: 'The veto',
        body: [
          'Many in Congress thought the South was bringing slavery back in a new form. They passed a civil rights bill in 1866. It made everyone born in the United States a citizen, except American Indians.[^rc2-3][^rc2-6]',
          'Johnson vetoed it. He called it “another step, or rather a stride, toward centralization and the concentration of all legislative power in the national Government”.[^RC08] Centralization means moving power to the center.',
        ],
        checkId: 'rc2-q4',
      },
      {
        id: 'override',
        kicker: 'April 1866',
        headline: 'Congress overrides',
        body: [
          'Congress passed the bill again with enough votes to beat the veto.[^rc2-3] This is called an override.',
          'It was a turning point. Congress, not the president, was now starting to lead Reconstruction.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc2-q5',
      },
    ],
    debate: {
      question: 'Who should decide how the South returned?',
      agreed: 'Johnson pardoned thousands, and Congress passed a civil rights bill over his veto.[^rc2-1][^rc2-3]',
      positions: [
        {
          label: 'Johnson’s view',
          claim: 'States should run their own affairs, and the national government should not take on new power.',
          evidence: ['He called the civil rights bill a stride toward centralization.[^RC08]', 'He let states return quickly with pardoned leaders.[^rc2-1]'],
        },
        {
          label: 'The view in Congress',
          claim: 'The national government had to protect freed people when states would not.',
          evidence: ['Black Codes punished workers who quit.[^RC05]', 'Congress made people born here citizens.[^rc2-3]'],
        },
      ],
    },
    evidence: ['RC05', 'RC06', 'RC07', 'RC08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Douglass demands the right to vote', date: 'January 1865' },
            { label: 'Johnson begins pardoning former Confederates', date: 'Summer 1865' },
            { label: 'Mississippi passes its Black Code', date: 'November 1865' },
            { label: 'Johnson vetoes the civil rights bill', date: 'March 1866' },
            { label: 'Congress overrides the veto', date: 'April 1866' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the Black Codes limit freedom?',
          starters: ['The codes required', 'They punished', 'This mattered because'],
          checklist: ['Mentions work or contract rules', 'Mentions a punishment or ban'],
          model: 'The codes required proof of a home or job. They punished workers who quit by taking their pay. This mattered because it kept people tied to employers, much as before.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Congress break with Johnson?',
          starters: ['Johnson had', 'Congress wanted', 'The fight came when'],
          checklist: ['Mentions pardons or Black Codes', 'Mentions the veto'],
          model: 'Johnson had let old leaders return, and they passed Black Codes. Congress wanted to protect freed people. The fight came when Johnson vetoed the civil rights bill.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC06',
          intro: 'Read this part of Mississippi’s law, then answer the questions.',
          questions: [
            { id: 'rc2-s1', question: 'What does the excerpt allow?', options: ['Workers to change jobs freely', 'People to seize a worker who left', 'Courts to free apprentices', 'The Bureau to set wages'], correctIndex: 1, rationale: 'Any person could carry a worker back.' },
            { id: 'rc2-s2', question: 'Which earlier law did this most resemble?', options: ['The Homestead Act', 'The Morrill Act', 'The Missouri Compromise', 'The Fugitive Slave Act'], correctIndex: 3, rationale: 'Both let people capture and return a worker.' },
            { id: 'rc2-s3', question: 'How did Congress respond to laws like this?', options: ['With civil rights laws and an amendment', 'By ending the Freedmen’s Bureau', 'By approving the new governments', 'With a tariff'], correctIndex: 0, rationale: 'It passed the 1866 act and the 14th Amendment.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC08',
          intro: 'Answer (a), (b), and (c) using Johnson’s veto message.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Johnson’s objection.', model: 'He said the bill moved too much power to the national government.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Congress disagreed.', model: 'Southern states were using Black Codes to limit the freedom of Black residents.' },
            { label: 'c', prompt: 'Briefly explain ONE result of this disagreement.', model: 'Congress overrode the veto and took control of Reconstruction.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Johnson’s policies preserved the old order in the South.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much stayed the same.' },
            { label: 'Context', hint: 'The end of the war and of slavery.' },
            { label: 'Continuity', hint: 'Old leaders and Black Codes.' },
            { label: 'Change', hint: 'Slavery itself was now illegal.' },
            { label: 'Complexity', hint: 'Show how Congress pushed back.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Johnson restored Southern states quickly.[^rc2-1] The new governments passed Black Codes.[^rc2-2]',
      'Congress passed a civil rights law over his veto.[^rc2-3]',
    ],
    keyEvents: [
      { date: 'Dec 1863', title: 'Ten Percent Plan', detail: 'Lincoln offers easy terms for states that return.' },
      { date: '1864', title: 'Wade-Davis Bill', detail: 'Congress passes a harder plan, and Lincoln pocket vetoes it.' },
      { date: 'April 1865', title: 'Johnson takes office', detail: 'Lincoln’s vice president becomes president.' },
      { date: 'Nov 1865', title: 'Black Codes', detail: 'Mississippi limits how Black people live and work.' },
      { date: 'Mar 1866', title: 'Veto', detail: 'Johnson rejects the civil rights bill.' },
      { date: 'April 1866', title: 'Override', detail: 'Congress passes it anyway.' },
    ],
  },
  washington: {
    keyActors: ['President Andrew Johnson', 'Southern state lawmakers'],
    strategicObjective: 'Restore the states quickly and keep white control of the South.',
    underlyingAssumptions: ['States should manage their own affairs.[^RC08]'],
    internalDebates: ['Which former Confederates to pardon.[^rc2-1]'],
    homeFrontConstraints: ['Congress could override a veto.[^rc2-3]'],
  },
  hanoi: {
    keyActors: ['Republicans in Congress', 'Frederick Douglass', 'Black workers'],
    strategicObjective: 'Protect freed people and secure equal rights.',
    underlyingAssumptions: ['Freedom needed rights that law would protect.[^RC07]'],
    internalDebates: ['How far national power should reach.[^RC08]'],
    homeFrontConstraints: ['Black Southerners had no vote yet.[^RC07]'],
  },
  causalChain: {
    decision: { actor: 'President Johnson', action: 'He restored the Southern states on easy terms.', date: '1865' },
    assumption: { premise: 'Loyal state governments would settle things.', blindSpot: 'Old leaders would limit Black freedom.' },
    result: { immediate: 'States passed Black Codes.', counterAction: 'Congress passed civil rights laws over his vetoes.' },
    unintendedConsequence: 'Congress took over Reconstruction.',
    nextDecision: 'How could these rights be made permanent?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How could rights be made to last?',
    framing: 'A law can be repealed. An amendment is much harder to undo. Chapter 3 turns to the 14th Amendment and impeachment.',
  },
  citations: ['RC05', 'RC06', 'RC07', 'RC08', 'rc2-1', 'rc2-2', 'rc2-3', 'rc2-4', 'rc2-5', 'rc2-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
