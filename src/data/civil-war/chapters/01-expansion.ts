import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-expansion',
  number: 1,
  timeframe: '1844–1848',
  leadImageId: 'buena-vista-1847',
  title: 'Expansion and the war with Mexico',
  subtitle: 'The country grew to the Pacific and reopened the fight over slavery',
  summary:
    'In the 1840s, many Americans wanted the country to reach the Pacific. The United States took in Texas, then fought Mexico. The peace treaty of 1848 gave the United States a huge stretch of land. Would slavery be allowed there?',
  layout: 'layered',
  sideLabels: ['The United States', 'Mexico and critics'],
  story: {
    objectives: {
      ah1: [
        'Explain why many Americans wanted to move west',
        'Describe how the war with Mexico started and ended',
        'Explain why new land caused a fight over slavery',
      ],
      apush: [
        'Explain the causes and effects of westward expansion from 1844 to 1877 (Topic 5.2)',
        'Explain the causes and effects of the Mexican-American War (Topic 5.3)',
        'Compare claims in sources about who started the war (Skill 3.A)',
      ],
    },
    beats: [
      {
        id: 'texas',
        imageId: 'polk-portrait',
        kicker: '1844–1845',
        headline: 'Texas joins the Union',
        body: [
          'In the 1820s Mexico invited American settlers into Texas, then a part of Mexico. Most came from the slaveholding South. When Mexico outlawed slavery in 1829, they ignored the law. In 1836 the settlers rebelled, and after a victory at San Jacinto, Texas became an independent republic.[^cw1-4]',
          'Many Americans believed their country was meant to spread across the continent. In 1844 James K. Polk ran for president promising to take Texas, Oregon and California, and he won.[^cw1-4] The next year an editor named John O’Sullivan gave the idea a name: Manifest Destiny.[^cw1-3] Congress voted to annex Texas, and it became a slave state in December 1845.[^cw1-1]',
        ],
        checkId: 'cw1-q1',
      },
      {
        id: 'border',
        kicker: '1845–1846',
        headline: 'A disputed border',
        body: [
          'Texans said their border was the Rio Grande. Mexico said it was the Nueces River, farther north. In late 1845 Polk sent an envoy, John Slidell, to buy the land and California too. Mexico would not meet him. So Polk sent troops under Zachary Taylor into the land between the rivers.[^cw1-1][^cw1-4]',
          'In April 1846 Mexican troops attacked and killed eleven of Taylor’s men.[^cw1-4] Polk told Congress: “Mexico has passed the boundary of the United States, has invaded our territory and shed American blood upon the American soil.”[^CW01] State Department historians see it another way: “Polk used news of skirmishes inside disputed territory between Mexican troops and Taylor’s army to gain Congressional support for a declaration of war against Mexico.”[^CW02] Congress declared war on May 13, 1846.[^cw1-1]',
        ],
        visual: { kind: 'quote', citationId: 'CW01' },
        checkId: 'cw1-q2',
      },
      {
        id: 'war',
        imageId: 'buena-vista-1847',
        kicker: '1846–1848',
        headline: 'War and a treaty',
        body: [
          'U.S. armies fought in northern Mexico and then took Mexico City in September 1847.[^cw1-1] At home, critics called it Mr. Polk’s War. Disease killed seven times as many American soldiers as the fighting did.[^cw1-4]',
          'The Treaty of Guadalupe Hidalgo ended the war in February 1848. “Mexico ceded 55 percent of its territory”.[^CW04] Ceded means gave up. The United States paid $15 million for land that became California, Nevada, Utah, most of Arizona and parts of four other states.[^cw1-2][^cw1-4]',
        ],
        checkId: 'cw1-q3',
      },
      {
        id: 'wilmot',
        kicker: '1846',
        headline: 'The question that would not go away',
        body: [
          'Early in the war, a Northern congressman named David Wilmot proposed that in any land won from Mexico “neither slavery nor involuntary servitude shall ever exist”.[^CW03]',
          'The Wilmot Proviso never became law, because Southern senators blocked it. But the fight it started did not end. Northerners wanted the new land kept free, and Southerners wanted the right to bring enslaved people there.[^cw1-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw1-q4',
      },
      {
        id: 'legacy',
        kicker: '1848',
        headline: 'A bigger country, a deeper split',
        body: [
          'The war added more than 525,000 square miles to the United States, and the Mexicans living there were now inside its borders.[^cw1-2] It also made Zachary Taylor president and trained many officers who would later lead armies in the Civil War.[^cw1-4]',
          'The writer Ralph Waldo Emerson had warned that conquering Mexico would poison the country. He was right in one way. Every new territory raised the same question of slave or free, and the answer would decide which side held power in Congress.[^cw1-4]',
        ],
        checkId: 'cw1-q5',
      },
    ],
    debate: {
      question: 'Did Mexico start the war, or did the United States?',
      agreed:
        'The first fighting took place on land that both countries claimed.[^cw1-1][^CW02] People disagree about who was to blame.',
      positions: [
        {
          label: 'Mexico attacked',
          claim: 'Mexican troops crossed the Rio Grande and killed American soldiers, so the United States had to answer.',
          evidence: [
            'Polk said Mexico had shed American blood on American soil.[^CW01]',
            'Texas had become a state and claimed the Rio Grande as its border.[^cw1-1]',
          ],
        },
        {
          label: 'Polk pushed for war',
          claim: 'Polk wanted land, sent troops into disputed ground and used the clash to get a war.',
          evidence: [
            'Polk ordered Taylor into the disputed land before any fighting.[^cw1-1]',
            'He used news of the skirmishes to win support for war.[^CW02]',
          ],
        },
      ],
    },
    evidence: ['CW01', 'CW02', 'CW03', 'CW04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Polk wins the election', date: '1844' },
            { label: 'Texas becomes a state', date: 'December 1845' },
            { label: 'The United States declares war', date: 'May 1846' },
            { label: 'U.S. forces take Mexico City', date: 'September 1847' },
            { label: 'The peace treaty is signed', date: 'February 1848' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, how did the war with Mexico start?',
          starters: ['Both countries claimed', 'Polk sent troops', 'After the fighting'],
          checklist: ['Mentions the disputed border', 'Mentions Polk sending troops', 'Mentions the declaration of war'],
          model:
            'Both countries claimed the land between two rivers. Polk sent troops into it, and fighting broke out. After the fighting, Polk said Mexico had attacked, and the United States declared war.',
        },
        {
          kind: 'explain',
          prompt: 'Why did winning more land cause trouble at home?',
          starters: ['The new land', 'The North and South', 'This mattered because'],
          checklist: ['Mentions slavery in the new land', 'Mentions power in Congress or the North and South'],
          model:
            'The new land raised the question of whether slavery would be allowed there. The North and South disagreed. This mattered because new states would change who held power in Congress.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW01',
          intro: 'Read this part of Polk’s war message, then answer the questions.',
          questions: [
            { id: 'cw1-s1', question: 'What is the speaker trying to persuade Congress of?', options: ['That Mexico had started a war the country must answer', 'That Texas should be returned to Mexico', 'That slavery should be banned in the West', 'That Britain was about to invade Oregon'], correctIndex: 0, rationale: 'He says Mexico invaded and shed blood on American soil.' },
            { id: 'cw1-s2', question: 'Which fact would a critic use to challenge this claim?', options: ['Mexico had abolished its army', 'Congress had already ended the war', 'The land where fighting began was disputed', 'Texas had never asked to join the Union'], correctIndex: 2, rationale: 'Mexico also claimed the land between the rivers.' },
            { id: 'cw1-s3', question: 'Which idea helped build support for Polk’s goals?', options: ['Isolationism', 'Manifest Destiny', 'The Social Gospel', 'Containment'], correctIndex: 1, rationale: 'Many believed the country was meant to spread west.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW03',
          intro: 'Answer (a), (b), and (c) using the words of the Wilmot Proviso.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the excerpt proposes.', model: 'It would ban slavery in land the United States won from Mexico.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Southerners opposed it.', model: 'It would keep slavery from spreading and could weaken the South’s power in Congress.' },
            { label: 'c', prompt: 'Briefly explain ONE later development tied to this fight.', model: 'The Compromise of 1850 tried to settle the status of the new lands.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Mexican-American War increased sectional conflict.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the war raised the conflict.' },
            { label: 'Context', hint: 'The Missouri Compromise of 1820 and westward movement.' },
            { label: 'Evidence', hint: 'The Wilmot Proviso and the huge new territory.' },
            { label: 'Other causes', hint: 'Slavery had divided the country before 1846.' },
            { label: 'Complexity', hint: 'Weigh a new cause against an old one made sharper.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Texas joined the Union in 1845, and a border dispute led to war with Mexico in 1846.[^cw1-1]',
      'The 1848 treaty gave the United States vast new land and reopened the fight over slavery.[^cw1-2][^CW03]',
    ],
    keyEvents: [
      { date: 'Dec 1845', title: 'Texas statehood', detail: 'Texas joins the Union as a state with slavery.' },
      { date: 'May 13, 1846', title: 'War declared', detail: 'The United States declares war on Mexico.' },
      { date: 'Aug 1846', title: 'Wilmot Proviso', detail: 'A plan to ban slavery in new land is introduced.' },
      { date: 'Feb 2, 1848', title: 'Peace treaty', detail: 'Mexico gives up more than half its territory.' },
    ],
  },
  washington: {
    keyActors: ['James K. Polk', 'Zachary Taylor', 'David Wilmot'],
    strategicObjective: 'Expand the country to the Pacific.',
    underlyingAssumptions: ['The Rio Grande was the border of Texas.[^cw1-1]'],
    internalDebates: ['Whether new land should be open to slavery.[^CW03]'],
    homeFrontConstraints: ['Congress had to approve a war.[^CW02]'],
  },
  hanoi: {
    keyActors: ['The Mexican government', 'Mexicans living in the lands given up', 'American critics of the war'],
    strategicObjective: 'Hold Mexico’s land.',
    underlyingAssumptions: ['The border of Texas was the Nueces River.[^cw1-1]'],
    internalDebates: ['How to answer U.S. troops in disputed land.[^cw1-1]'],
    homeFrontConstraints: ['Mexico lost its capital in 1847.[^cw1-1]'],
  },
  causalChain: {
    decision: { actor: 'President Polk', action: 'He sent troops into land both countries claimed.', date: '1845–1846' },
    assumption: { premise: 'The land belonged to Texas.', blindSpot: 'Winning more land would reopen the slavery fight.' },
    result: { immediate: 'War with Mexico.', counterAction: 'Wilmot tried to ban slavery in the new land.' },
    unintendedConsequence: 'North and South split more sharply.',
    nextDecision: 'Would slavery be allowed in the West?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could Congress find a compromise?',
    framing: 'California soon asked to join the Union as a free state. Chapter 2 follows the fight over slavery in the West.',
  },
  citations: ['CW01', 'CW02', 'CW03', 'CW04', 'cw1-1', 'cw1-2', 'cw1-3', 'cw1-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
