import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'west-cattle',
  number: 4,
  timeframe: '1866–1887',
  leadImageId: 'cowboy-herd',
  title: 'The cattle kingdom',
  subtitle: 'Long drives, cowboys, barbed wire and a deadly winter',
  summary: 'After the Civil War, Texas had many cattle and eastern cities wanted beef. Cowboys drove herds north to railroads. Many of the cowboys were Black. Barbed wire closed the open range, and a hard winter ruined many owners. Large ranches took their place.',
  layout: 'layered',
  sideLabels: ['The open range', 'The fenced range'],
  story: {
    objectives: {
      ah1: ['Explain why cattle drives began', 'Describe who the cowboys were', 'Explain why the open range ended'],
      apush: [
        'Explain how technology and markets changed western work (Topic 6.2)',
        'Explain how new centers of business grew (Topic 6.2)',
        'Explain a historical development (Skill 1.B)',
      ],
    },
    beats: [
      {
        id: 'demand',
        kicker: '1865–1866',
        headline: 'Cheap here, costly there',
        body: [
          'After the Civil War, Texas had a huge surplus of cattle, about five million Longhorns. Meanwhile, people in the East wanted more beef.[^we4-1]',
          'The difference in price was huge. A steer worth less than 10 dollars in Texas could sell for 86 dollars in Massachusetts.[^we4-1] Anyone who could get Texas cattle to eastern buyers could get rich.',
          'Railroads and refrigerated rail cars made that possible.[^we4-1] At the same time, hunters were wiping out the bison for their hides. That left the grasslands open for cattle.[^we4-6]',
        ],
        checkId: 'we4-q1',
      },
      {
        id: 'drives',
        imageId: 'cowboy-herd',
        kicker: '1866–1885',
        headline: 'The long drive',
        body: [
          'The trick was getting the cattle to the railroads in Kansas. So cowboys walked them north. From the mid-1860s to the mid-1880s, they drove millions of cattle across the Plains.[^we4-2]',
          'The most famous route, the Chisholm Trail, ran to Abilene, Kansas. There the cattle were loaded on trains headed east.[^we4-2] Many went to Chicago’s meatpacking plants.[^we4-6]',
          'Cowboys worked long hours through heat, cold and blowing dust, for about 20 to 25 dollars a month at the start.[^we4-6]',
        ],
        checkId: 'we4-q2',
      },
      {
        id: 'cowboys',
        imageId: 'nat-love',
        kicker: '1870s',
        headline: 'Who rode the range',
        body: [
          'The real cowboys were a mixed group. Historians estimate that about one in four was Black, and many others were Mexican or Mexican American.[^we4-3][^we4-6]',
          'Much of cowboy life came from Mexican vaqueros, or cattle herders. Words such as rodeo, bronco and lasso came from Spanish.[^we4-6] A few women rode the trails too. Lizzie Johnson Williams drove her own herds up the Chisholm Trail.[^we4-6]',
          'Nat Love, a Black cowboy, later wrote about the cattle town of Dodge City. He recalled “a great many saloons, dance halls, and gambling houses, and very little of anything else”.[^WE07]',
        ],
        visual: { kind: 'quote', citationId: 'WE07' },
        checkId: 'we4-q3',
      },
      {
        id: 'wire',
        kicker: '1874–1880s',
        headline: 'Barbed wire',
        body: [
          'The open range could not last. As farmers moved onto the Plains, they and the ranchers fought over grass and water.[^we4-4]',
          'In 1874 Joseph Glidden received a patent for barbed wire, a cheap fence with sharp points. Owners used it to close off land and water.[^we4-4]',
          'Fences blocked the trails and ended the long drive.[^we4-4] A modern summary puts it this way: “Barbed wire signaled the end of the Old West and the beginning of modern ranching.”[^WE08]',
        ],
        visual: { kind: 'quote', citationId: 'WE08' },
        checkId: 'we4-q4',
      },
      {
        id: 'winter',
        kicker: '1886–1887',
        headline: 'The boom breaks',
        body: [
          'By the mid-1880s, too many cattle crowded the range. A drought dried out the grass, and by late 1886 cattle prices had fallen by half.[^we4-1] Then came the brutal winter of 1886 to 1887. It helped end the cattle boom.[^we4-1]',
          'Large, settled ranches took over. Some were owned partly by investors from the East or from Europe, and some covered millions of acres.[^we4-5]',
          'By 1900 the cowboy’s job on the open range was gone. But his image lived on in shows, books and later movies.[^we4-6]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'we4-q5',
      },
    ],
    debate: {
      question: 'What ended the open range?',
      agreed: 'The trail drives faded by the late 1880s.[^we4-2]',
      positions: [
        {
          label: 'Fences and farms',
          claim: 'Barbed wire cut the routes and the shared grass that drives needed.',
          evidence: ['Fences closed off land and water.[^we4-4]', 'Farming spread as fences did.[^we4-4]'],
        },
        {
          label: 'Weather and money',
          claim: 'A boom with too much risk collapsed when the weather turned.',
          evidence: ['A hard winter hurt the herds.[^we4-1]', 'Big owners with more money took over.[^we4-5]'],
        },
      ],
    },
    evidence: ['WE07', 'WE08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Long drives north begin after the war', date: '1866' },
            { label: 'Glidden patents barbed wire', date: '1874' },
            { label: 'A harsh winter hits the ranges', date: '1886–1887' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did ranchers drive cattle north?',
          starters: ['In Texas', 'In the East', 'Railroads'],
          checklist: ['Mentions the price difference', 'Mentions railroads'],
          model: 'In Texas cattle were cheap. In the East beef sold for much more. Railroads in Kansas linked the two, so cowboys drove herds there.',
        },
        {
          kind: 'explain',
          prompt: 'How did barbed wire change the West?',
          starters: ['Before the wire', 'After', 'This meant'],
          checklist: ['Mentions the open range', 'Mentions fences, farming or ranches'],
          model: 'Before the wire, herds moved over open grass. After, owners fenced land and water. This meant the long drive faded and settled ranches grew.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WE07',
          intro: 'Read Nat Love’s description, then answer the questions.',
          questions: [
            {
              id: 'we4-s1',
              question: 'What kind of place does Love describe?',
              options: [
                'A quiet farming village with one church',
                'A cattle town built around entertainment',
                'A Native village on the Plains',
                'A large eastern factory city',
              ],
              correctIndex: 1,
              rationale: 'He lists saloons, dance halls and gambling.',
            },
            {
              id: 'we4-s2',
              question: 'Why did towns like this grow?',
              options: [
                'Cowboys ended drives near railroads',
                'Congress moved the capital there',
                'Gold was found under every street',
                'They were the oldest towns in America',
              ],
              correctIndex: 0,
              rationale: 'Cattle towns served the drives.',
            },
            {
              id: 'we4-s3',
              question: 'What should a historian keep in mind about this source?',
              options: [
                'It was written by a railroad president',
                'It is a government census',
                'It was written years later from memory',
                'It was composed before the Civil War',
              ],
              correctIndex: 2,
              rationale: 'Love published it in 1907.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WE08',
          intro: 'Answer (a), (b), and (c) using the summary of barbed wire.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the claim in the excerpt.',
              model: 'Barbed wire ended the old open range and began a new kind of ranching.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE other cause of that change.',
              model: 'The harsh winter of 1886 to 1887 helped end the cattle boom.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE group affected by fencing.',
              model: 'Cowboys lost the long drives, and farmers could protect their fields.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which technology changed economic life in the West from 1866 to 1890.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'Texas herds after the war.' },
            { label: 'Evidence one', hint: 'Railroads and barbed wire.' },
            { label: 'Evidence two', hint: 'Risk from weather and markets.' },
            { label: 'Complexity', hint: 'Compare cattle with mining.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Price gaps and railroads started the long drives.[^we4-1][^we4-2]',
      'Fences and a hard winter ended the open range.[^we4-4][^we4-1]',
    ],
    keyEvents: [
      { date: '1866', title: 'Long drives', detail: 'Herds head north after the war.' },
      { date: '1874', title: 'Barbed wire patent', detail: 'Fencing becomes cheap and common.' },
      { date: '1886–1887', title: 'Hard winter', detail: 'The cattle boom breaks.' },
    ],
  },
  washington: {
    keyActors: ['Cowboys', 'Trail bosses', 'Small ranchers'],
    strategicObjective: 'Move cattle to market and earn a wage.',
    underlyingAssumptions: ['Grass and water would stay open.[^we4-2]'],
    internalDebates: ['Which trail to take.[^we4-2]'],
    homeFrontConstraints: ['Fences blocked the way.[^we4-4]'],
  },
  hanoi: {
    keyActors: ['Large ranch companies', 'Farmers', 'Outside investors'],
    strategicObjective: 'Control land, water and profits.',
    underlyingAssumptions: ['Fences would protect their claims.[^we4-4]'],
    internalDebates: ['Whether fencing helped or hurt.[^we4-4]'],
    homeFrontConstraints: ['A bad season could ruin them.[^we4-1]'],
  },
  causalChain: {
    decision: { actor: 'Texas ranchers', action: 'They drove herds north to the railroads.', date: '1866' },
    assumption: { premise: 'The open grass would always be there.', blindSpot: 'Fences and weather could end it quickly.' },
    result: { immediate: 'Cattle towns boomed.', counterAction: 'Owners fenced land and water.' },
    unintendedConsequence: 'Big ranches replaced much of the open range.',
    nextDecision: 'How did Americans remember this world?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Why does the cowboy seem larger than life?',
    framing: 'Writers, painters and showmen turned the West into a story. Chapter 5 looks at that story.',
  },
  citations: ['WE07', 'WE08', 'we4-1', 'we4-2', 'we4-3', 'we4-4', 'we4-5', 'we4-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
