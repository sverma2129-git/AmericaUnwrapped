import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-farming',
  number: 7,
  timeframe: '1862–1892',
  leadImageId: 'sod-house-family',
  title: 'Farming the Plains',
  subtitle: 'Sod, drought, falling prices and farmers who organized',
  summary: 'Plains farmers broke tough sod and faced drought and pests. New fences and farming methods helped. Prices for farm goods fell, and many farmers fell into debt. They joined together in groups such as the Farmers’ Alliances. The Supreme Court let states limit some charges.',
  layout: 'layered',
  sideLabels: ['New tools', 'New troubles'],
  story: {
    objectives: {
      ah1: [
        'Describe the problems of farming on the Plains',
        'Explain why falling prices hurt farmers',
        'Describe how farmers organized',
      ],
      apush: [
        'Explain how mechanization and markets changed farming (Topic 6.2)',
        'Explain how farmers organized in response to markets and railroads (Topic 6.2)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'sod',
        imageId: 'sod-house-family',
        kicker: '1860s–1880s',
        headline: 'Breaking the sod',
        body: [
          'Boosters sold the Plains as a garden. One ad called it a flowery meadow watered by many streams.[^we7-6] Settlers poured in. Kansas went from about 10,000 farms in 1860 to 239,000 in 1880.[^we7-6]',
          'The real Plains were dry and nearly treeless. The first job was to break the thick prairie sod, grass with roots so tangled it took a heavy plow to cut.[^we7-1]',
          'Then came the dangers. Drought, swarms of grasshoppers and early frost could wipe out a whole year’s crop.[^we7-1] Men worked the fields, and women ran the home and kept the family fed. Both jobs were needed to survive.[^we7-6]',
        ],
        checkId: 'we7-q1',
      },
      {
        id: 'methods',
        kicker: '1870s–1890s',
        headline: 'Coping with a dry land',
        body: [
          'Farmers found new tools for a hard land. Barbed wire gave them a cheap way to fence their fields and keep cattle out.[^we7-3]',
          'Rain was the bigger problem. Some farmers tried dryland farming, which meant working the soil in ways that saved what little water fell.[^we7-2]',
          'Even with new tools, farming the Plains took money. Many farms were heavily mortgaged, which means the family had borrowed against the land itself.[^we7-4]',
        ],
        checkId: 'we7-q2',
      },
      {
        id: 'prices',
        kicker: '1870–1890',
        headline: 'Prices fall',
        body: [
          'American farms grew much faster than the world’s demand for their crops. With so much wheat and cotton for sale, prices kept dropping.[^we7-4]',
          'One index of farm prices fell from 112 in 1870 to 71 in 1890, a drop of more than a third.[^we7-4] An index is a number that tracks how prices change over time.',
          'Many farmers owed money on their land, and debts do not shrink when prices fall.[^we7-4] Picture a family that borrowed when wheat sold for a dollar a bushel. If the price falls to 70 cents, they must grow far more wheat just to make the same payment.',
        ],
        checkId: 'we7-q3',
      },
      {
        id: 'court',
        imageId: 'grange-print',
        kicker: '1877',
        headline: 'Can states set limits?',
        body: [
          'Farmers also felt cheated by the businesses between them and their buyers. They paid to store their grain in large warehouses before it was shipped.',
          'Illinois passed a law limiting what grain warehouses could charge. A warehouse owner named Munn challenged it, but in 1877 the Supreme Court upheld the law.[^we7-5]',
          'The Court said: “Property does become clothed with a public interest when used in a manner to make it of public consequence, and affect the community at large.”[^WE13] A private business that affects the whole community, the Court said, can be regulated by the government.',
        ],
        visual: { kind: 'quote', citationId: 'WE13' },
        checkId: 'we7-q4',
      },
      {
        id: 'alliance',
        kicker: '1880s–1890',
        headline: 'Joining forces',
        body: [
          'Farmers decided to act together. They formed Farmers’ Alliances to buy supplies and sell crops as a group. By 1890 the largest, the Southern Alliance, claimed over 1,200,000 members.[^we7-4]',
          'About one in four Alliance members was a woman. Mary Lease of Kansas became one of its best-known speakers.[^we7-4]',
          'The Alliances were also split by race. The Southern Alliance let in white farmers only. Black farmers formed their own Colored Farmers’ Alliance. Most white members owned land, while most Black members were tenants or sharecroppers farming land owned by whites. The white Alliance supported segregation, so the two groups stayed separate and unequal.[^we7-4]',
          'The Alliances asked the national government to help. They wanted it to run the railroads and the telegraph, offer savings banks at post offices and give farmers cheap loans on stored crops.[^we7-4] In 1892 these demands became the platform of a new political party, the Populists.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we7-q5',
      },
    ],
    debate: {
      question: 'What hurt farmers most?',
      agreed: 'Farm prices fell and many farmers were in debt.[^we7-4]',
      positions: [
        {
          label: 'Markets and money',
          claim: 'Falling prices and debts squeezed even farmers who grew good crops.',
          evidence: ['Prices dropped sharply over twenty years.[^we7-4]', 'Many farms carried heavy debt.[^we7-4]'],
        },
        {
          label: 'Nature and place',
          claim: 'A dry, harsh region made farming risky whatever the price.',
          evidence: ['Drought and pests threatened crops.[^we7-1]', 'Farmers needed special methods to save water.[^we7-2]'],
        },
      ],
    },
    evidence: ['WE13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Homesteaders gain a path to western land', date: '1862' },
            { label: 'Glidden patents barbed wire', date: '1874' },
            { label: 'The Court rules in Munn v. Illinois', date: '1877' },
            { label: 'The Southern Alliance claims over a million members', date: '1890' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was farming on the Plains risky?',
          starters: ['The land', 'The weather', 'Prices'],
          checklist: ['Mentions a natural danger', 'Mentions money or prices'],
          model: 'The land was hard to break. The weather brought drought and frost. Prices could fall, leaving farmers unable to pay debts.',
        },
        {
          kind: 'explain',
          prompt: 'Why did farmers organize?',
          starters: ['Alone', 'Together', 'This led to'],
          checklist: ['Mentions a shared problem', 'Mentions an Alliance or a law'],
          model: 'Alone, a farmer had little power over prices or charges. Together, farmers could press for change. This led to large Alliances.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE13',
          intro: 'Read this part of Munn v. Illinois, then answer the questions.',
          questions: [
            {
              id: 'we7-s1',
              question: 'What does the Court say can happen to private property?',
              options: [
                'It must be handed to the army',
                'It can take on a public interest',
                'It can never be touched by any law',
                'It belongs to the first person to farm it',
              ],
              correctIndex: 1,
              rationale: 'Use that affects the community can be regulated.',
            },
            {
              id: 'we7-s2',
              question: 'Which group would most likely welcome this ruling?',
              options: [
                'Farmers paying storage charges',
                'Owners of grain warehouses',
                'Show audiences',
                'Mining companies in Nevada',
              ],
              correctIndex: 0,
              rationale: 'It upheld limits on charges.',
            },
            {
              id: 'we7-s3',
              question: 'What larger idea does the ruling support?',
              options: [
                'That Congress cannot pass any laws',
                'That farming should be banned',
                'That states may regulate some businesses',
                'That prices can only be set by kings',
              ],
              correctIndex: 2,
              rationale: 'The state’s law was upheld.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE13',
          intro: 'Answer (a), (b), and (c) using the Court’s statement.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the principle in the excerpt.',
              model: 'Property used in ways that affect the public can be regulated.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE problem that led farmers to seek such laws.',
              model: 'Farmers faced high charges while crop prices fell.',
            },
            { label: 'c', prompt: 'Briefly explain ONE other way farmers responded.', model: 'They joined Alliances to act together.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which changes in markets and technology affected farmers from 1865 to 1892.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Name the biggest effect.' },
            { label: 'Context', hint: 'Land laws and railroads.' },
            { label: 'Evidence one', hint: 'Fences, machines and distant markets.' },
            { label: 'Evidence two', hint: 'Drought and debt.' },
            { label: 'Complexity', hint: 'Link economics to farmer protest.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Plains farmers struggled with sod, drought and falling prices.[^we7-1][^we7-4]',
      'Many organized and sought laws to protect themselves.[^we7-4][^we7-5]',
    ],
    keyEvents: [
      { date: '1874', title: 'Barbed wire', detail: 'Farmers gain a cheap fence.' },
      { date: '1877', title: 'Munn v. Illinois', detail: 'States may limit warehouse charges.' },
      { date: '1890', title: 'Farmers’ Alliances', detail: 'Membership passes a million in the South.' },
    ],
  },
  washington: {
    keyActors: ['Homesteaders', 'Farm women', 'Alliance leaders'],
    strategicObjective: 'Keep their farms and earn a fair return.',
    underlyingAssumptions: ['Acting together would give them power.[^we7-4]'],
    internalDebates: ['Whether to enter politics.[^we7-4]'],
    homeFrontConstraints: ['Debt and low prices limited them.[^we7-4]'],
  },
  hanoi: {
    keyActors: ['Warehouse owners', 'Lenders', 'Courts'],
    strategicObjective: 'Profit from storing, moving and financing crops.',
    underlyingAssumptions: ['Their charges were private business.[^we7-5]'],
    internalDebates: ['How far states could regulate.[^WE13]'],
    homeFrontConstraints: ['The Court upheld some state limits.[^we7-5]'],
  },
  causalChain: {
    decision: { actor: 'Farmers', action: 'They broke the Plains and grew crops for distant markets.', date: '1860s–1880s' },
    assumption: { premise: 'Larger harvests would mean more income.', blindSpot: 'Falling prices and debt could erase the gain.' },
    result: { immediate: 'Many fell behind on payments.', counterAction: 'Farmers organized and asked for laws.' },
    unintendedConsequence: 'A national movement for reform.',
    nextDecision: 'Who held power in the new industrial economy?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who held the power?',
    framing: 'Farmers blamed railroads, banks and big business. The Gilded Age, a later unit, takes up that fight.',
  },
  citations: ['WE13', 'we7-1', 'we7-2', 'we7-3', 'we7-4', 'we7-5', 'we7-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
