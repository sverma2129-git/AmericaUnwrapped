import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-victory',
  number: 7,
  timeframe: '1864–1865',
  leadImageId: 'richmond-ruins-1865',
  title: 'Victory and loss',
  subtitle: 'Hard war, an election, a surrender, an amendment and a president killed',
  summary:
    'In 1864, Union armies pressed the South on every side. Sherman took Atlanta, and Lincoln won again. Lee surrendered in April 1865. Days later, Lincoln was shot and killed. By December, the 13th Amendment had ended slavery. At least 620,000 soldiers had died.',
  layout: 'layered',
  sideLabels: ['The Union', 'The South'],
  story: {
    objectives: {
      ah1: [
        'Describe how the Union won the war',
        'Explain Lincoln’s hopes for peace',
        'Describe what the war cost and what it changed',
      ],
      apush: [
        'Explain the factors behind Union victory (Topic 5.8)',
        'Explain how Lincoln’s leadership shaped the meaning of the war (Topic 5.8)',
        'Explain the historical situation of the Second Inaugural (Skill 2.A)',
      ],
    },
    beats: [
      {
        id: 'hard-war',
        imageId: 'sherman-railroad-1864',
        kicker: '1864',
        headline: 'War on every side',
        body: [
          'In early 1864 Lincoln put Ulysses S. Grant in charge of all Union armies. Grant and his generals fought what historians call hard war: they aimed to destroy the South’s farms, railroads and will to fight, not just its armies.[^cw7-7] In Virginia, Grant attacked Lee again and again, at the Wilderness, at Cold Harbor and finally at Petersburg, where his army dug in and cut off supplies to Richmond.[^cw7-7]',
          'Meanwhile William T. Sherman drove into Georgia and took Atlanta on September 2, 1864.[^cw7-1] When he ordered the people to leave the city, its leaders begged him to stop. He refused: “War is cruelty, and you cannot refine it”.[^CW30] Then he marched to the sea, wrecking railroads and supplies, and reached Savannah by Christmas.[^cw7-1][^cw7-7]',
        ],
        visual: { kind: 'quote', citationId: 'CW30' },
        checkId: 'cw7-q1',
      },
      {
        id: 'election',
        imageId: 'second-inaugural-1865',
        kicker: '1864–1865',
        headline: 'Lincoln again',
        body: [
          'By the summer of 1864 many Northerners were sick of the war, and Lincoln expected to lose. Antiwar Northern Democrats, whom Republicans called Copperheads, attacked Lincoln and the war.[^cw7-9] The Democrats ran George McClellan on a promise to seek an immediate peace. Then Atlanta fell, and Northern hopes rose. Soldiers voted heavily for Lincoln, and he won about 55 percent of the vote.[^cw7-6][^cw7-7]',
          'In his second inaugural address, in March 1865, Lincoln spoke plainly about slavery: “All knew that this interest was somehow the cause of the war.”[^CW31] Then he looked ahead to peace, “With malice toward none, with charity for all”.[^CW32] Malice means the wish to harm.',
        ],
        visual: { kind: 'quote', citationId: 'CW32' },
        checkId: 'cw7-q2',
      },
      {
        id: 'appomattox',
        imageId: 'appomattox-surrender-print',
        kicker: 'April 9, 1865',
        headline: 'Surrender',
        body: [
          'Richmond fell in early April. Lee’s hungry army was trapped. On April 9, 1865, Lee surrendered at Appomattox Court House, Virginia.[^cw7-2][^cw7-7]',
          'Grant’s terms were generous: “each officer and man will be allowed to return to their homes, not to be disturbed by United States authority so long as they observe their paroles and the laws in force where they may reside.”[^CW33] A parole is a promise not to fight again. About 28,000 Confederates went home, and other Southern armies gave up over the following weeks.[^cw7-2]',
        ],
        checkId: 'cw7-q3',
      },
      {
        id: 'assassination',
        kicker: 'April 14, 1865',
        headline: 'Lincoln is killed',
        body: [
          'Five days after the surrender, Lincoln went to a play at Ford’s Theatre in Washington. John Wilkes Booth, an actor who supported the South, shot him.[^cw7-1] Lincoln died the next morning.',
          'Vice President Andrew Johnson of Tennessee became president.[^cw7-7] Lincoln, who had called for charity toward the South, would not lead the peace.',
        ],
        checkId: 'cw7-q4',
      },
      {
        id: 'why-won',
        kicker: '1861–1865',
        headline: 'Why the North won',
        body: [
          'The North began with big advantages. It had more than 20 million people. The South had fewer than 9 million, and nearly 4 million of them were enslaved. The North also had most of the factories and railroads, and its farms fed its armies. Immigrants from Europe kept adding to its numbers.[^cw7-8]',
          'The South had to fight with less and less. The blockade cut off its cotton sales and its imports. Its government printed paper money, and prices soared. By 1864 it was short of soldiers, factories and food.[^cw7-8][^cw7-9] Grant understood that the Union could replace the men it lost, and the Confederacy could not.[^cw7-9]',
          'Slavery hurt the South abroad. Britain had ended slavery in 1833, and after the Emancipation Proclamation many Britons cheered for the Union.[^cw7-9] Still, the North’s victory was never certain. It had to invade and hold a huge region, and in the summer of 1864 most Northerners expected Lincoln to lose.[^cw7-8][^cw7-9]',
        ],
        checkId: 'cw7-q8',
      },
      {
        id: 'legacy',
        imageId: 'richmond-ruins-1865',
        kicker: 'December 1865',
        headline: 'What the war changed',
        body: [
          'Somewhere between 620,000 and 750,000 soldiers had died, about 2 percent of the population. Disease killed more of them than bullets did.[^cw7-3][^cw7-5] Much of the South lay in ruins.',
          'Congress had passed the 13th Amendment in January 1865, and the states ratified it in December.[^cw7-4] It says: “Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.”[^CW34] Slavery was over. What freedom would mean, and what rights would come with it, was the question Reconstruction would try to answer.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw7-q5',
      },
    ],
    debate: {
      question: 'Did hard war shorten the fighting, or just add suffering?',
      agreed: 'Sherman wrecked railroads and supplies in Georgia, and the war ended within months.[^cw7-1][^cw7-2] People judge the method differently.',
      positions: [
        {
          label: 'It helped end the war',
          claim: 'Destroying supplies and spirit left the South unable to keep fighting.',
          evidence: ['Atlanta’s fall helped Lincoln win again.[^cw7-1]', 'Sherman argued that war could not be made gentle.[^CW30]'],
        },
        {
          label: 'It went too far',
          claim: 'Forcing people from homes and wrecking property punished people who were not soldiers.',
          evidence: ['Atlanta’s leaders protested the order to leave.[^CW30]', 'Lee’s army surrendered on mild terms, which shows another way to treat a foe.[^CW33]'],
        },
      ],
    },
    evidence: ['CW30', 'CW31', 'CW32', 'CW33', 'CW34'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Sherman takes Atlanta', date: 'September 1864' },
            { label: 'Lincoln gives his second inaugural', date: 'March 1865' },
            { label: 'Lee surrenders', date: 'April 9, 1865' },
            { label: 'Lincoln is shot', date: 'April 14, 1865' },
            { label: 'The 13th Amendment is ratified', date: 'December 1865' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What kind of peace did Lincoln seem to want?',
          starters: ['Lincoln said', 'This means', 'Grant’s terms'],
          checklist: ['Mentions charity or no malice', 'Gives an example'],
          model: 'Lincoln said the nation should act with malice toward none. This means he did not want revenge. Grant’s terms also let soldiers go home.',
        },
        {
          kind: 'explain',
          prompt: 'Name two ways the war changed the country.',
          starters: ['First, the war', 'Second', 'A question left open was'],
          checklist: ['Mentions the end of slavery', 'Mentions loss of life or destruction'],
          model: 'First, the war ended slavery through the 13th Amendment. Second, it cost at least 620,000 soldiers their lives. A question left open was what rights freed people would have.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW31',
          intro: 'Read this line from the Second Inaugural, then answer the questions.',
          questions: [
            { id: 'cw7-s1', question: 'What does “this interest” refer to in the speech?', options: ['Slavery', 'The tariff', 'The national bank', 'Western railroads'], correctIndex: 0, rationale: 'The sentences just before speak of the enslaved.' },
            { id: 'cw7-s2', question: 'Which earlier statement shows a shift in emphasis?', options: ['The Monroe Doctrine', 'Washington’s Farewell Address', 'Lincoln’s 1862 letter to Greeley', 'The Kentucky Resolutions'], correctIndex: 2, rationale: 'In 1862 he had put the Union first.' },
            { id: 'cw7-s3', question: 'Which period followed?', options: ['The Progressive Era', 'Reconstruction', 'The Market Revolution', 'The New Deal'], correctIndex: 1, rationale: 'Reconstruction began as the war ended.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW34',
          intro: 'Answer (a), (b), and (c) using the 13th Amendment.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the amendment does.', model: 'It bans slavery and forced service, except as punishment for a crime.' },
            { label: 'b', prompt: 'Briefly explain why it was needed after the Emancipation Proclamation.', model: 'The proclamation did not cover the whole country.' },
            { label: 'c', prompt: 'Briefly explain ONE limit on freedom that remained.', model: 'The crime exception was later used to force many Black people to work.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the relative importance of factors that led to Union victory.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the factor that mattered most.' },
            { label: 'Context', hint: 'The strengths each side had in 1861.' },
            { label: 'Evidence', hint: 'Industry, Black soldiers, Vicksburg and Sherman.' },
            { label: 'Other factors', hint: 'Leadership and politics, including the 1864 election.' },
            { label: 'Complexity', hint: 'Show how factors depended on each other.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Sherman took Atlanta, and Lincoln won again in 1864.[^cw7-1] Lee surrendered in April 1865.[^cw7-2]',
      'Lincoln was killed days later, and the 13th Amendment ended slavery in December.[^cw7-1][^cw7-4]',
    ],
    keyEvents: [
      { date: 'Sep 2, 1864', title: 'Atlanta', detail: 'Sherman captures the city.' },
      { date: 'Mar 4, 1865', title: 'Second inaugural', detail: 'Lincoln calls for charity in peace.' },
      { date: 'Apr 9, 1865', title: 'Appomattox', detail: 'Lee surrenders to Grant.' },
      { date: 'Apr 14, 1865', title: 'Assassination', detail: 'Booth shoots Lincoln.' },
      { date: 'Dec 6, 1865', title: '13th Amendment', detail: 'Slavery is ended across the country.' },
    ],
  },
  washington: {
    keyActors: ['Abraham Lincoln', 'Ulysses S. Grant', 'William T. Sherman'],
    strategicObjective: 'End the rebellion and bring the states back.',
    underlyingAssumptions: ['Mild terms could help heal the country.[^CW33]'],
    internalDebates: ['How harsh war should be.[^CW30]'],
    homeFrontConstraints: ['Lincoln had to win an election in wartime.[^cw7-1]'],
  },
  hanoi: {
    keyActors: ['Robert E. Lee', 'Atlanta’s city leaders', 'John Wilkes Booth'],
    strategicObjective: 'Hold out for independence.',
    underlyingAssumptions: ['Northern voters might give up.[^cw7-1]'],
    internalDebates: ['Whether to keep fighting after Richmond fell.[^cw7-2]'],
    homeFrontConstraints: ['Railroads and supplies were being destroyed.[^cw7-1]'],
  },
  causalChain: {
    decision: { actor: 'Union commanders', action: 'They attacked armies and supplies at once.', date: '1864' },
    assumption: { premise: 'The South could not replace its losses.', blindSpot: 'The peace would be as hard as the war.' },
    result: { immediate: 'Lee surrendered.', counterAction: 'Booth killed Lincoln.' },
    unintendedConsequence: 'A new president would lead the peace.',
    nextDecision: 'What would freedom mean?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How would the country be put back together?',
    framing: 'That question is Reconstruction, the next unit of American history.',
  },
  citations: ['CW30', 'CW31', 'CW32', 'CW33', 'CW34', 'cw7-1', 'cw7-2', 'cw7-3', 'cw7-4', 'cw7-5', 'cw7-6', 'cw7-7', 'cw7-8', 'cw7-9'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
