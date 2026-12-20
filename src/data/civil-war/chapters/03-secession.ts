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
          'By 1858 the fight over slavery had turned violent in Kansas. The Supreme Court had ruled in the Dred Scott case that Black Americans could not be citizens.[^cw3-5] That June, Illinois Republicans picked Abraham Lincoln to run for the Senate. His rival was Stephen Douglas, a powerful Democrat.[^cw3-6]',
          'Lincoln began his speech with a line from the Bible: “A house divided against itself cannot stand.”[^CW10] He went on: “I believe this government cannot endure, permanently half slave and half free.”[^CW36] He wanted to stop slavery from spreading so it would one day die out.[^cw3-6]',
        ],
        visual: { kind: 'quote', citationId: 'CW10' },
        checkId: 'cw3-q1',
      },
      {
        id: 'debates',
        kicker: 'August–October 1858',
        headline: 'Lincoln and Douglas debate',
        body: [
          'That summer and fall, Lincoln and Douglas met in seven debates across Illinois. Huge crowds came to listen, and newspapers around the country printed their speeches. Douglas was already famous. Most Americans had never heard of Lincoln.[^cw3-7]',
          'At Freeport, Lincoln asked whether the people of a territory could still keep slavery out after the Dred Scott ruling. Douglas said they could, because “slavery cannot exist a day or an hour anywhere, unless it is supported by local police regulations.”[^CW38] If settlers refused to pass those local laws, slavery could not take root. His answer became known as the Freeport Doctrine.[^cw3-7]',
          'The answer helped Douglas at home, where most voters opposed the spread of slavery, and the state legislature chose him for the Senate. But it angered Southerners who supported slavery, because it gave settlers a way around the Dred Scott ruling, and it split the Democratic Party. The debates also made Lincoln known across the country.[^cw3-7]',
        ],
        visual: { kind: 'quote', citationId: 'CW38' },
        checkId: 'cw3-q8',
      },
      {
        id: 'harpers-ferry',
        imageId: 'john-brown-1859',
        kicker: 'October–December 1859',
        headline: 'John Brown’s raid',
        body: [
          'John Brown had already killed for his cause in Kansas. Now he planned to seize guns, arm enslaved people and lead an uprising across the South.[^cw3-1] On October 16, 1859, Brown and 21 men took over the federal arsenal at Harpers Ferry, Virginia. No enslaved people joined them, and Marines led by Robert E. Lee ended the raid.[^cw3-1][^cw3-5]',
          'Brown was convicted of treason and hanged on December 2. That morning he wrote: “I John Brown am now quite certain that the crimes of this guilty, land: will never be purged away; but with Blood.”[^CW11] Many Northerners mourned him as a martyr, and slaveholders called him a traitor. Southerners began to see the 1860 election as a vote on whether to leave the Union.[^cw3-1][^cw3-5]',
        ],
        checkId: 'cw3-q2',
      },
      {
        id: 'election',
        imageId: 'lincoln-1860',
        kicker: 'November 1860',
        headline: 'Lincoln wins',
        body: [
          'In 1860 the Democrats split. Southern Democrats ran John C. Breckinridge, and Northern Democrats chose Douglas. The Republicans chose Lincoln, on a platform that opposed letting slavery spread into the West but did not claim any power to end it where it already existed.[^cw3-5]',
          'Lincoln won 180 electoral votes, 28 more than he needed, with only about 40 percent of the popular vote and no Southern electoral votes at all.[^cw3-2][^cw3-5] For Southern leaders this was the danger they had feared: Northern votes alone had elected a president whose party opposed slavery.[^cw3-3][^cw3-6]',
        ],
        checkId: 'cw3-q3',
      },
      {
        id: 'secession',
        kicker: 'December 1860–1861',
        headline: 'States leave',
        body: [
          'South Carolina voted to leave the Union on December 20, 1860. Leaving in this way is called secession.[^cw3-3] Six more states followed by early February, and a compromise plan from John J. Crittenden of Kentucky failed.[^cw3-5]',
          'The seceding states wrote down their reasons. South Carolina blamed “an increasing hostility on the part of the non-slaveholding States to the institution of slavery”.[^CW13] Mississippi wrote: “Our position is thoroughly identified with the institution of slavery”.[^CW14]',
          'In February 1861 the states formed the Confederate States of America, with Jefferson Davis as president and a constitution that protected slavery.[^cw3-5] Vice President Alexander Stephens said its “corner-stone rests, upon the great truth that the negro is not equal to the white man”.[^CW15] Some former Confederates later claimed the South left to defend states’ rights, but the declarations name slavery.[^cw3-4][^CW14]',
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
          'Lincoln took office on March 4, 1861, and tried to calm the South: “I have no purpose, directly or indirectly, to interfere with the institution of slavery in the States where it exists.”[^CW12] He also refused to accept that any state could leave.[^cw3-3]',
          'The U.S. Army still held Fort Sumter in Charleston harbor. Lincoln decided to send it fresh supplies. On April 12, 1861, Confederate cannons opened fire on the fort, and the Civil War began.[^cw3-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw3-q5',
      },
    ],
    debate: {
      question: 'Why do some people still say the South left over states’ rights?',
      agreed: 'The seceding states named slavery as their reason, and historians agree that slavery caused secession.[^CW14][^cw3-4]',
      positions: [
        {
          label: 'What the states said in 1861',
          claim: 'The right they wanted to protect was the right to hold people as property. They also complained that Northern states would not help return people who escaped.',
          evidence: ['Mississippi tied its position to slavery.[^CW14]', 'South Carolina named Northern hostility to slavery.[^CW13]'],
        },
        {
          label: 'What was said after the war',
          claim: 'After defeat, former Confederate leaders retold the war as a fight over states’ rights. Historians call this story the Lost Cause and treat it as a myth.',
          evidence: ['Lost Cause writers put states’ rights in place of slavery.[^cw3-4]', 'Many historians call that story a myth.[^cw3-4]'],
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
  citations: ['CW10', 'CW11', 'CW12', 'CW13', 'CW14', 'CW15', 'cw3-1', 'cw3-2', 'cw3-3', 'cw3-4', 'cw3-5', 'CW36', 'cw3-6', 'CW38', 'cw3-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
