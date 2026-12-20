import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-society',
  number: 1,
  timeframe: '1793–1815',
  leadImageId: 'road-travel',
  title: 'A young republic on the move',
  subtitle: 'Bad roads, steamboats, cotton mills, the cotton gin and revivals',
  summary: 'Around 1800 travel was slow and most people farmed. Steamboats and textile mills began to change that. The cotton gin made cotton pay and tied more people to slavery. Huge revivals drew thousands and filled new churches.',
  layout: 'layered',
  sideLabels: ['Older ways', 'New forces'],
  story: {
    objectives: {
      ah1: ['Describe travel and work around 1800', 'Explain how new machines changed the economy', 'Explain why revivals spread'],
      apush: [
        'Explain how technology began to change the economy (Topic 4.5)',
        'Explain how slavery expanded with cotton (Topic 4.13)',
        'Explain the causes of the Second Great Awakening (Topic 4.10)',
      ],
    },
    beats: [
      {
        id: 'roads',
        kicker: '1810',
        headline: 'Six weeks to Ohio',
        body: [
          'In 1810 Margaret Dwight left New Haven, Connecticut, to move to Ohio by wagon. The journey was under five hundred miles and took six weeks, over roads so poor that travel itself was an ordeal.[^je1-1] For most Americans, moving people or goods overland was slow and costly, and farmers far from a river had little chance to sell what they grew.',
          'She wrote that “the reason so few are willing to return from the Western country, is not that the country is so good, but because the journey is so bad.”[^JE01] Her complaint points to a national problem. The country was spreading west much faster than its roads, and better links between regions would become a major political question.[^je1-1]',
        ],
        visual: { kind: 'quote', citationId: 'JE01' },
        checkId: 'je1-q1',
      },
      {
        id: 'steam',
        imageId: 'steamboat-clermont',
        kicker: '1807',
        headline: 'Power on the river',
        body: [
          'Water offered an easier route than land, but boats had long waited on the wind or drifted with the current. Going upstream was especially hard. In 1807 Robert Fulton’s steamboat, the Clermont, traveled from New York City to Albany in 32 hours.[^je1-2]',
          'Steamboats soon spread to the major rivers, including the Mississippi, and by the 1830s more than a thousand were in service.[^je1-2] Goods could now move against the current as well as with it. That mattered most in the West, where farmers depended on rivers to reach buyers and to bring in manufactured goods. Cheaper, faster transport began to turn local economies into a wider market.',
        ],
        checkId: 'je1-q2',
      },
      {
        id: 'mills',
        kicker: '1790–1813',
        headline: 'The first mills',
        body: [
          'Britain led the world in textile machinery. The British tried to keep their advantage by forbidding skilled mechanics to emigrate. Samuel Slater came anyway. Working with American merchants in Pawtucket, Rhode Island, he built the country’s first successful water-powered cotton mill in the 1790s.[^je1-3] The embargo and the War of 1812 later cut off imports and pushed more merchants to invest in manufacturing.',
          'In 1813 Francis Cabot Lowell and a group of Boston investors formed a company that brought spinning and weaving together with power looms. Many early mill workers were young women from New England farms. They earned wages, often for the first time, under strict rules and long hours.[^je1-3] Work was beginning to move from households into factories.',
        ],
        checkId: 'je1-q3',
      },
      {
        id: 'cotton',
        imageId: 'cotton-gin',
        kicker: '1793',
        headline: 'The cotton gin',
        body: [
          'Northern mills needed raw cotton, and the South supplied it. In 1793 Eli Whitney developed the cotton gin, likely with help from the ideas of enslaved people. The machine pulled seeds from the fiber far faster than hands could, which made short-staple cotton profitable across a wide area.[^je1-4]',
          'Planters carried the crop west onto new land and forced more people to grow and pick it. The enslaved population rose from under 700,000 in 1790 to more than 1.5 million by 1820.[^je1-4] [^je1-1] Many in the founding generation had expected slavery to fade. Instead cotton tied it to the growth of the whole economy, including the mills and merchants of the North.',
        ],
        checkId: 'je1-q4',
      },
      {
        id: 'revival',
        imageId: 'camp-meeting',
        kicker: '1801',
        headline: 'Cane Ridge',
        body: [
          'Religion was changing along with the economy. In August 1801 thousands gathered at Cane Ridge, Kentucky, for a revival, perhaps one in ten people in the state. Methodist, Baptist and Presbyterian preachers spoke, and women urged listeners to repent as well.[^je1-5]',
          'Cane Ridge was part of a wider movement called the Second Great Awakening. Its preachers taught that people could choose to accept salvation. This broke with the older Calvinist belief in predestination, which held that God had already decided who would be saved.[^je1-6] A faith built on personal choice fit a society that increasingly valued the judgment of ordinary people.',
        ],
        checkId: 'je1-q5',
      },
      {
        id: 'churches',
        kicker: 'After the revivals',
        headline: 'New churches',
        body: [
          'The revivals helped new churches grow quickly. Methodists sent preachers from place to place and reached settlers far from any town. Methodism grew from under a thousand members at the end of the 1700s to about a third of all church members by the middle of the 1800s. Baptists expanded as well.[^je1-5]',
          'Black Christians also built institutions of their own. In the 1790s Richard Allen formed the African Methodist Episcopal Church, where Black members could lead worship and manage their own affairs.[^je1-6] Two historians’ view is plain: “Camp meetings captured the democratizing spirit of the American Revolution.”[^JE02] Ordinary people, not only educated ministers, claimed a voice in matters of faith.',
        ],
        visual: { kind: 'quote', citationId: 'JE02' },
        checkId: 'je1-q6',
      },
    ],
    debate: {
      question: 'Did the changes of these years bring more freedom?',
      agreed: 'New machines and new churches changed daily life.[^je1-3] [^je1-5]',
      positions: [
        {
          label: 'New forces',
          claim: 'Mills, steamboats and revivals opened new choices.',
          evidence: ['Farm women could earn wages.[^je1-3]', 'People could choose their faith.[^je1-6]'],
        },
        {
          label: 'Older ways',
          claim: 'The gains were uneven and slavery grew.',
          evidence: ['Cotton spread forced labor.[^je1-4]', 'Travel stayed slow in much of the country.[^je1-1]'],
        },
      ],
    },
    evidence: ['JE01', 'JE02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Whitney develops the cotton gin', date: '1793' },
            { label: 'Revival at Cane Ridge', date: '1801' },
            { label: 'Fulton’s steamboat runs to Albany', date: '1807' },
            { label: 'Lowell’s company is formed', date: '1813' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the cotton gin change the South?',
          starters: ['Before the gin', 'The gin', 'As a result'],
          checklist: ['Mentions faster cleaning', 'Mentions slavery growing'],
          model: 'Before the gin, cleaning cotton took much hand labor. The gin made it quick and profitable. As a result, planters spread cotton and slavery west.',
        },
        {
          kind: 'explain',
          prompt: 'Why did revivals appeal to so many people?',
          starters: ['Preachers said', 'Meetings were', 'This fit'],
          checklist: ['Mentions choosing salvation', 'Mentions open or emotional style'],
          model: 'Preachers said anyone could be saved. Meetings were open and full of feeling. This fit a time when people talked more about equality.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE01',
          intro: 'Read the travel journal, then answer the questions.',
          questions: [
            {
              id: 'je1-s1',
              question: 'The writer is mainly complaining about',
              options: ['the price of western land', 'the lack of churches', 'the difficulty of travel', 'the quality of the soil'],
              correctIndex: 2,
              rationale: 'She says the journey itself is what stops people returning.',
            },
            {
              id: 'je1-s2',
              question: 'Which later development most directly answered this problem?',
              options: ['The cotton gin and new mills', 'The religious revivals of the Great Awakening', 'The growth of Black churches', 'Better roads and the Erie Canal'],
              correctIndex: 3,
              rationale: 'Transport improvements cut travel time.',
            },
            {
              id: 'je1-s3',
              question: 'A historian would use this journal most carefully by',
              options: [
                'assuming every route was exactly the same',
                'ignoring it because it is a private journal',
                'treating it as one traveller’s account',
                'using it to prove that the West had no settlers',
              ],
              correctIndex: 2,
              rationale: 'One account shows conditions but not every case.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE02',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the authors’ claim.',
              model: 'They claim camp meetings carried the democratic spirit of the Revolution.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE piece of evidence for the claim.',
              model: 'Preachers told ordinary people they could choose salvation, and women also exhorted.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE limit on equality in the same period.',
              model: 'The number of enslaved people grew as cotton spread.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the American economy changed between 1793 and 1815.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed and for whom.' },
            { label: 'Context', hint: 'A farming nation with poor transport.' },
            { label: 'Change', hint: 'Steamboats, mills and the cotton gin.' },
            { label: 'Continuity', hint: 'Farming, slow roads and slavery.' },
            { label: 'Complexity', hint: 'Compare the North with the South.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'In 1800 distance was the great fact of American life.[^je1-1]',
      'Steam, mills and cotton began to shrink it and to bind the economy to slavery, while revivals reshaped belief.[^je1-4] [^je1-5]',
    ],
    keyEvents: [
      { date: '1793', title: 'Cotton gin', detail: 'Cotton becomes far more profitable.' },
      { date: '1801', title: 'Cane Ridge', detail: 'A great revival in Kentucky.' },
      { date: '1807', title: 'Fulton’s steamboat', detail: 'Steam travel reaches the Hudson.' },
      { date: '1813', title: 'Boston Manufacturing Company', detail: 'Power looms arrive in New England.' },
    ],
  },
  washington: {
    keyActors: ['Farm families', 'Craft workers'],
    strategicObjective: 'Keep their living and their way of life.',
    underlyingAssumptions: ['Change comes slowly.[^je1-1]'],
    internalDebates: ['Whether wage work is good for them.[^je1-3]'],
    homeFrontConstraints: ['Poor roads limit markets.[^je1-1]'],
  },
  hanoi: {
    keyActors: ['Robert Fulton', 'Samuel Slater', 'Eli Whitney'],
    strategicObjective: 'Use machines to make and move more.',
    underlyingAssumptions: ['New methods will pay.[^je1-3]'],
    internalDebates: ['How to fund and protect inventions.[^je1-3]'],
    homeFrontConstraints: ['British bans on sharing machines.[^je1-3]'],
  },
  causalChain: {
    decision: { actor: 'Eli Whitney', action: 'He built a machine to clean cotton.', date: '1793' },
    assumption: { premise: 'Cleaning was the main bottleneck.', blindSpot: 'Faster cleaning would raise the demand for field labor.' },
    result: { immediate: 'Cotton planting surged.', counterAction: 'Planters moved west with enslaved workers.' },
    unintendedConsequence: 'Slavery grew stronger, not weaker.',
    nextDecision: 'Would the nation let slavery spread west?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who would lead this growing nation?', framing: 'The election of 1800 had just handed power to Jefferson’s party.' },
  citations: ['JE01', 'JE02', 'je1-1', 'je1-2', 'je1-3', 'je1-4', 'je1-5', 'je1-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
