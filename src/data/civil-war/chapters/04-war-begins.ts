import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-war-begins',
  number: 4,
  timeframe: '1861–1862',
  leadImageId: 'fort-sumter-1861',
  title: 'Two sides go to war',
  subtitle: 'Fort Sumter, a long fight nobody planned for and the bloodshed of 1862',
  summary:
    'The war began when the Confederacy fired on Fort Sumter in April 1861. Lincoln called for troops, and more states left the Union. Many expected a short war. Bull Run, Shiloh and Antietam showed how wrong they were. At first, Lincoln said the goal was to save the Union.',
  layout: 'layered',
  sideLabels: ['The Union', 'The Confederacy'],
  story: {
    objectives: {
      ah1: ['Describe how the war began', 'Explain each side’s main goal', 'Describe why the fighting was so costly'],
      apush: [
        'Explain the factors that shaped the military conflict (Topic 5.8)',
        'Explain how Lincoln defined the purpose of the war (Topic 5.7)',
        'Explain the audience and purpose of a public letter (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'sumter',
        imageId: 'fort-sumter-1861',
        kicker: 'April 1861',
        headline: 'The first shots',
        body: [
          'Fort Sumter sat in the harbor at Charleston, held by Union soldiers under Major Robert Anderson, and their food was running low. Anderson refused to leave. “The Confederacy fired on the US garrison of Fort Sumter on April 12, 1861”.[^CW16] A garrison is the troops in a fort. Anderson surrendered the next day.[^cw4-4]',
          'Lincoln moved to “call forth, the militia of the several States of the Union to the aggregate number of 75,000”.[^CW17] After his call for troops, Virginia and three more states joined the Confederacy, making eleven in all.[^cw4-4]',
        ],
        checkId: 'cw4-q1',
      },
      {
        id: 'sides',
        kicker: '1861',
        headline: 'What each side had',
        body: [
          'The North had more people, more factories and more railroads. The South did not need to conquer the North. It only needed to hold out until Northerners gave up. The Union’s general in chief, Winfield Scott, proposed the Anaconda Plan: a navy blockade of Southern ports and rivers, with armies pushing inland, to squeeze the Confederacy like a snake.[^cw4-4]',
          'Four slave states stayed in the Union: Delaware, Maryland, Missouri and Kentucky. Lincoln needed them badly. He said that losing Kentucky would be nearly the same as losing the whole game.[^cw4-4] On July 4 he told Congress what was at stake: “This is essentially a people’s contest.”[^CW18] It was a test of whether government by the people could survive.',
        ],
        visual: { kind: 'quote', citationId: 'CW18' },
        checkId: 'cw4-q2',
      },
      {
        id: 'bull-run',
        kicker: 'July 1861',
        headline: 'No short war',
        body: [
          'Many young men signed up expecting a short, glorious war. “The Union and Confederate volunteers of 1861 were woefully ill-prepared for the coming conflict.”[^CW19] On July 21 the armies met at Bull Run in Virginia, and the Confederates won.[^cw4-1]',
          'Both sides now saw that the war would be long and bloody. Lincoln put George McClellan in charge of the main Union army in the East. In 1862 McClellan moved 120,000 men by ship toward Richmond, the Confederate capital, but he was slow and cautious, and Robert E. Lee drove him back.[^cw4-4]',
        ],
        checkId: 'cw4-q3',
      },
      {
        id: 'cotton',
        kicker: '1861',
        headline: 'Cotton and Britain',
        body: [
          'Confederate leaders hoped Europe would help them win. The mills of Britain and France ran on Southern cotton. In 1858 Senator James Hammond of South Carolina had boasted: “No, you dare not make war on cotton. No power on earth dares to make war upon it. Cotton is king.”[^CW39] The South expected Britain and France to keep buying its cotton, lend it money and perhaps recognize it as a nation.[^cw4-5][^cw4-6]',
          'In November 1861 a Union navy captain, Charles Wilkes, stopped a British mail ship, the Trent, and seized two Confederate envoys, James Mason and John Slidell. They were on their way to ask Britain and France for recognition. Britain called the seizure an attack on its neutrality and sent troops to Canada. On December 26 Secretary of State William Seward agreed to free the two men, and the crisis passed.[^cw4-6]',
          'The bet on cotton failed. Britain did not want a war with the United States that could cost it Canada, and it depended on American grain. The blockade made trade with the South hard, and British mills found cotton in India and Egypt.[^cw4-5]',
        ],
        visual: { kind: 'quote', citationId: 'CW39' },
        checkId: 'cw4-q6',
      },
      {
        id: 'year-of-blood',
        imageId: 'lincoln-mcclellan-1862',
        kicker: '1862',
        headline: 'Shiloh and Antietam',
        body: [
          'The Union did better in the West, where the armies fought for the rivers. In February 1862 Ulysses S. Grant captured two Confederate forts in Tennessee. In April his army met the Confederates at Shiloh. About 23,700 men were killed, wounded, captured or missing, a total called casualties.[^cw4-2] That was more than all of America’s earlier wars combined.[^cw4-4] Soon after, the Union captured New Orleans.[^cw4-4]',
          'In September Lee invaded Maryland. On September 17, at Antietam, one day of fighting brought about 22,700 casualties, still the bloodiest single day in American history. Lee had to retreat.[^cw4-3][^cw4-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw4-q4',
      },
      {
        id: 'union-first',
        kicker: 'August 1862',
        headline: 'Union first',
        body: [
          'The newspaper editor Horace Greeley urged Lincoln to act against slavery. Lincoln answered in public: “My paramount object in this struggle is to save the Union, and is not either to save or to destroy slavery.”[^CW20] Paramount means first and most important.',
          'Lincoln had more in mind than he said. He had already drafted an order freeing enslaved people in the rebel states. His secretary of state, William Seward, told him to wait for a victory, so the order would not look like the act of a losing government. Antietam gave him that victory.[^cw4-4]',
        ],
        visual: { kind: 'quote', citationId: 'CW20' },
        checkId: 'cw4-q5',
      },
    ],
    debate: {
      question: 'Was the North bound to win?',
      agreed: 'Both sides were unready in 1861, and the fighting of 1862 was very costly.[^CW19][^cw4-2] Historians weigh the reasons for the outcome differently.',
      positions: [
        {
          label: 'Numbers decided it',
          claim: 'The North had far more people and industry, so time was on its side.',
          evidence: ['Lincoln could call for large numbers of troops.[^CW17]', 'The Union kept fighting after heavy losses such as Shiloh.[^cw4-2]'],
        },
        {
          label: 'It could have gone either way',
          claim: 'The South only had to outlast the North’s will to fight, and early on it won battles.',
          evidence: ['The Confederates won at Bull Run.[^cw4-1]', 'Lincoln had to keep the public behind a long war.[^CW18]'],
        },
      ],
    },
    evidence: ['CW16', 'CW17', 'CW18', 'CW19', 'CW20'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Fort Sumter is fired on', date: 'April 1861' },
            { label: 'Lincoln calls it a people’s contest', date: 'July 4, 1861' },
            { label: 'First Battle of Bull Run', date: 'July 21, 1861' },
            { label: 'Battle of Shiloh', date: 'April 1862' },
            { label: 'Battle of Antietam', date: 'September 1862' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the war start?',
          starters: ['Union soldiers held', 'The Confederacy', 'Lincoln answered by'],
          checklist: ['Mentions Fort Sumter', 'Mentions who fired', 'Mentions the call for troops'],
          model: 'Union soldiers held Fort Sumter. The Confederacy fired on it in April 1861. Lincoln answered by calling for 75,000 troops.',
        },
        {
          kind: 'explain',
          prompt: 'What did Lincoln say his main goal was in 1862?',
          starters: ['Lincoln wrote that', 'He did not say', 'This tells us'],
          checklist: ['Mentions saving the Union', 'Mentions slavery'],
          model: 'Lincoln wrote that his first goal was to save the Union. He did not say the goal was to end slavery. This tells us he was careful about what the public would support.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW20',
          intro: 'Read this part of Lincoln’s letter to Horace Greeley, then answer the questions.',
          questions: [
            { id: 'cw4-s1', question: 'What does the writer put first?', options: ['Saving the Union', 'Ending slavery at once', 'Winning new western land', 'Lowering the tariff'], correctIndex: 0, rationale: 'He calls it his paramount object.' },
            { id: 'cw4-s2', question: 'Which fact best explains why he wrote this way in 1862?', options: ['The war had already ended', 'Slavery had been banned in 1850', 'He needed support from people who disagreed about slavery', 'Congress had removed him from office'], correctIndex: 2, rationale: 'Border states and many Northerners had mixed views.' },
            { id: 'cw4-s3', question: 'Which action followed within months?', options: ['The Kansas-Nebraska Act', 'The Emancipation Proclamation', 'The Missouri Compromise', 'The Dred Scott ruling'], correctIndex: 1, rationale: 'It took effect on January 1, 1863.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW18',
          intro: 'Answer (a), (b), and (c) using the line from Lincoln’s July 1861 message.',
          parts: [
            { label: 'a', prompt: 'Briefly describe how Lincoln framed the war.', model: 'He called it a contest about government by the people.' },
            { label: 'b', prompt: 'Briefly explain ONE advantage the Union had.', model: 'It had more people, factories and railroads.' },
            { label: 'c', prompt: 'Briefly explain ONE advantage the Confederacy had.', model: 'It fought mostly on home ground and only had to outlast the North.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the goals of the war stayed the same from 1861 to 1863.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say what changed and what did not.' },
            { label: 'Context', hint: 'Secession and Fort Sumter.' },
            { label: 'Continuity', hint: 'Saving the Union stayed central.' },
            { label: 'Change', hint: 'Emancipation became a war aim.' },
            { label: 'Complexity', hint: 'Explain why Lincoln moved when he did.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Fighting began at Fort Sumter in April 1861.[^CW16] Lincoln called for troops.[^CW17]',
      'Bull Run, Shiloh and Antietam showed a long and costly war.[^cw4-1][^cw4-2][^cw4-3]',
    ],
    keyEvents: [
      { date: 'Apr 12, 1861', title: 'Fort Sumter', detail: 'The Confederacy fires on the fort.' },
      { date: 'Jul 21, 1861', title: 'Bull Run', detail: 'The Confederates win the first big battle.' },
      { date: 'Apr 6, 1862', title: 'Shiloh', detail: 'A huge battle in Tennessee begins.' },
      { date: 'Sep 17, 1862', title: 'Antietam', detail: 'The battle ends Lee’s invasion of Maryland.' },
    ],
  },
  washington: {
    keyActors: ['Abraham Lincoln', 'George McClellan', 'Ulysses S. Grant'],
    strategicObjective: 'Restore the Union.',
    underlyingAssumptions: ['Secession was not lawful.[^CW17]'],
    internalDebates: ['Whether to act against slavery.[^CW20]'],
    homeFrontConstraints: ['Public support had to last through heavy losses.[^cw4-2]'],
  },
  hanoi: {
    keyActors: ['Jefferson Davis', 'Robert E. Lee'],
    strategicObjective: 'Win independence.',
    underlyingAssumptions: ['The North would tire of war.[^cw4-1]'],
    internalDebates: ['Whether to defend or to invade the North.[^cw4-3]'],
    homeFrontConstraints: ['Volunteers were poorly prepared.[^CW19]'],
  },
  causalChain: {
    decision: { actor: 'The Confederacy', action: 'It fired on Fort Sumter.', date: 'April 1861' },
    assumption: { premise: 'The war would be short.', blindSpot: 'Both sides would keep fighting for years.' },
    result: { immediate: 'Lincoln called for 75,000 troops.', counterAction: 'More states joined the Confederacy.' },
    unintendedConsequence: 'A war far larger than anyone expected.',
    nextDecision: 'Would Lincoln act against slavery?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How did the war become a fight for freedom?',
    framing: 'Enslaved people were already acting on their own. Chapter 5 follows emancipation.',
  },
  citations: ['CW16', 'CW17', 'CW18', 'CW19', 'CW20', 'cw4-1', 'cw4-2', 'cw4-3', 'cw4-4', 'CW39', 'cw4-5', 'cw4-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
