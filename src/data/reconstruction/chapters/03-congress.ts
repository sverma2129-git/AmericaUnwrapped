import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-congress',
  number: 3,
  timeframe: '1866–1868',
  leadImageId: 'impeachment-trial-1868',
  title: 'Congress takes over',
  subtitle: 'The 14th Amendment, army rule in the South and a president on trial',
  summary:
    'After deadly attacks on Black communities in 1866, Congress acted. The 14th Amendment made people born in the country citizens and promised equal protection. In 1867, Congress put the South under army districts and required Black men’s votes. It impeached Johnson, who stayed in office by one vote.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Congress', 'President Johnson'],
  story: {
    objectives: {
      ah1: [
        'Explain what the 14th Amendment did',
        'Describe the Reconstruction Acts of 1867',
        'Explain why Johnson was impeached',
      ],
      apush: [
        'Explain debates over new definitions of citizenship (Topic 5.10)',
        'Explain how Congress changed the balance of power with the president (Topic 5.10)',
        'Explain how claims or evidence support a source’s argument (Skill 3.D)',
      ],
    },
    beats: [
      {
        id: 'violence-1866',
        imageId: 'memphis-riot-1866',
        kicker: '1866',
        headline: 'Memphis and New Orleans',
        body: [
          'Chapter 2 showed President Andrew Johnson’s plan. He pardoned most former Confederates and let Southern states rebuild their governments quickly. Many planters and Confederate leaders returned to power.[^rc3-4]',
          'Those new governments passed Black Codes, laws that limited where freed people could live and work.[^rc3-5] Johnson even vetoed a civil rights bill, though Congress passed it anyway.[^rc3-6]',
          'Then violence made things worse. In May 1866, white mobs in Memphis attacked Black residents. Dozens died, and churches and schools burned. In July, a mob in New Orleans attacked a meeting about Black voting rights.[^rc3-1]',
          'The news shocked many in the North. To many Northerners, Johnson’s plan left freed people with no protection. That fall, voters sent more Republicans to Congress, and Congress took charge of Reconstruction.',
        ],
        checkId: 'rc3-q1',
      },
      {
        id: 'citizens',
        kicker: '1866–1868',
        headline: 'The 14th Amendment',
        body: [
          'Congress wrote rights into the Constitution. The 14th Amendment says: “All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside.”[^RC09]',
          'Naturalized means made a citizen by law. This undid the Dred Scott ruling. That ruling had said Black people could not be citizens.',
        ],
        visual: { kind: 'quote', citationId: 'RC10' },
        checkId: 'rc3-q2',
      },
      {
        id: 'equal',
        kicker: '1868',
        headline: 'Equal protection',
        body: [
          'The amendment also limited the states. No state could take life, liberty or property without fair legal steps. A state also could not “deny to any person within its jurisdiction the equal protection of the laws.”[^RC10]',
          'These words would matter in many later cases. The most famous came in 1954. In Brown v. Board of Education, the Supreme Court ruled that separate public schools for Black and white children denied Black children the equal protection of the laws.[^rc3-7]',
        ],
        checkId: 'rc3-q3',
      },
      {
        id: 'acts',
        imageId: 'thaddeus-stevens',
        kicker: '1867',
        headline: 'The Reconstruction Acts',
        body: [
          'Radical Republicans were a group within the Republican Party with roots in the fight against slavery. Led by Thaddeus Stevens in the House and Charles Sumner in the Senate, they wanted the national government to guarantee equal rights for freed people. They were a minority in their party, but they drove Congress’s plan.[^rc3-2]',
          'In 1867, Congress passed the Reconstruction Acts. They split the South into five districts run by the army.[^rc3-2]',
          'To return to Congress, a state had to approve the 14th Amendment, write a new constitution and let Black men vote.[^rc3-2] That was the big difference from Johnson’s plan: the South now had to protect Black rights before it could come back.',
        ],
        checkId: 'rc3-q4',
      },
      {
        id: 'impeachment',
        imageId: 'impeachment-trial-1868',
        kicker: '1868',
        headline: 'Impeachment',
        body: [
          'Johnson fought Congress at every step. To protect its plan, Congress passed the Tenure of Office Act. It said the president could not fire certain officials without the Senate’s approval. Edwin Stanton, the secretary of war, was an ally of the Radicals and opposed Johnson’s plan. Johnson fired him anyway. To Congress, that broke the law.[^rc3-3]',
          'In February 1868, the House impeached him.[^rc3-3] To impeach means to formally charge an official with wrongdoing. The Senate then holds a trial.',
          'The vote was 35 to 19 to convict, one short of the two-thirds needed. Johnson stayed in office until his term ended.[^rc3-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc3-q5',
      },
      {
        id: 'alaska',
        kicker: '1867',
        headline: 'Seward’s Icebox',
        body: [
          'While Congress fought Johnson, his secretary of state, William Seward, looked abroad. Russia offered to sell Alaska. On March 30, 1867, Seward agreed to pay $7.2 million. For less than 2 cents an acre, the country gained nearly 600,000 square miles.[^rc3-8]',
          'Opponents mocked the deal as Seward’s Folly or Seward’s Icebox. They kept at it, the National Archives says, “until 1896, when the great Klondike Gold Strike convinced even the harshest critics that Alaska was a valuable addition to American territory.”[^RC25]',
        ],
        checkId: 'rc3-q8',
      },
    ],
    debate: {
      question: 'Was impeaching Johnson justified?',
      agreed: 'Johnson fired his secretary of war, and the Senate fell one vote short of removing him.[^rc3-3]',
      positions: [
        {
          label: 'Yes, it was needed',
          claim: 'Johnson was blocking laws meant to protect freed people and defying Congress.',
          evidence: ['He fired Stanton despite a law against it.[^rc3-3]', 'Violence in 1866 showed the cost of weak protection.[^rc3-1]'],
        },
        {
          label: 'No, it went too far',
          claim: 'Removing a president over a policy fight would weaken the office.',
          evidence: ['Most charges turned on one disputed law.[^rc3-3]', 'Enough senators voted to acquit to keep him in office.[^rc3-3]'],
        },
      ],
    },
    evidence: ['RC09', 'RC10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Mobs attack Black residents in Memphis', date: 'May 1866' },
            { label: 'Congress sends the 14th Amendment to the states', date: 'June 1866' },
            { label: 'The Reconstruction Acts begin', date: '1867' },
            { label: 'The House impeaches Johnson', date: 'February 1868' },
            { label: 'The 14th Amendment is ratified', date: 'July 1868' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did the 14th Amendment change?',
          starters: ['It made', 'It stopped states from', 'This mattered because'],
          checklist: ['Mentions citizenship', 'Mentions equal protection'],
          model: 'It made people born in the country citizens. It stopped states from denying equal protection of the laws. This mattered because states had been passing laws against Black people.',
        },
        {
          kind: 'explain',
          prompt: 'What did the Reconstruction Acts require?',
          starters: ['Congress divided', 'Each state had to', 'The result was'],
          checklist: ['Mentions army districts', 'Mentions Black male voting'],
          model: 'Congress divided the South into army districts. Each state had to approve the 14th Amendment and let Black men vote. The result was new governments with Black voters.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC09',
          intro: 'Read this part of the 14th Amendment, then answer the questions.',
          questions: [
            { id: 'rc3-s1', question: 'Which earlier ruling did this overturn?', options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Dred Scott v. Sandford', 'Gibbons v. Ogden'], correctIndex: 2, rationale: 'That ruling denied citizenship to Black people.' },
            { id: 'rc3-s2', question: 'What did it change about federal power?', options: ['It set a national rule for citizenship', 'It left citizenship to each state', 'It ended federal courts', 'It gave the president new war powers'], correctIndex: 0, rationale: 'States could no longer decide who was a citizen.' },
            { id: 'rc3-s3', question: 'Which later movement relied on this amendment?', options: ['The temperance movement', 'The Populist revolt', 'The conservation movement', 'The 20th-century civil rights movement'], correctIndex: 3, rationale: 'Courts used it against segregation.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC10',
          intro: 'Answer (a), (b), and (c) using the equal protection clause.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the excerpt forbids.', model: 'It forbids a state from denying any person equal protection of the laws.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Congress wrote it.', model: 'Southern Black Codes treated Black residents differently from white residents.' },
            { label: 'c', prompt: 'Briefly explain ONE limit on its effect in the 1800s.', model: 'The Supreme Court read it narrowly and let much discrimination stand.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Congress changed the balance of power from 1866 to 1868.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the balance moved.' },
            { label: 'Context', hint: 'Johnson’s quick restoration of the states.' },
            { label: 'Cause', hint: 'Vetoes, Black Codes and violence.' },
            { label: 'Effect', hint: 'Overrides, army districts and impeachment.' },
            { label: 'Complexity', hint: 'Johnson survived, so there were limits.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Equal protection',
    dateline: 'July 1868',
    location: 'The United States Constitution',
    quote: 'nor deny to any person within its jurisdiction the equal protection of the laws.',
    quoteCitationId: 'RC10',
    quoteSpeaker: 'The 14th Amendment',
    quoteContext: 'Section 1, on what states may not do',
  },
  whatHappened: {
    narrative: [
      'Attacks on Black communities in 1866 turned many Northerners against Johnson’s plan.[^rc3-1]',
      'Congress passed the 14th Amendment and the Reconstruction Acts, then impeached Johnson.[^RC09][^rc3-2][^rc3-3]',
    ],
    keyEvents: [
      { date: 'May 1866', title: 'Memphis', detail: 'White mobs attack Black residents.' },
      { date: '1867', title: 'Reconstruction Acts', detail: 'Five army districts and Black male voting.' },
      { date: 'Feb 1868', title: 'Impeachment', detail: 'The House charges Johnson.' },
      { date: 'July 1868', title: '14th Amendment', detail: 'Citizenship and equal protection are added.' },
    ],
  },
  washington: {
    keyActors: ['Thaddeus Stevens', 'Republicans in Congress'],
    strategicObjective: 'Protect freed people and remake Southern governments.',
    underlyingAssumptions: ['Black voting would help secure loyal states.[^rc3-2]'],
    internalDebates: ['How far to go against the president.[^rc3-3]'],
    homeFrontConstraints: ['Removal needed two thirds of the Senate.[^rc3-3]'],
  },
  hanoi: {
    keyActors: ['President Andrew Johnson', 'Edwin Stanton'],
    strategicObjective: 'Keep presidential control of Reconstruction.',
    underlyingAssumptions: ['A president could choose his own officers.[^rc3-3]'],
    internalDebates: ['Whether to defy the Tenure of Office Act.[^rc3-3]'],
    homeFrontConstraints: ['Republicans held a large majority.[^rc3-3]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed the Reconstruction Acts.', date: '1867' },
    assumption: { premise: 'New voters and new constitutions would remake the South.', blindSpot: 'Opponents would turn to violence.' },
    result: { immediate: 'Black men registered and voted.', counterAction: 'Secret groups attacked voters.' },
    unintendedConsequence: 'Impeachment became a test of presidential power.',
    nextDecision: 'What would Black voters do with power?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What changed when Black men could vote?',
    framing: 'Within a few years, Black men held office across the South. Chapter 4 turns to voting, officeholding and the fight over women’s suffrage.',
  },
  citations: ['RC09', 'RC10', 'rc3-1', 'rc3-2', 'rc3-3', 'rc3-4', 'rc3-5', 'rc3-6', 'rc3-7', 'RC25', 'rc3-8'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
