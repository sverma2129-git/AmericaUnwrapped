import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-secession',
  number: 3,
  timeframe: '1858–1861',
  leadImageId: 'lincoln-inauguration-1861',
  title: 'From John Brown to secession',
  subtitle: 'A warning, a raid, an election and states that left the Union',
  summary:
    'In 1858, Abraham Lincoln warned that the country could not stay split over slavery. In 1859, John Brown raided Harpers Ferry to start an uprising. In 1860, Lincoln won the presidency. Southern states then began to leave the Union. Their own statements point to slavery as the reason.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Lincoln and the Union', 'The seceding states'],
  story: {
    objectives: {
      ah1: [
        'Describe John Brown’s raid and why it frightened the South',
        'Explain why Lincoln’s election led states to leave',
        'Use the states’ own words to explain why they seceded',
      ],
      apush: [
        'Explain the political causes of the Civil War (Topic 5.6)',
        'Describe the effects of Lincoln’s election (Topic 5.7)',
        'Explain the point of view of a secession declaration (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'house-divided',
        kicker: 'June 16, 1858',
        headline: 'A house divided',
        body: [
          'Lincoln was a lawyer from Illinois. He was running for the Senate against Stephen Douglas. He opened with a warning from the Bible. “A house divided against itself cannot stand.”[^CW10]',
          'He lost that race. But his debates with Douglas made him known across the country.',
        ],
        visual: { kind: 'quote', citationId: 'CW10' },
        checkId: 'cw3-q1',
      },
      {
        id: 'harpers-ferry',
        imageId: 'john-brown-1859',
        kicker: 'October–December 1859',
        headline: 'John Brown’s raid',
        body: [
          'John Brown believed slavery had to be fought with force. On October 16, 1859, he and his men raided a federal arsenal at Harpers Ferry. An arsenal is a place where guns are stored.[^cw3-1]',
          'He hoped to spark a slave uprising. It did not happen. Marines led by Robert E. Lee put down the raid. Brown was hanged on December 2.[^cw3-1]',
          'That day he handed a note to his jailer. “I John Brown am now quite certain that the crimes of this guilty, land: will never be purged away; but with Blood.”[^CW11] Some in the North praised him. Many in the South were terrified.',
        ],
        checkId: 'cw3-q2',
      },
      {
        id: 'election',
        imageId: 'lincoln-1860',
        kicker: 'November 1860',
        headline: 'Lincoln wins',
        body: [
          'The Republicans chose Lincoln in 1860. The Democrats split. Lincoln won with 180 votes in the Electoral College.[^cw3-2]',
          'He wanted to stop slavery from spreading. He did not run on ending it in the South. Many Southern leaders still saw his win as a threat.',
        ],
        checkId: 'cw3-q3',
      },
      {
        id: 'secession',
        kicker: 'December 1860–1861',
        headline: 'States leave',
        body: [
          'South Carolina left first, on December 20, 1860. Six more states followed by spring.[^cw3-3] Leaving the Union is called secession.',
          'The states gave their reasons. South Carolina pointed to “an increasing hostility on the part of the non-slaveholding States to the institution of slavery”.[^CW13] Mississippi was blunt. “Our position is thoroughly identified with the institution of slavery”.[^CW14]',
          'They formed the Confederate States. Their vice president, Alexander Stephens, said the new government was built on an idea. He said “its corner-stone rests, upon the great truth that the negro is not equal to the white man”.[^CW15]',
        ],
        visual: { kind: 'quote', citationId: 'CW14' },
        checkId: 'cw3-q4',
      },
      {
        id: 'inaugural',
        imageId: 'lincoln-inauguration-1861',
        kicker: 'March 4, 1861',
        headline: 'Lincoln takes office',
        body: [
          'Lincoln tried to calm the South. He repeated words he had used before. “I have no purpose, directly or indirectly, to interfere with the institution of slavery in the States where it exists.”[^CW12]',
          'But he did not accept that states could leave. The question was now what would happen to federal forts in the South.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw3-q5',
      },
    ],
    debate: {
      question: 'Did the South secede over slavery or over states’ rights?',
      agreed: 'Seven states left after Lincoln’s election.[^cw3-3] Later writers have argued about why.',
      positions: [
        {
          label: 'Slavery was the cause',
          claim: 'The states said so themselves. The right they wanted to protect was the right to hold people as property.',
          evidence: ['Mississippi tied its position to slavery.[^CW14]', 'Stephens said the new government rested on racial inequality.[^CW15]'],
        },
        {
          label: 'States’ rights were the cause',
          claim: 'Southerners argued that states had made the Union and could leave it when the bargain was broken.',
          evidence: ['South Carolina’s declaration complained that other states had broken their duties.[^CW13]', 'That complaint was about laws that protected slavery.[^CW13]'],
        },
      ],
    },
    evidence: ['CW10', 'CW11', 'CW12', 'CW13', 'CW14', 'CW15'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Lincoln gives the House Divided speech', date: 'June 1858' },
            { label: 'John Brown raids Harpers Ferry', date: 'October 1859' },
            { label: 'Lincoln wins the presidency', date: 'November 1860' },
            { label: 'South Carolina secedes', date: 'December 1860' },
            { label: 'Lincoln takes office', date: 'March 1861' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did John Brown’s raid matter so much?',
          starters: ['Brown tried to', 'In the South', 'In the North'],
          checklist: ['Mentions the aim of an uprising', 'Mentions different reactions'],
          model: 'Brown tried to start a slave uprising. In the South, people feared more attacks. In the North, some saw him as a hero, so the two sides trusted each other even less.',
        },
        {
          kind: 'explain',
          prompt: 'Use a state’s own words to explain why it seceded.',
          starters: ['Mississippi wrote that', 'This shows', 'The state feared'],
          checklist: ['Quotes or restates a declaration', 'Connects it to slavery'],
          model: 'Mississippi wrote that its position was identified with slavery. This shows slavery was central to its choice. The state feared that a Republican president would threaten it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW13',
          intro: 'Read this part of South Carolina’s declaration, then answer the questions.',
          questions: [
            { id: 'cw3-s1', question: 'What complaint does the excerpt make?', options: ['That Northern states had grown hostile to slavery', 'That tariffs on British goods were far too low', 'That the capital should move to Charleston', 'That Congress had refused to annex Texas'], correctIndex: 0, rationale: 'It names hostility to the institution of slavery.' },
            { id: 'cw3-s2', question: 'Which event most directly led to this document?', options: ['The War of 1812', 'The Louisiana Purchase', 'Lincoln’s election in 1860', 'The ending of Reconstruction'], correctIndex: 2, rationale: 'The state seceded weeks after the election.' },
            { id: 'cw3-s3', question: 'Which federal law did many Northerners resist in this period?', options: ['The Homestead Act', 'The Fugitive Slave Act', 'The Judiciary Act of 1789', 'The Embargo Act'], correctIndex: 1, rationale: 'Resistance to it fed Southern complaints.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW12',
          intro: 'Answer (a), (b), and (c) using the words from Lincoln’s inaugural address.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Lincoln’s promise.', model: 'He said he would not interfere with slavery in states where it already existed.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Southern leaders did not trust it.', model: 'His party opposed the spread of slavery, which they saw as a long-term threat.' },
            { label: 'c', prompt: 'Briefly explain ONE way his policy on slavery later changed.', model: 'In 1863 the Emancipation Proclamation declared people in rebelling areas free.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the election of 1860 caused the Civil War.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say whether the election was a cause or a trigger.' },
            { label: 'Context', hint: 'The fights of the 1850s.' },
            { label: 'Evidence', hint: 'Secession declarations and Lincoln’s inaugural.' },
            { label: 'Longer causes', hint: 'Kansas, Dred Scott and John Brown.' },
            { label: 'Complexity', hint: 'Separate secession from the first shots.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Secession',
    dateline: 'January 1861',
    location: 'Jackson, Mississippi',
    quote: 'Our position is thoroughly identified with the institution of slavery',
    quoteCitationId: 'CW14',
    quoteSpeaker: 'Mississippi secession convention',
    quoteContext: 'The state’s declaration of its reasons for leaving the Union',
  },
  whatHappened: {
    narrative: [
      'John Brown’s raid in 1859 raised fears, and Lincoln won in 1860.[^cw3-1][^cw3-2]',
      'Seven states seceded, and their statements named slavery.[^cw3-3][^CW14]',
    ],
    keyEvents: [
      { date: 'June 16, 1858', title: 'House Divided', detail: 'Lincoln warns the nation cannot stay split.' },
      { date: 'Oct 16, 1859', title: 'Harpers Ferry', detail: 'John Brown raids a federal arsenal.' },
      { date: 'Nov 1860', title: 'Election', detail: 'Lincoln wins the presidency.' },
      { date: 'Dec 20, 1860', title: 'Secession begins', detail: 'South Carolina leaves the Union.' },
    ],
  },
  washington: {
    keyActors: ['Abraham Lincoln', 'Stephen Douglas', 'John Brown'],
    strategicObjective: 'Keep the Union together and stop slavery’s spread.',
    underlyingAssumptions: ['Slavery where it existed would be left alone.[^CW12]'],
    internalDebates: ['How hard to oppose slavery.[^CW11]'],
    homeFrontConstraints: ['Lincoln did not take office until March 1861.[^CW12]'],
  },
  hanoi: {
    keyActors: ['Alexander Stephens', 'The South Carolina and Mississippi conventions'],
    strategicObjective: 'Protect slavery in a new country.',
    underlyingAssumptions: ['States could leave the Union.[^CW13]'],
    internalDebates: ['Whether to leave at once or wait.[^cw3-3]'],
    homeFrontConstraints: ['Not every slave state had left by spring.[^cw3-3]'],
  },
  causalChain: {
    decision: { actor: 'Seven Southern states', action: 'They left the Union.', date: '1860–1861' },
    assumption: { premise: 'Leaving would protect slavery.', blindSpot: 'The war that followed would destroy it.' },
    result: { immediate: 'A new Confederate government formed.', counterAction: 'Lincoln refused to accept secession.' },
    unintendedConsequence: 'A standoff over federal forts.',
    nextDecision: 'Would either side fire first?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What happened at Fort Sumter?',
    framing: 'A fort in Charleston harbor was running out of food. Chapter 4 begins the war.',
  },
  citations: ['CW10', 'CW11', 'CW12', 'CW13', 'CW14', 'CW15', 'cw3-1', 'cw3-2', 'cw3-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
