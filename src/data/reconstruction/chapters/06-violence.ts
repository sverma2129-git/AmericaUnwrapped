import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-violence',
  number: 6,
  timeframe: '1865–1876',
  leadImageId: 'klan-nast-1874',
  title: 'Terror and the courts',
  subtitle: 'The Ku Klux Klan, federal laws against it, Colfax and a Supreme Court ruling',
  summary:
    'The Ku Klux Klan used terror to stop Black people and their allies from voting. Congress passed laws against it, and President Grant used them. Violence went on. In 1873, a white force killed many Black men at Colfax, Louisiana. The Supreme Court then limited federal power to punish such attacks.',
  layout: 'layered',
  sideLabels: ['Federal protection', 'Violent resistance'],
  story: {
    objectives: {
      ah1: [
        'Describe what the Ku Klux Klan did and why',
        'Explain how the government fought the Klan',
        'Describe the Colfax Massacre and the court ruling after it',
      ],
      apush: [
        'Explain how violence stripped away African American rights (Topic 5.11)',
        'Explain how Supreme Court decisions limited Reconstruction (Topic 5.11)',
        'Explain the significance of a source’s point of view (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'klan',
        imageId: 'klan-nast-1874',
        kicker: '1865–1868',
        headline: 'The Ku Klux Klan',
        body: [
          'In 1865 a congressional investigator named Carl Schurz toured the South. He found that most white Southerners believed Black people would not work unless forced.[^rc6-4] Violence had kept slavery in place, and many white Southerners turned to it again.',
          'The Klan formed in Pulaski, Tennessee, as a club for former Confederate soldiers.[^rc6-1][^rc6-4] Soon “the Klan evolved into a terrorist organization.”[^RC17] By 1868 it had spread to nearly every former Confederate state, and similar groups, such as the Knights of the White Camellia, rose beside it. Members wore disguises and rode at night. They whipped teachers, burned schools and killed Republican voters and leaders.[^rc6-1][^rc6-4]',
        ],
        checkId: 'rc6-q1',
      },
      {
        id: 'why',
        kicker: '1868–1871',
        headline: 'Why they attacked',
        body: [
          'The violence had a goal. The Senate’s historians write that Klan members “terrorized black citizens for exercising their right to vote, running for public office, and serving on juries.”[^RC18] They also attacked freed people who tried to buy land.[^rc6-4]',
          'In one Mississippi county, Klansmen drowned thirty Black people at once. Thousands of people, Black and white, were whipped, raped or murdered, and white men were almost never punished for it.[^rc6-4] In 1869 Klansmen killed Joseph Adkins, a Georgia state senator. His widow, Sallie, wrote to President Grant asking him to protect people like her husband.[^rc6-4]',
        ],
        visual: { kind: 'quote', citationId: 'RC18' },
        checkId: 'rc6-q2',
      },
      {
        id: 'enforcement',
        imageId: 'grant-portrait',
        kicker: '1870–1871',
        headline: 'Grant strikes back',
        body: [
          'Congress passed the Enforcement Acts in 1870 and 1871. They made it a crime to deny Black citizens their rights and treated Klan violence as rebellion against the United States. The 1871 law, called the Ku Klux Klan Act, let the president use the army.[^rc6-2][^rc6-4]',
          'That fall, President Grant used these powers in South Carolina.[^rc6-2] The Klan was badly weakened, but other armed groups rose up.',
        ],
        checkId: 'rc6-q3',
      },
      {
        id: 'colfax',
        kicker: 'April 13, 1873',
        headline: 'Colfax',
        body: [
          'White mobs also attacked Black political power in towns and cities, from Memphis and New Orleans in 1866 to Hamburg, South Carolina, in 1876. White conservatives started nearly all of these riots, and most of the dead were Black.[^rc6-4]',
          'In Colfax, Louisiana, two sides claimed to have won an election. On Easter Sunday 1873 an armed white force attacked Black men defending the courthouse and set it on fire.[^rc6-3] At least 60 and perhaps 150 men died, nearly all of them Black.[^rc6-3] It was “the deadliest incident of racial and political violence during the Reconstruction era”.[^RC19]',
        ],
        checkId: 'rc6-q4',
      },
      {
        id: 'cruikshank',
        kicker: '1876',
        headline: 'The Court steps in',
        body: [
          'Federal lawyers charged some of the attackers. The case reached the Supreme Court. The Court said the 14th Amendment limits states, but “this adds nothing to the rights of one citizen as against another.”[^RC20]',
          'That left most attacks by private people to state courts. Southern states often would not act. By 1876 the federal government had largely stopped fighting the Klan and groups like it.[^rc6-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc6-q5',
      },
    ],
    debate: {
      question: 'Why did protection fail?',
      agreed: 'Congress passed laws against terror, and the Court later narrowed federal power.[^rc6-2][^RC20]',
      positions: [
        {
          label: 'Violence overwhelmed it',
          claim: 'Armed groups killed and frightened voters faster than the government could respond.',
          evidence: ['Klansmen attacked voters and leaders.[^rc6-1]', 'Dozens or more died at Colfax.[^rc6-3]'],
        },
        {
          label: 'The courts weakened it',
          claim: 'Rulings left victims to state governments that would not protect them.',
          evidence: ['The Court limited the 14th Amendment to state action.[^RC20]', 'Federal laws had worked when used with force.[^rc6-2]'],
        },
      ],
    },
    evidence: ['RC17', 'RC18', 'RC19', 'RC20'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Klan forms in Tennessee', date: '1865' },
            { label: 'Congress passes the Ku Klux Klan Act', date: 'April 1871' },
            { label: 'Grant uses the army in South Carolina', date: 'October 1871' },
            { label: 'A white force attacks at Colfax', date: 'April 1873' },
            { label: 'The Court rules in United States v. Cruikshank', date: '1876' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What was the Klan trying to do?',
          starters: ['The Klan attacked', 'Its goal was', 'This threatened'],
          checklist: ['Mentions violence', 'Mentions voting or office'],
          model: 'The Klan attacked Black citizens, teachers and Republicans. Its goal was to stop them from voting and holding office. This threatened the new governments.',
        },
        {
          kind: 'explain',
          prompt: 'How did the government respond, and with what limit?',
          starters: ['Congress passed', 'Grant', 'Later the Court'],
          checklist: ['Mentions a law or the army', 'Mentions the court ruling'],
          model: 'Congress passed the Enforcement Acts. Grant used the army in South Carolina. Later the Court limited federal power over private attackers.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC20',
          intro: 'Read this part of the Court’s opinion, then answer the questions.',
          questions: [
            { id: 'rc6-s1', question: 'What does the excerpt suggest the 14th Amendment limits?', options: ['Private citizens', 'Foreign nations', 'State governments rather than individuals', 'The army alone'], correctIndex: 2, rationale: 'It adds nothing to one citizen’s rights against another.' },
            { id: 'rc6-s2', question: 'What was the effect of this view?', options: ['Federal power to punish attackers shrank', 'Black voting was banned outright', 'The amendment was repealed', 'Southern states left again'], correctIndex: 0, rationale: 'Private violence was left to the states.' },
            { id: 'rc6-s3', question: 'Which event gave rise to this case?', options: ['The Memphis riot', 'The Colfax Massacre', 'The Panic of 1873', 'The election of 1876'], correctIndex: 1, rationale: 'The defendants were charged after Colfax.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC18',
          intro: 'Answer (a), (b), and (c) using the Senate’s summary.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the purpose of the violence in the excerpt.', model: 'It aimed to stop Black citizens from voting, running for office and serving on juries.' },
            { label: 'b', prompt: 'Briefly explain ONE federal response.', model: 'The Enforcement Acts let the president use the army against such groups.' },
            { label: 'c', prompt: 'Briefly explain ONE reason the response did not last.', model: 'Court rulings and fading Northern support weakened enforcement.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the relative importance of causes for the weakening of Black political rights.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the most important cause.' },
            { label: 'Context', hint: 'Black voting after 1867.' },
            { label: 'Cause one', hint: 'Terror by armed groups.' },
            { label: 'Cause two', hint: 'Supreme Court rulings.' },
            { label: 'Complexity', hint: 'Show how one cause fed another.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The Klan used terror against voters and officeholders.[^rc6-1]',
      'Federal laws weakened it, but violence continued and the Court narrowed federal power.[^rc6-2][^RC20]',
    ],
    keyEvents: [
      { date: '1865', title: 'Klan formed', detail: 'It begins in Pulaski, Tennessee.' },
      { date: '1871', title: 'Ku Klux Klan Act', detail: 'The president may use the army.' },
      { date: 'April 1873', title: 'Colfax Massacre', detail: 'Many Black men are killed.' },
      { date: '1876', title: 'Cruikshank', detail: 'The Court limits federal power.' },
    ],
  },
  washington: {
    keyActors: ['President Ulysses S. Grant', 'Congress', 'Federal prosecutors'],
    strategicObjective: 'Protect voters and punish political violence.',
    underlyingAssumptions: ['National law could reach groups that denied rights.[^rc6-2]'],
    internalDebates: ['How far federal power could go.[^RC20]'],
    homeFrontConstraints: ['The Court set limits.[^RC20]'],
  },
  hanoi: {
    keyActors: ['The Ku Klux Klan', 'Armed white groups'],
    strategicObjective: 'Drive Black voters and Republicans from power.',
    underlyingAssumptions: ['Fear would keep voters home.[^RC18]'],
    internalDebates: ['Whether to hide or act openly.[^rc6-3]'],
    homeFrontConstraints: ['Federal troops could be sent.[^rc6-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed laws against Klan violence.', date: '1870–1871' },
    assumption: { premise: 'Federal courts and troops could protect voters.', blindSpot: 'The will to enforce could fade.' },
    result: { immediate: 'The Klan was weakened.', counterAction: 'Other armed groups attacked openly.' },
    unintendedConsequence: 'A ruling that left victims to the states.',
    nextDecision: 'Would the North keep going?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Why did the North give up?',
    framing: 'Hard times, scandals and a disputed election changed what the country would fight for. Chapter 7 turns to 1877.',
  },
  citations: ['RC17', 'RC18', 'RC19', 'RC20', 'rc6-1', 'rc6-2', 'rc6-3', 'rc6-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
