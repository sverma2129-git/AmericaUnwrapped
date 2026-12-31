import type { SimConfig } from '@/components/common/DecisionSim';

/**
 * "Fort Sumter": four real decisions Abraham Lincoln faced between March and April 1861.
 *
 * Writing rules for this file:
 * - `briefing`, `advice`, `real` and `then` are history. Each decision lists the records behind them in `sources`.
 * - `estimate` is our guess about a choice, and the page labels it that way.
 * - No quotation marks: everything here is in our own words.
 */

const INAUGURAL = {
  label: 'Lincoln, First Inaugural Address, March 4, 1861 (Yale Avalon Project)',
  url: 'https://avalon.law.yale.edu/19th_century/lincoln1.asp',
};
const NPS = {
  label: 'National Park Service, Fort Sumter and Fort Moultrie National Historical Park',
  url: 'https://www.nps.gov/fosu/index.htm',
};
const ABT = {
  label: 'American Battlefield Trust, Trigger Events of the Civil War',
  url: 'https://www.battlefields.org/learn/articles/trigger-events-civil-war',
};
const YAWP = {
  label: 'The American Yawp, The Civil War',
  url: 'https://www.americanyawp.com/text/14-the-civil-war/',
};

export const FORT_SUMTER: SimConfig = {
  title: 'Fort Sumter',
  role: 'It is March 1861. You are President Abraham Lincoln.',
  length: 'Four decisions, March 4 to April 15. About five minutes.',
  leader: 'Lincoln',
  introPhoto: { imageId: 'lincoln-inauguration-1861', focus: 'center 60%' },
  endPhoto: { imageId: 'fort-sumter-1861', focus: 'center' },
  outcome: {
    same: 'You made the same four choices Lincoln did. The Confederates fired first, and the war that followed lasted four years, far longer than the ninety days of the first call for troops.',
    left: 'Your road ends before the war does. Nobody can say what would have followed. In real history the Confederates fired on Fort Sumter on April 12, 1861, and the war lasted until 1865.',
    split: 'You split from Lincoln on {n} of your choices. In real history the Confederates fired on Fort Sumter on April 12, 1861, and the war lasted until 1865.',
  },
  hindsight: {
    title: 'What Lincoln did not know',
    points: [
      'The first call for troops was for ninety days of service. The war lasted four years.',
      'Lincoln could not know which slave states would leave. After his call, four more joined the Confederacy. Four others, Delaware, Maryland, Kentucky and Missouri, stayed in the Union.',
      'Historians still argue about the relief expedition. Lincoln’s plan was to send food only, and he told South Carolina so. Historians still debate how much Lincoln expected the Confederates to fire first, and how much that mattered to him.',
    ],
  },
  sources: [INAUGURAL, NPS, ABT, YAWP],
  readMore: { label: 'Read about Fort Sumter in Chapter 4', href: '/civil-war/cw-war-begins' },
  decisions: [
    {
      id: 'speech',
      date: 'March 4',
      title: 'Your first speech',
      photo: { imageId: 'lincoln-inauguration-1861', focus: 'center 60%' },
      briefing: [
        'You are about to take the oath at the Capitol. Seven Southern states have left the Union and formed a government of their own. Eight slave states, including Virginia, are still in the Union and have not decided what to do.',
        'The Republican Party won the election on a promise to keep slavery out of the western territories. Southern leaders say your election is reason enough to leave. In the speech you give today, what you promise will matter to both sides.',
      ],
      advice: [
        {
          from: 'The case for compromise',
          says: 'Back a plan in Congress to extend the old Missouri Compromise line to the Pacific, which would let slavery spread south of it. Leaders in the border states say this might hold them in the Union.',
        },
        {
          from: 'The case for firmness',
          says: 'Secession is illegal, and any promise to keep federal property means nothing unless you are ready to hold it. Some Northerners want you to say that force will be used.',
        },
      ],
      question: 'What do you say?',
      options: [
        {
          id: 'compromise',
          label: 'Back the plan to extend slavery into the territories',
          detail: 'Support the compromise in Congress to win the seceded states back.',
          estimate:
            'The party that elected you had promised to keep slavery out of the territories. Our estimate is that backing the plan would have split your own party, and the seceded states had already formed a government and were unlikely to come back.',
        },
        {
          id: 'force',
          label: 'Promise to put down secession by force',
          detail: 'Say that secession is rebellion and that the Union will be restored by arms if needed.',
          estimate:
            'Seven states were out, but eight slave states were still undecided. Our estimate is that a threat of force would have pushed some of them toward leaving.',
        },
        {
          id: 'hold',
          label: 'Promise not to start a fight, but hold federal property',
          detail: 'Say you will not interfere with slavery where it exists, that you will keep federal forts, and that you will not be the first to use force.',
          real: true,
          estimate: 'This left the border states room to stay and left the next move, if there was one, to the Confederacy.',
        },
      ],
      real: 'Lincoln said he had no wish to interfere with slavery in the states where it existed. He called secession illegal and said he would hold federal property. He ended by telling Southerners that war could come only if they began it.',
      then: 'Seven states had already left the Union. The next day Lincoln learned that the soldiers at Fort Sumter, in Charleston harbor, were running short of food.',
      sources: [INAUGURAL, ABT],
    },
    {
      id: 'fort',
      date: 'March 5 to April 4',
      title: 'The fort in Charleston harbor',
      photo: { imageId: 'fort-sumter-1861', focus: 'center' },
      briefing: [
        'Fort Sumter sits on an island in Charleston harbor, held by fewer than a hundred United States soldiers under Major Robert Anderson. South Carolina has left the Union, and its guns ring the harbor.',
        'Anderson reports that his food will last about six weeks. Without help, he must leave the fort or starve. A fort that flies the American flag in a Confederate harbor is a test of what your government will do.',
      ],
      advice: [
        {
          from: 'General Winfield Scott, general in chief',
          says: 'Says reinforcing the fort would take a large fleet and tens of thousands of trained soldiers that the country does not have. Later in March he advises giving up the fort.',
        },
        {
          from: 'William Seward, secretary of state',
          says: 'Believes giving up the fort would calm the border states and keep them in the Union, and fears that any attempt to supply it will start a war.',
        },
        {
          from: 'Gustavus Fox, former Navy officer',
          says: 'Says small boats could slip food to the fort at night, covered by tugs and warships.',
        },
      ],
      question: 'What do you do about the fort?',
      options: [
        {
          id: 'leave',
          label: 'Give up the fort',
          detail: 'Order Anderson to leave Sumter and bring the garrison home.',
          estimate:
            'Giving up the fort might have eased tensions with the border states for a while. Our estimate is that the Confederacy would have taken it as proof that pressure worked, and many Northern voters would have seen it as a surrender of federal property.',
        },
        {
          id: 'force',
          label: 'Send soldiers and warships to fight through',
          detail: 'Reinforce the fort with troops, backed by the Navy.',
          estimate:
            'General Scott said the army could not do it. Our estimate is that an armed relief would have made the first move of a war yours, and Southerners who were undecided would have said you started it.',
        },
        {
          id: 'food',
          label: 'Send food only',
          detail: 'Send ships carrying only supplies, and let the Confederates decide whether to fire on them.',
          real: true,
          estimate: 'This kept the fort fed and the decision to fire in the Confederates’ hands, but it could not guarantee that they would hold their fire.',
        },
        {
          id: 'wait',
          label: 'Wait and decide later',
          detail: 'Do nothing yet, and let the food run low.',
          estimate:
            'The clock was running. Our estimate is that waiting would have forced a choice in mid-April on worse terms, with the garrison hungry and less time to act.',
        },
      ],
      real: 'Lincoln asked his cabinet on March 15, in writing, whether to try to supply the fort. Only Postmaster General Montgomery Blair backed it without conditions, and no decision came. Over the next weeks he sent men to Charleston to look, heard Fox’s plan, and on April 4 ordered an expedition that would carry food only. He told Anderson that help was on the way.',
      then: 'Ships began to leave Northern ports in the first days of April.',
      sources: [NPS, ABT, YAWP],
    },
    {
      id: 'message',
      date: 'April 4 to 6',
      title: 'A message to Charleston',
      photo: { imageId: 'lincoln-1860', focus: 'center 30%' },
      briefing: [
        'The relief ships are ready. The Confederates in Charleston have cannons on every side of the harbor, and they will see the ships coming.',
        'If the ships arrive with no warning and the Confederates fire on them, people will ask who began the fighting. If you warn South Carolina first, the Confederates will have time to prepare.',
      ],
      advice: [
        {
          from: 'The case for telling them',
          says: 'A message that only food is coming puts the choice on South Carolina. If it fires on bread, the Confederacy will have begun the war in the eyes of the border states.',
        },
        {
          from: 'The case for surprise',
          says: 'A warning gives the Confederates time to aim their guns. If the ships arrive without notice, they might get the food in before anyone can stop them.',
        },
      ],
      question: 'Do you warn South Carolina?',
      options: [
        {
          id: 'tell',
          label: 'Tell South Carolina first',
          detail: 'Send word to the governor that the ships carry food only, and that force will be used only if they are resisted.',
          real: true,
          estimate: 'This made your purpose public before the ships arrived, and left the Confederacy to choose whether to fire on ships carrying food for a hungry garrison.',
        },
        {
          id: 'surprise',
          label: 'Sail without notice',
          detail: 'Send the ships quietly and say nothing until they reach the harbor.',
          estimate:
            'The ships might have reached the fort before the Confederates organized. Our estimate is that if they fired on a surprise, many people in the border states would have said you started it.',
        },
        {
          id: 'soldiers',
          label: 'Land soldiers with the food',
          detail: 'Send troops along and put them ashore with the supplies.',
          estimate:
            'This would have broken your own message that you were sending only food. Our estimate is that it would have given the Confederates, and the upper South, a reason to call it an invasion.',
        },
      ],
      real: 'On April 6 Lincoln sent word to Governor Francis Pickens of South Carolina. It said an attempt would be made to supply Fort Sumter with food only, and that unless it was resisted, no men, arms or ammunition would be landed.',
      then: 'The message reached Charleston before the ships did. The Confederate government answered by demanding the fort’s surrender on April 11. Anderson refused. At about 4:30 on the morning of April 12, Confederate guns opened fire on Fort Sumter.',
      sources: [NPS, ABT],
    },
    {
      id: 'troops',
      date: 'April 13 to 15',
      title: 'Fire on the flag',
      photo: { imageId: 'fort-sumter-1861', focus: 'center 40%' },
      briefing: [
        'The Confederates shelled the fort for about thirty-four hours. Anderson surrendered on April 13. No one on either side was killed by the shelling, and the soldiers left the next day with their flag.',
        'The North is angry, and governors are offering troops. Congress is not in session. Eight slave states are still in the Union, and Virginia is debating whether to leave.',
      ],
      advice: [
        {
          from: 'Northern governors',
          says: 'Many offer volunteers and want a call for troops right away to put down what they call a rebellion.',
        },
        {
          from: 'Unionists in the upper South',
          says: 'Warn that a call for troops from the North will push undecided states to the Confederacy. They ask for patience.',
        },
      ],
      question: 'What do you do?',
      options: [
        {
          id: 'call',
          label: 'Call for 75,000 volunteers and summon Congress',
          detail: 'Ask the states for militia for ninety days, and call Congress into session in July.',
          real: true,
          estimate: 'This answered the attack firmly and brought in the Northern states, but it forced the undecided states to choose a side.',
        },
        {
          id: 'wait',
          label: 'Wait for Congress',
          detail: 'Call no troops yet, and let Congress decide how to respond when it meets.',
          estimate:
            'Congress was not in session, and it would take weeks to gather. Our estimate is that waiting would have looked like weakness in the North and given the Confederacy time to organize.',
        },
        {
          id: 'let-go',
          label: 'Let the seceded states go',
          detail: 'Accept the separation and try to keep the remaining states in the Union.',
          ends: true,
          estimate:
            'Nobody can say what a divided country would have looked like. Our estimate is that it would have given up the policy that had elected you, and we cannot follow the road further.',
        },
      ],
      real: 'On April 15 Lincoln called on the states for 75,000 militia for ninety days, and called Congress into special session in July.',
      then: 'Northern states filled their quotas quickly. But Virginia, Arkansas, Tennessee and North Carolina refused to send troops and joined the Confederacy in the weeks that followed. The war lasted four years.',
      sources: [ABT, YAWP, NPS],
    },
  ],
};
