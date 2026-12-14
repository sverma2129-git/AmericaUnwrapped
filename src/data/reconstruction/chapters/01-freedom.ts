import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-freedom',
  number: 1,
  timeframe: '1865',
  leadImageId: 'freedmen-school',
  title: 'What freedom meant',
  subtitle: 'News of freedom, searches for family, schools and the hope for land',
  summary:
    'The war ended in 1865, and about four million people were leaving slavery. They looked for lost family, opened schools and asked for land. Congress set up the Freedmen’s Bureau to help. The 13th Amendment ended slavery. Whether freed people would get land, votes and citizenship was still undecided.',
  layout: 'layered',
  sideLabels: ['The government', 'Freed people'],
  story: {
    objectives: {
      ah1: [
        'Describe what freed people wanted after slavery',
        'Explain what the Freedmen’s Bureau did',
        'Describe the promise of land and what the 13th Amendment did',
      ],
      apush: [
        'Explain the effects of government policy during Reconstruction on society (Topic 5.10)',
        'Explain debates over the rights of freed people (Topic 5.10)',
        'Explain the point of view of a source written by a freed man (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'juneteenth',
        kicker: 'June 19, 1865',
        headline: 'The news reaches Texas',
        body: [
          'The war left much of the South in ruins, and news of freedom traveled slowly. In June 1865 a Union general arrived in Texas with an order. It said that “all slaves are free. This involves an absolute equality of personal rights and rights of property between former masters and slaves”.[^RC01][^rc1-5]',
          'The same order told freed people to stay where they were and work for wages.[^rc1-1] Americans now mark June 19 as Juneteenth. In December 1865 the 13th Amendment ended slavery everywhere in the country.[^rc1-3]',
        ],
        visual: { kind: 'quote', citationId: 'RC01' },
        checkId: 'rc1-q1',
      },
      {
        id: 'family',
        kicker: '1865',
        headline: 'Family and pay',
        body: [
          'Slavery had torn families apart through sales. After the war, freed people left plantations to search for husbands, wives, parents and children. Some placed newspaper ads looking for lost relatives, and those ads kept appearing for decades. Many couples held weddings to make their marriages legal. Some people chose new last names, such as Freeman or Lincoln.[^rc1-2][^rc1-5]',
          'Freedom also meant being paid. Jourdon Anderson had moved to Ohio, and his former owner wrote asking him to come back to work. Anderson answered with a test: “we have concluded to test your sincerity by asking you to send us our wages for the time we served you.”[^RC02]',
        ],
        checkId: 'rc1-q2',
      },
      {
        id: 'schools',
        imageId: 'freedmen-school',
        kicker: '1865–1866',
        headline: 'Going to school',
        body: [
          'In most of the South it had been hard or illegal for enslaved people to learn to read. Now teachers and churches opened schools, and people of every age came. A single classroom might hold more than fifty students, from three-year-olds to people of eighty.[^rc1-4][^rc1-5]',
          'Booker T. Washington later called it a whole race trying to go to school.[^rc1-5] Jourdon Anderson wrote that “the great desire of my life now is to give my children an education”.[^RC03] Black churches often doubled as schoolhouses, and many of the first Black political leaders were ministers.[^rc1-5]',
        ],
        checkId: 'rc1-q3',
      },
      {
        id: 'bureau',
        imageId: 'freedmens-bureau-print',
        kicker: 'March 1865',
        headline: 'The Freedmen’s Bureau',
        body: [
          'Congress set up the Freedmen’s Bureau to help people move from slavery to freedom. It handed out food, ran hospitals and helped start schools.[^rc1-2]',
          'It also oversaw work contracts between planters and freed people. Its agents sometimes pressured freed people to sign contracts with their former owners, but the Bureau also ran courts where workers could complain about abuse or unpaid wages.[^rc1-2][^rc1-5] It was small, and its job was huge.',
        ],
        checkId: 'rc1-q4',
      },
      {
        id: 'land',
        kicker: 'January 1865',
        headline: 'Forty acres',
        body: [
          'Many freed people believed land was the key to real freedom. In January 1865 General Sherman set aside coastal land in Georgia and South Carolina for them. His order said “each family shall have a plot of not more than (40) forty acres of tillable ground”.[^RC04] Tillable means fit for farming.',
          'Sherman did not have the legal power to give the land away, and the promise did not last.[^rc1-5] Chapter 5 shows what happened to the land.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc1-q5',
      },
    ],
    debate: {
      question: 'What did freedom need to be real?',
      agreed: 'The 13th Amendment ended slavery.[^rc1-3] People disagreed about what the government owed freed people next.',
      positions: [
        {
          label: 'Land and pay',
          claim: 'Without land or fair wages, freed people would still depend on former owners.',
          evidence: ['Sherman’s order set aside plots of up to forty acres.[^RC04]', 'Anderson asked for years of unpaid wages.[^RC02]'],
        },
        {
          label: 'Schools and protection',
          claim: 'Education, legal marriage and fair contracts would let people build their own lives.',
          evidence: ['The Freedmen’s Bureau helped start schools and watched contracts.[^rc1-2]', 'Anderson named schooling as his great desire.[^RC03]'],
        },
      ],
    },
    evidence: ['RC01', 'RC02', 'RC03', 'RC04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Sherman sets aside coastal land', date: 'January 1865' },
            { label: 'Congress sets up the Freedmen’s Bureau', date: 'March 1865' },
            { label: 'Texas learns that enslaved people are free', date: 'June 1865' },
            { label: 'Jourdon Anderson answers his old owner', date: 'August 1865' },
            { label: 'The 13th Amendment is ratified', date: 'December 1865' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did freed people want in 1865?',
          starters: ['Many wanted', 'They also hoped', 'These mattered because'],
          checklist: ['Mentions family or marriage', 'Mentions education', 'Mentions land or pay'],
          model: 'Many wanted to find family members and make marriages legal. They also hoped for schools, land and fair pay. These mattered because slavery had denied them all of these.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Freedmen’s Bureau help?',
          starters: ['The Bureau gave', 'It also', 'Its limit was'],
          checklist: ['Mentions food or medical care', 'Mentions schools or contracts'],
          model: 'The Bureau gave out food and ran hospitals. It also helped start schools and watched work contracts. Its limit was that it was small for such a large job.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC02',
          intro: 'Read this part of Anderson’s letter, then answer the questions.',
          questions: [
            { id: 'rc1-s1', question: 'What is the author’s main purpose?', options: ['To ask for a job on the old farm', 'To show that he expects justice before any return', 'To praise the way he was treated', 'To ask the army for protection'], correctIndex: 1, rationale: 'He asks for back pay as a test of sincerity.' },
            { id: 'rc1-s2', question: 'Which change made this letter possible?', options: ['The end of slavery', 'The Dred Scott ruling', 'The Fugitive Slave Act', 'The Kansas-Nebraska Act'], correctIndex: 0, rationale: 'A free man could name his own terms.' },
            { id: 'rc1-s3', question: 'Which later system shows the problem Anderson avoided?', options: ['The factory system', 'The spoils system', 'Sharecropping', 'Civil service'], correctIndex: 2, rationale: 'Many who stayed worked former owners’ land and fell into debt.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC01',
          intro: 'Answer (a), (b), and (c) using General Order No. 3.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the excerpt announces.', model: 'It announces that enslaved people in Texas are free and equal in personal and property rights.' },
            { label: 'b', prompt: 'Briefly explain ONE event that led to this order.', model: 'The Union had won the war, so the army could enforce emancipation in Texas.' },
            { label: 'c', prompt: 'Briefly explain ONE way equality was limited after 1865.', model: 'Southern states passed Black Codes that restricted work and movement.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which life changed for freed people in 1865.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'Slavery before the war.' },
            { label: 'Change', hint: 'Legal freedom, family and schools.' },
            { label: 'Continuity', hint: 'Little land or money, and work for planters.' },
            { label: 'Complexity', hint: 'Compare what the law said with daily life.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Freedom arrived as the war ended.[^rc1-1] The 13th Amendment ended slavery in December 1865.[^rc1-3]',
      'Freed people sought family, schooling and land, and the Freedmen’s Bureau gave some help.[^rc1-2]',
    ],
    keyEvents: [
      { date: 'Jan 1865', title: 'Field Order 15', detail: 'Sherman sets aside coastal land for freed families.' },
      { date: 'Mar 1865', title: 'Freedmen’s Bureau', detail: 'Congress creates an agency to help.' },
      { date: 'June 19, 1865', title: 'Juneteenth', detail: 'Texas learns that enslaved people are free.' },
      { date: 'Dec 1865', title: '13th Amendment', detail: 'Slavery ends across the country.' },
    ],
  },
  washington: {
    keyActors: ['General William T. Sherman', 'General Gordon Granger', 'The Freedmen’s Bureau'],
    strategicObjective: 'End slavery and restore order and farm work in the South.',
    underlyingAssumptions: ['Freed people would work for wages.[^rc1-1]'],
    internalDebates: ['Who should get abandoned land.[^rc1-2]'],
    homeFrontConstraints: ['The Bureau had to cover a huge region.[^rc1-2]'],
  },
  hanoi: {
    keyActors: ['Jourdon Anderson', 'Freed families', 'Teachers and church leaders'],
    strategicObjective: 'Reunite families, learn and earn a living of their own.',
    underlyingAssumptions: ['Freedom should include pay and schooling.[^RC02][^RC03]'],
    internalDebates: ['Whether to stay near old homes or move away.[^RC02]'],
    homeFrontConstraints: ['Most had no land or savings.[^rc1-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress and the states', action: 'They ended slavery with the 13th Amendment.', date: 'December 1865' },
    assumption: { premise: 'Ending slavery would make people free.', blindSpot: 'It did not give land, pay or the vote.' },
    result: { immediate: 'Freed people moved, married and went to school.', counterAction: 'Southern states wrote new limits into law.' },
    unintendedConsequence: 'A fight over what freedom meant.',
    nextDecision: 'How would the Southern states return?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Who would set the terms of peace?',
    framing: 'Lincoln was dead, and the new president had his own plan. Chapter 2 turns to Andrew Johnson and the Black Codes.',
  },
  citations: ['RC01', 'RC02', 'RC03', 'RC04', 'rc1-1', 'rc1-2', 'rc1-3', 'rc1-4', 'rc1-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
