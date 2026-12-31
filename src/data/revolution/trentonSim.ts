import type { SimConfig } from '@/components/common/DecisionSim';

/**
 * "Winter 1776": four real decisions George Washington faced between November and December 1776.
 *
 * - `briefing`, `advice`, `real` and `then` are history; each decision lists its sources.
 * - `estimate` is our guess about a road not taken, and the page labels it that way.
 * - No quotation marks: everything here is in our own words.
 */

const ABT = {
  label: 'American Battlefield Trust, Trenton',
  url: 'https://www.battlefields.org/learn/revolutionary-war/battles/trenton',
};
const YAWP = {
  label: 'The American Yawp, The American Revolution',
  url: 'https://www.americanyawp.com/text/05-the-american-revolution/',
};

export const TRENTON_SIM: SimConfig = {
  title: 'Winter 1776',
  role: 'It is late November 1776. You are General George Washington.',
  length: 'Four decisions, November to December 26. About five minutes.',
  leader: 'Washington',
  introPhoto: { imageId: 'washington-delaware', focus: 'center 40%' },
  endPhoto: { imageId: 'washington-delaware', focus: 'center' },
  outcome: {
    same: 'You made the same four choices Washington did. Your army beat the Hessians at Trenton on December 26, and the Revolution, which many people thought was lost that fall, went on.',
    left: 'Your road ends before the war does. Nobody can say what would have followed. In real history Washington won at Trenton on December 26, 1776, and the war lasted until 1783.',
    split: 'You split from Washington on {n} of your choices. In real history he won at Trenton on December 26, 1776, and the war lasted until 1783.',
  },
  hindsight: {
    title: 'What Washington did not know',
    points: [
      'The Hessian garrison at Trenton was about 1,500 men, and its commander ignored advice to build defenses. Washington did not know how little the Hessians expected an attack.',
      'Two of the three American columns could not cross the river that night because of the weather. Washington went on with about 2,400 men and no backup.',
      'The victory at Trenton led to more re-enlistments and gave Congress new confidence. A week later Washington won again at Princeton. The war was still seven years from its end.',
    ],
  },
  sources: [ABT, YAWP],
  readMore: { label: 'Read about the war in Chapter 6', href: '/revolution/revolution-war' },
  decisions: [
    {
      id: 'retreat',
      date: 'Late November',
      title: 'The army in flight',
      photo: { imageId: 'declaration-trumbull', focus: 'center' },
      briefing: [
        'Four months ago Congress declared independence. Since then your army has lost New York City, and the British took Fort Washington on Manhattan with thousands of your men captured. You have been pushed across New Jersey.',
        'Your soldiers are tired, many are without shoes, and the enlistments of many will end on December 31. The British, under General William Howe, are close behind.',
      ],
      advice: [
        {
          from: 'Officers who want to fight',
          says: 'Turn and make a stand in New Jersey. A battle might win back the people there, who are starting to doubt the cause.',
        },
        {
          from: 'Officers who want to save the army',
          says: 'The army is all that is left of the Revolution. Keep it alive, even if that means giving up more ground.',
        },
      ],
      question: 'What do you do with your army?',
      options: [
        {
          id: 'stand',
          label: 'Make a stand in New Jersey',
          detail: 'Dig in and fight the British where you are.',
          estimate:
            'Your army was small and worn out. Our estimate is that a full battle against the larger British force could have ended the Continental Army, and with it the war.',
        },
        {
          id: 'retreat',
          label: 'Keep retreating, over the Delaware River into Pennsylvania',
          detail: 'Put a river between your army and the British and keep it alive.',
          real: true,
          estimate: 'This kept the army in existence and put a wide river between you and the enemy, though it gave up New Jersey.',
        },
        {
          id: 'disband',
          label: 'Break up the army and call for guerrilla fighting',
          detail: 'Send men home to fight in small groups.',
          ends: true,
          estimate:
            'Nobody can say what a war of small bands would have looked like. Our estimate is that without a standing army the Revolution would have lost its main symbol, and we cannot follow the road further.',
        },
      ],
      real: 'Washington kept retreating. His army crossed New Jersey and went over the Delaware River into Pennsylvania in early December, and Howe ordered his troops into winter quarters.',
      then: 'The British spread outposts across New Jersey. Thomas Paine’s pamphlet The American Crisis was passed around the American camps. Your army sat on the western bank of the river.',
      sources: [ABT, YAWP],
    },
    {
      id: 'winter',
      date: 'December 14 to 20',
      title: 'A winter on the river',
      photo: { imageId: 'washington-delaware', focus: 'center 60%' },
      briefing: [
        'Your army is camped along the Delaware in Pennsylvania. Reinforcements are arriving. About 2,000 men under General John Sullivan came in on December 20 after General Charles Lee was captured, and 800 more came with General Horatio Gates.',
        'The British in New Jersey are spread out, and a body of Hessian soldiers holds Trenton. The river may freeze, which would let the British cross toward Philadelphia. Enlistments end in eleven days.',
      ],
      advice: [
        {
          from: 'The case for waiting',
          says: 'Winter will stop the fighting. Rest the army, rebuild it in the spring, and risk nothing more.',
        },
        {
          from: 'The case for a strike',
          says: 'When enlistments end the army may melt away. A win soon would keep men in the ranks and restore the cause.',
        },
      ],
      question: 'What do you plan?',
      options: [
        {
          id: 'wait',
          label: 'Wait for spring',
          detail: 'Stay in camp, rest and rebuild.',
          estimate:
            'The army was falling apart. Our estimate is that waiting would have let enlistments run out, and the army could have shrunk to almost nothing by spring.',
        },
        {
          id: 'terms',
          label: 'Ask the British for terms',
          detail: 'Try to end the war on the best terms you can get.',
          ends: true,
          estimate:
            'Nobody can say what terms would have been offered. Our estimate is that after losing New York this would have ended the independence movement, and we cannot follow the road further.',
        },
        {
          id: 'attack',
          label: 'Plan a surprise attack on the Hessians at Trenton',
          detail: 'Cross the river by night on Christmas and strike at dawn.',
          real: true,
          estimate: 'It was risky, but a win could lift spirits and keep men in the army.',
        },
      ],
      real: 'Washington planned a surprise attack on the Hessian garrison at Trenton. He had his men cross the Delaware on the night of December 25 and told them to march on the town. Before the army left, a note in his hand read Victory or Death, and the words became the password.',
      then: 'On the night of December 25 the army gathered at the river. The weather began to turn.',
      sources: [ABT, YAWP],
    },
    {
      id: 'crossing',
      date: 'December 25, night',
      title: 'The crossing',
      photo: { imageId: 'washington-delaware', focus: 'center' },
      briefing: [
        'The plan has three parts. One force under General John Cadwalader will attack at Bordentown to keep reinforcements away. Another under General James Ewing will cross at Trenton and seize the bridge. You will lead the main force of about 2,400 men across nine miles north of the town.',
        'The army is behind schedule. Rain turns to sleet and then snow, and the river is full of ice. Word comes that Cadwalader and Ewing cannot cross.',
      ],
      advice: [
        {
          from: 'The case for turning back',
          says: 'Without the other two forces the main attack could be cut off. The weather is dangerous, and a failed attack would end the army.',
        },
        {
          from: 'The case for going on',
          says: 'Everyone is on the river already. Enlistments end in days. No other chance like this may come.',
        },
      ],
      question: 'Do you go on?',
      options: [
        {
          id: 'back',
          label: 'Turn back',
          detail: 'Call it off and try again another night.',
          estimate:
            'The Hessians had been warned to be on guard, and enlistments were running out. Our estimate is that a second attempt might never have come.',
        },
        {
          id: 'go',
          label: 'Cross and march with the men you have',
          detail: 'Go on with the main force, without the other two columns.',
          real: true,
          estimate: 'It was a gamble on surprise, with no backup if it failed.',
        },
        {
          id: 'wait',
          label: 'Wait a day for the other columns',
          detail: 'Hold the crossing and try again when the weather clears.',
          estimate:
            'Waiting would have given the Hessians another day to be warned. Our estimate is that the Christmas surprise would have been lost.',
        },
      ],
      real: 'Washington went on. His army crossed in the storm, using Durham boats for the men and large ferries for the horses and cannon. It took far longer than planned, and the men began the march to Trenton at about four in the morning.',
      then: 'The army marched through sleet and snow toward Trenton. Washington knew a dawn attack was no longer possible.',
      sources: [ABT, YAWP],
    },
    {
      id: 'after',
      date: 'December 26, midday',
      title: 'After Trenton',
      photo: { imageId: 'washington-delaware', focus: 'center 25%' },
      briefing: [
        'The attack worked. Your men took the Hessian garrison by surprise and captured about nine hundred soldiers, with two of your own men dying from the cold and five wounded.',
        'Your army is worn out. Cadwalader and Ewing never crossed, so you have only the 2,400 men you started with, and the British have more troops at Princeton and New Brunswick.',
      ],
      advice: [
        {
          from: 'The case for pushing on',
          says: 'The British are shaken. Strike Princeton and New Brunswick now, before they recover.',
        },
        {
          from: 'The case for pulling back',
          says: 'The men have marched all night in a storm and have no rest. Take the prisoners and supplies and recross the river while you can.',
        },
      ],
      question: 'What do you do now?',
      options: [
        {
          id: 'push',
          label: 'Push on to Princeton and New Brunswick',
          detail: 'Press the attack before the British recover.',
          estimate:
            'Your men were exhausted and the other columns were missing. Our estimate is that you did not have the force to take two more towns and risked losing what you had won.',
        },
        {
          id: 'return',
          label: 'Take the prisoners and recross the river',
          detail: 'Return to Pennsylvania with your captures.',
          real: true,
          estimate: 'It kept the army safe and the prize in hand, and left more fighting for later.',
        },
        {
          id: 'hold',
          label: 'Stay in Trenton',
          detail: 'Hold the town and wait for the British to come.',
          estimate:
            'The British had more troops nearby. Our estimate is that sitting in an open town with a tired army would have invited an attack you could not meet.',
        },
      ],
      real: 'By noon Washington had his army back across the Delaware into Pennsylvania, with the prisoners and the captured supplies. He judged that without Cadwalader and Ewing he did not have enough men to attack Princeton and New Brunswick.',
      then: 'A week later, Washington won again at the Battle of the Assunpink Creek and the Battle of Princeton. New Jersey was largely won back, and re-enlistments rose.',
      sources: [ABT, YAWP],
    },
  ],
};
