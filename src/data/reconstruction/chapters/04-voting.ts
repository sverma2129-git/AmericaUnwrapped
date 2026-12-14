import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'rc-voting',
  number: 4,
  timeframe: '1866–1872',
  leadImageId: 'first-vote-1867',
  title: 'Black voters and officeholders',
  subtitle: 'New voters, new lawmakers, the 15th Amendment and a split over women’s votes',
  summary:
    'Starting in 1867, Black men voted across the South. About 2,000 held office by 1877, including Hiram Revels, the first Black senator. The 15th Amendment said race could not block the vote. It left out women, and the movement for women’s suffrage split over it.',
  layout: 'layered',
  sideLabels: ['Supporters of the 15th Amendment', 'Critics who wanted more'],
  story: {
    objectives: {
      ah1: [
        'Describe how Black men took part in government',
        'Explain what the 15th Amendment did and did not do',
        'Explain why women’s rights leaders disagreed',
      ],
      apush: [
        'Explain how Reconstruction opened political roles to formerly enslaved people (Topic 5.10)',
        'Explain how the women’s rights movement was encouraged and divided (Topic 5.10)',
        'Compare the arguments of two groups (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'first-vote',
        imageId: 'first-vote-1867',
        kicker: '1867–1868',
        headline: 'The first vote',
        body: [
          'Before the war, only five Northern states let Black men vote on equal terms with white men. After Congress ordered the South to drop race limits on voting in 1867, Black men across the region registered and voted, many for the first time. They built the Republican Party in the South from the ground up.[^rc4-1][^rc4-5]',
          'Black delegates helped write new state constitutions in 1868. Those constitutions set up public schools, which the South had barely had before. By the end of Reconstruction every Southern state had a public school system. The new governments also opened hospitals and orphanages to both races, though often in separate buildings.[^rc4-1][^rc4-5]',
        ],
        checkId: 'rc4-q1',
      },
      {
        id: 'office',
        imageId: 'black-congressmen-1872',
        kicker: '1870–1877',
        headline: 'In office',
        body: [
          'In 1870 Hiram Revels of Mississippi became the first African American senator.[^rc4-2] He was a minister who had recruited Black soldiers. Blanche K. Bruce, also of Mississippi, later served in the Senate too, and fourteen Black men served in the House.[^rc4-5]',
          'More than a thousand Black men held state offices, and almost 800 served in state legislatures. In South Carolina, Black lawmakers held a majority in the state house for years. P. B. S. Pinchback served as governor of Louisiana for 34 days. No other Black American became a state governor until 1989.[^rc4-1][^rc4-5] When white Democrats took back power, nearly all of these officials lost their jobs.[^rc4-5]',
        ],
        checkId: 'rc4-q2',
      },
      {
        id: 'fifteenth',
        imageId: 'fifteenth-amendment-print',
        kicker: '1869–1870',
        headline: 'The 15th Amendment',
        body: [
          'Republicans added one more amendment. It said the right to vote “shall not be denied or abridged by the United States or by any State on account of race, color, or previous condition of servitude.”[^RC11] Abridged means cut back.',
          'It did not ban fees or reading tests. Southern states would later use both.',
        ],
        visual: { kind: 'quote', citationId: 'RC11' },
        checkId: 'rc4-q3',
      },
      {
        id: 'harper',
        imageId: 'frances-harper',
        kicker: '1866',
        headline: 'Bound up together',
        body: [
          'Women’s rights leaders had worked beside abolitionists for years, and they hoped Reconstruction would bring the vote to women too. Frances Ellen Watkins Harper, a Black poet and speaker, told a women’s convention: “We are all bound up together in one great bundle of humanity”.[^RC12]',
          'She also warned white women that Black women faced more than they did. “You white women speak here of rights. I speak of wrongs.”[^RC13] Frederick Douglass argued that the vote was a matter of life and death for Black men in the South in a way it was not yet for women.[^rc4-5]',
        ],
        checkId: 'rc4-q4',
      },
      {
        id: 'split',
        kicker: '1869',
        headline: 'The movement splits',
        body: [
          'The 14th Amendment had put the word male into the Constitution for the first time, and the 15th did not mention sex. Elizabeth Cady Stanton and Susan B. Anthony opposed the 15th for leaving out women. Lucy Stone and others backed it.[^rc4-3][^rc4-5]',
          'Stanton also used racist arguments. She said educated white women deserved the vote more than Black men. Frederick Douglass called her language offensive.[^rc4-4] In 1869 the movement split into two groups.[^rc4-3]',
          'Some women tried to vote anyway, arguing the new amendments already protected them. About 700 registered between 1868 and 1872. Anthony was arrested for voting. In 1875 the Supreme Court ruled that citizenship did not include a right to vote.[^rc4-5] Women did not win a national right to vote until 1920.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'rc4-q5',
      },
    ],
    debate: {
      question: 'Should suffrage have come to all at once?',
      agreed: 'The 15th Amendment protected votes against race, not sex.[^RC11] Reformers split over it.[^rc4-3]',
      positions: [
        {
          label: 'Secure Black men’s votes now',
          claim: 'Black men faced danger and needed the vote at once, even if women had to wait.',
          evidence: ['The amendment barred denial because of race.[^RC11]', 'Lucy Stone’s side supported it.[^rc4-3]'],
        },
        {
          label: 'Votes for women too',
          claim: 'An amendment that left out half the people was not acceptable.',
          evidence: ['Stanton and Anthony opposed it for that reason.[^rc4-3]', 'Harper described burdens that Black women carried.[^RC13]'],
        },
      ],
    },
    evidence: ['RC11', 'RC12', 'RC13'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Harper speaks to a women’s convention', date: '1866' },
            { label: 'Black men begin voting under the Reconstruction Acts', date: '1867' },
            { label: 'The suffrage movement splits into two groups', date: '1869' },
            { label: 'Hiram Revels takes his Senate seat', date: 'February 1870' },
            { label: 'The first Reconstruction era ends', date: '1877' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Black men take part in politics?',
          starters: ['They registered', 'Some became', 'This was new because'],
          checklist: ['Mentions voting', 'Mentions holding office'],
          model: 'They registered, voted and helped write state constitutions. Some became lawmakers and members of Congress. This was new because most had been enslaved a few years before.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the 15th Amendment divide reformers?',
          starters: ['It protected', 'It left out', 'So some'],
          checklist: ['Mentions race', 'Mentions women'],
          model: 'It protected the vote against denial because of race. It left out women. So some reformers backed it and others opposed it.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RC13',
          intro: 'Read this part of Harper’s speech, then answer the questions.',
          questions: [
            { id: 'rc4-s1', question: 'What is Harper’s main point?', options: ['Women should not seek the vote', 'Black women face harms that white women may overlook', 'Rights matter less than wages', 'Only states should decide'], correctIndex: 1, rationale: 'She contrasts talk of rights with lived wrongs.' },
            { id: 'rc4-s2', question: 'Who was her immediate audience?', options: ['A women’s rights convention', 'The United States Senate', 'A Union army camp', 'A planters’ association'], correctIndex: 0, rationale: 'She addressed the women gathered in 1866.' },
            { id: 'rc4-s3', question: 'Which later split does her speech help explain?', options: ['The split of the Democrats in 1860', 'The Mugwump revolt', 'The split over the 15th Amendment', 'The Bull Moose campaign'], correctIndex: 2, rationale: 'Race and sex became rival claims in 1869.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RC11',
          intro: 'Answer (a), (b), and (c) using the 15th Amendment.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the excerpt protects.', model: 'It protects voting from being denied because of race, color or past slavery.' },
            { label: 'b', prompt: 'Briefly explain ONE group it did not protect.', model: 'Women of every race were left out.' },
            { label: 'c', prompt: 'Briefly explain ONE way states later got around it.', model: 'They used poll taxes and literacy tests that did not name race.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Reconstruction expanded American democracy.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it expanded.' },
            { label: 'Context', hint: 'Who could vote before the war.' },
            { label: 'Change', hint: 'Black voters and officeholders.' },
            { label: 'Continuity', hint: 'Women still could not vote.' },
            { label: 'Complexity', hint: 'Many gains were later taken away.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Black men voted and held office across the South.[^rc4-1]',
      'The 15th Amendment protected their vote on paper and split the suffrage movement.[^RC11][^rc4-3]',
    ],
    keyEvents: [
      { date: '1867', title: 'Black men vote', detail: 'New voters help rebuild Southern governments.' },
      { date: '1869', title: 'Suffrage split', detail: 'Two women’s suffrage groups form.' },
      { date: 'Feb 1870', title: 'Hiram Revels', detail: 'The first Black senator takes office.' },
      { date: '1870', title: '15th Amendment', detail: 'Race cannot be used to deny the vote.' },
    ],
  },
  washington: {
    keyActors: ['Hiram Revels', 'Black voters', 'Republicans in Congress'],
    strategicObjective: 'Secure the vote for Black men.',
    underlyingAssumptions: ['The vote would let people protect their other rights.[^rc4-1]'],
    internalDebates: ['Whether to include women.[^rc4-3]'],
    homeFrontConstraints: ['The amendment named race, not fees or tests.[^RC11]'],
  },
  hanoi: {
    keyActors: ['Frances Ellen Watkins Harper', 'Elizabeth Cady Stanton', 'Susan B. Anthony'],
    strategicObjective: 'Win equal rights that included women.',
    underlyingAssumptions: ['Rights for one group were tied to rights for others.[^RC12]'],
    internalDebates: ['Whether to support an amendment that left women out.[^rc4-3]'],
    homeFrontConstraints: ['Women had no vote to press their case.[^rc4-3]'],
  },
  causalChain: {
    decision: { actor: 'Congress and the states', action: 'They added the 15th Amendment.', date: '1870' },
    assumption: { premise: 'A ban on racial rules would protect Black votes.', blindSpot: 'States could use other rules and force.' },
    result: { immediate: 'Black men voted in large numbers.', counterAction: 'Opponents attacked voters and officials.' },
    unintendedConsequence: 'The women’s suffrage movement split.',
    nextDecision: 'Would freedom reach the farm?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could people be free without land?',
    framing: 'Most freed people still worked cotton land that others owned. Chapter 5 turns to land, labor and sharecropping.',
  },
  citations: ['RC11', 'RC12', 'RC13', 'rc4-1', 'rc4-2', 'rc4-3', 'rc4-4', 'rc4-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
