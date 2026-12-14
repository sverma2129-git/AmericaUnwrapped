import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-emancipation',
  number: 5,
  timeframe: '1861–1864',
  leadImageId: 'freedom-seekers-1862',
  title: 'Emancipation',
  subtitle: 'People who freed themselves, a presidential order and Black soldiers',
  summary:
    'From the start of the war, enslaved people fled to Union lines. On January 1, 1863, Lincoln’s Emancipation Proclamation declared people in rebel areas free. It did not end all slavery, but it changed what the war was about. About 179,000 Black men then served in the Union army.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Lincoln and the army', 'Enslaved and free Black Americans'],
  story: {
    objectives: {
      ah1: [
        'Describe how enslaved people helped bring about emancipation',
        'Explain what the Emancipation Proclamation did and did not do',
        'Describe the service of Black soldiers',
      ],
      apush: [
        'Explain how government policy during the war affected American society (Topic 5.9)',
        'Explain how African Americans shaped the outcome of the war (Topic 5.9)',
        'Explain the purpose of a recruiting appeal (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'fortress-monroe',
        imageId: 'freedom-seekers-1862',
        kicker: '1861',
        headline: 'They did not wait',
        body: [
          'In May 1861 three enslaved men, Frank Baker, Shepard Mallory and James Townsend, escaped to Fortress Monroe, a Union fort in Virginia. General Benjamin Butler refused to send them back. He called them contraband of war, enemy property the army could keep.[^cw5-1] The word still treated people as property, but the choice mattered: “Butler effectively wiped the Fugitive Slave Act off the legal slate in the Confederacy”.[^CW21]',
          'Thousands more followed them to Union lines. They lived in crowded contraband camps, where disease and hunger were common, and many dug trenches, cooked and laid track for the army. They also told Union officers about roads and Confederate troops. Congress began to act. It ended slavery in Washington, D.C., in April 1862 and freed enslaved people in land the army captured that July.[^cw5-5]',
        ],
        checkId: 'cw5-q1',
      },
      {
        id: 'proclamation',
        imageId: 'emancipation-reading',
        kicker: 'September 1862–January 1863',
        headline: 'The Emancipation Proclamation',
        body: [
          'After Antietam, Lincoln gave the Confederate states a warning. Any state still in rebellion on January 1, 1863, would face an order of freedom. None came back in time.',
          'On that day the order declared that enslaved people in those areas “are, and henceforward shall be free.”[^CW22] Henceforward means from now on. Lincoln called it a war measure. Taking away the Confederacy’s enslaved workers would weaken its army and economy, and it made European powers much less likely to recognize the Confederacy.[^cw5-5]',
        ],
        visual: { kind: 'quote', citationId: 'CW22' },
        checkId: 'cw5-q2',
      },
      {
        id: 'limits',
        kicker: '1863',
        headline: 'What it did not do',
        body: [
          'The order had limits. It did not touch slavery in the loyal border states, it left out some areas the Union already held, and it worked only where Union armies could enforce it.[^cw5-2]',
          'Still, it changed the war. “Although the Emancipation Proclamation did not end slavery in the nation, it did fundamentally transform the character of the war.”[^CW23] From then on, every mile the Union army advanced brought freedom with it.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw5-q3',
      },
      {
        id: 'to-arms',
        imageId: 'douglass-portrait',
        kicker: 'March 1863',
        headline: 'Men of color, to arms',
        body: [
          'Some Black regiments had formed in 1862.[^cw5-4] The proclamation opened the army and navy to Black men.[^cw5-2] Frederick Douglass urged them to sign up: “I urge you to fly to arms, and smite with death the power that would bury the government and your liberty in the same hopeless grave.”[^CW24]',
          'Douglass saw a chance that might not come again. “The iron gate of our prison stands half open.”[^CW25] He argued that a Black man who wore the uniform had earned the right to be a citizen.[^cw5-5]',
        ],
        checkId: 'cw5-q4',
      },
      {
        id: 'soldiers',
        imageId: 'colored-infantry-1864',
        kicker: '1863–1864',
        headline: 'Black soldiers',
        body: [
          'About 179,000 Black men served in the army, about one soldier in ten, and nearly 40,000 died, most from disease.[^cw5-3] Black troops fought in more than 400 battles and skirmishes. In July 1863 the 54th Massachusetts led a famous attack on Fort Wagner in South Carolina, and fifteen Black soldiers won the Medal of Honor.[^cw5-3][^cw5-5]',
          'They were not treated as equals. Many were kept behind the lines doing labor, and if captured they could be killed or sold into slavery. At first they were paid less than white soldiers. Corporal James Henry Gooding of the 54th wrote to Lincoln to protest, and Congress ordered equal pay in June 1864.[^cw5-3][^cw5-5]',
        ],
        checkId: 'cw5-q5',
      },
    ],
    debate: {
      question: 'Who freed the enslaved?',
      agreed: 'Enslaved people fled to Union lines, and Lincoln issued the proclamation.[^cw5-1][^CW22] Historians disagree about which mattered more.',
      positions: [
        {
          label: 'Lincoln and the army',
          claim: 'Freedom needed a legal order and an army strong enough to enforce it.',
          evidence: ['The proclamation declared people in rebel areas free.[^CW22]', 'It worked only as the army advanced.[^cw5-2]'],
        },
        {
          label: 'Enslaved people themselves',
          claim: 'By leaving, working for the army and fighting, they forced the government to act.',
          evidence: ['Escapes to Fortress Monroe changed army practice in 1861.[^CW21]', 'About 179,000 Black men served as soldiers.[^cw5-3]'],
        },
      ],
    },
    evidence: ['CW21', 'CW22', 'CW23', 'CW24', 'CW25'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Three men escape to Fortress Monroe', date: '1861' },
            { label: 'The Emancipation Proclamation takes effect', date: 'January 1863' },
            { label: 'Douglass calls Black men to arms', date: 'March 1863' },
            { label: 'The 54th Massachusetts attacks Fort Wagner', date: 'July 1863' },
            { label: 'Congress orders equal pay', date: 'June 1864' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did the Emancipation Proclamation do, and what did it not do?',
          starters: ['It declared', 'It did not', 'It still mattered because'],
          checklist: ['Mentions rebel areas', 'Mentions a limit', 'Mentions why it mattered'],
          model: 'It declared enslaved people in rebel areas free. It did not end slavery in the loyal border states. It still mattered because it made freedom a goal of the war.',
        },
        {
          kind: 'explain',
          prompt: 'How did Black Americans shape the war?',
          starters: ['Enslaved people', 'Black soldiers', 'This changed'],
          checklist: ['Mentions escape to Union lines', 'Mentions military service'],
          model: 'Enslaved people escaped to Union lines. Black soldiers fought and died for the Union. This changed the war into a fight over freedom.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW24',
          intro: 'Read this part of Douglass’s appeal, then answer the questions.',
          questions: [
            { id: 'cw5-s1', question: 'What is the author’s main purpose?', options: ['To persuade Black men to join the army', 'To ask Congress to end the war quickly', 'To oppose the draft in New York', 'To defend the Fugitive Slave Act'], correctIndex: 0, rationale: 'He urges them to fly to arms.' },
            { id: 'cw5-s2', question: 'Which policy made this appeal possible?', options: ['The Homestead Act', 'The Compromise of 1850', 'The Emancipation Proclamation', 'The Embargo Act'], correctIndex: 2, rationale: 'It opened the army and navy to Black men.' },
            { id: 'cw5-s3', question: 'Which later change grew out of this war aim?', options: ['The 17th Amendment', 'The 13th Amendment', 'The Sherman Antitrust Act', 'The Dawes Act'], correctIndex: 1, rationale: 'The 13th Amendment ended slavery in 1865.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW23',
          intro: 'Answer (a), (b), and (c) using the National Archives’ summary.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the claim in the excerpt.', model: 'The proclamation did not end slavery everywhere, but it changed what the war was about.' },
            { label: 'b', prompt: 'Briefly explain ONE limit of the proclamation.', model: 'It did not apply to the loyal border states.' },
            { label: 'c', prompt: 'Briefly explain ONE effect it had on the war.', model: 'Black men could join the army and navy, adding strength to the Union.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Emancipation Proclamation changed the Civil War.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it changed the war.' },
            { label: 'Context', hint: 'Lincoln’s earlier focus on the Union.' },
            { label: 'Change', hint: 'War aims, Black enlistment and foreign opinion.' },
            { label: 'Continuity', hint: 'Slavery stayed legal in some places until 1865.' },
            { label: 'Complexity', hint: 'Include the actions of enslaved people.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Freedom declared',
    dateline: 'January 1, 1863',
    location: 'Washington, D.C.',
    quote: 'are, and henceforward shall be free.',
    quoteCitationId: 'CW22',
    quoteSpeaker: 'President Abraham Lincoln',
    quoteContext: 'The Emancipation Proclamation, on people enslaved in rebel areas',
  },
  whatHappened: {
    narrative: [
      'Enslaved people reached Union lines from 1861.[^cw5-1] The proclamation took effect in 1863.[^CW22]',
      'Black men served in large numbers and won equal pay in 1864.[^cw5-3]',
    ],
    keyEvents: [
      { date: '1861', title: 'Fortress Monroe', detail: 'Butler refuses to return three men who escaped.' },
      { date: 'Jan 1, 1863', title: 'Emancipation Proclamation', detail: 'People in rebel areas are declared free.' },
      { date: 'May 22, 1863', title: 'Colored Troops', detail: 'The War Department organizes Black regiments.' },
      { date: 'June 1864', title: 'Equal pay', detail: 'Congress grants Black soldiers equal pay.' },
    ],
  },
  washington: {
    keyActors: ['Abraham Lincoln', 'Benjamin Butler'],
    strategicObjective: 'Weaken the Confederacy and save the Union.',
    underlyingAssumptions: ['Taking labor from the South would weaken it.[^cw5-2]'],
    internalDebates: ['How to treat people who reached Union lines.[^cw5-1]'],
    homeFrontConstraints: ['Loyal slave states had to be kept in the Union.[^cw5-2]'],
  },
  hanoi: {
    keyActors: ['Frank Baker, Shepard Mallory and James Townsend', 'Frederick Douglass', 'Black soldiers'],
    strategicObjective: 'Win freedom and equal treatment.',
    underlyingAssumptions: ['The war was a chance to end slavery.[^CW25]'],
    internalDebates: ['Whether to serve without equal pay.[^cw5-3]'],
    homeFrontConstraints: ['Black soldiers were paid less until 1864.[^cw5-3]'],
  },
  causalChain: {
    decision: { actor: 'President Lincoln', action: 'He issued the Emancipation Proclamation.', date: 'January 1863' },
    assumption: { premise: 'It would hurt the Confederacy.', blindSpot: 'Slavery would still need an amendment to end.' },
    result: { immediate: 'Freedom became a war aim.', counterAction: 'Black men enlisted in large numbers.' },
    unintendedConsequence: 'New questions about equal rights.',
    nextDecision: 'Could the Union win on the battlefield?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'When did the war turn?',
    framing: 'In the summer of 1863, two great fights ended at almost the same time. Chapter 6 turns to Gettysburg, Vicksburg and home.',
  },
  citations: ['CW21', 'CW22', 'CW23', 'CW24', 'CW25', 'cw5-1', 'cw5-2', 'cw5-3', 'cw5-4', 'cw5-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
