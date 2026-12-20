import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-europe',
  number: 6,
  timeframe: '1942–1945',
  leadImageId: 'dday',
  title: 'Victory in Europe',
  subtitle: 'North Africa, Italy, D-Day, the camps and the fall of Germany',
  summary: 'The Allies fought through North Africa and Italy. In 1944 they landed in France. Soldiers found the death camps. Germany surrendered in May 1945.',
  layout: 'layered',
  sideLabels: ['West', 'East'],
  story: {
    objectives: {
      ah1: ['Explain Allied strategy', 'Explain the Holocaust', 'Explain the wartime conferences'],
      apush: ['Explain military strategy (Topic 7.12)', 'Explain the Holocaust (Topic 7.12)', 'Explain Allied diplomacy (Topic 7.14)'],
    },
    beats: [
      {
        id: 'africa',
        kicker: '1942–1943',
        headline: 'First strikes',
        body: [
          'The Allies agreed to defeat Germany first, but they argued about how. The Soviet Union was bearing the heaviest fighting. Its leader, Joseph Stalin, wanted a second front in western Europe soon.[^ww6-1]',
          'American troops first landed in North Africa in 1942. At Casablanca in 1943 the leaders agreed to demand unconditional surrender and to strike Italy next.[^ww6-1] The Italian campaign was slow and costly. It gave the new army experience, but Stalin suspected that his allies were content to let his country bleed.',
        ],
        checkId: 'ww6-q1',
      },
      {
        id: 'dday',
        imageId: 'dday',
        kicker: 'June 6, 1944',
        headline: 'D-Day',
        body: [
          'On June 6, 1944, the Allies launched the long awaited invasion of France. It is known as D-Day. General Dwight Eisenhower told the troops, “You are about to embark upon the Great Crusade.” They landed on the beaches of Normandy.[^WW11] [^ww6-1]',
          'Thousands of ships and planes took part, and losses on some beaches were severe. The Allies held their ground and poured in men and supplies. Germany now had to fight large armies in both east and west.',
        ],
        visual: { kind: 'quote', citationId: 'WW11' },
        checkId: 'ww6-q2',
      },
      {
        id: 'bulge',
        imageId: 'bulge',
        kicker: 'Winter 1944',
        headline: 'Battle of the Bulge',
        body: [
          'Victory did not come quickly. In December 1944 Germany made a surprise attack that pushed a bulge into the Allied line.[^ww6-1]',
          'Cold and snow grounded planes at first, and some American units were cut off. They held on until help came and the skies cleared. Germany was turned back at great cost.[^ww6-1] The attack used up troops and tanks that it could not replace. After the Battle of the Bulge the road into Germany lay open.',
        ],
        checkId: 'ww6-q3',
      },
      {
        id: 'camps',
        imageId: 'dachau',
        kicker: '1945',
        headline: 'The camps',
        body: [
          'As the armies advanced, they found the camps. The Holocaust was the Nazi plan to kill Europe’s Jews. About six million Jews were murdered, along with many others, including Roma and disabled people.[^ww6-1]',
          'Soldiers were shaken by what they saw. One wrote that “Dante’s Inferno seemed pale compared to the real hell of Dachau.”[^WW12] [^ww6-1] Allied leaders had received reports of the killing during the war. Historians still debate what more could have been done to rescue people or slow the murders.',
        ],
        visual: { kind: 'quote', citationId: 'WW12' },
        checkId: 'ww6-q4',
      },
      {
        id: 'yalta',
        imageId: 'yalta',
        kicker: 'February 1945',
        headline: 'Yalta',
        body: [
          'In February 1945 Roosevelt, Churchill and Stalin met at Yalta to plan the end of the war and what would follow.[^ww6-1]',
          'Soviet troops already held much of eastern Europe. The leaders accepted a strong Soviet hand in Poland, with a promise of free elections.[^ww6-1] Roosevelt also wanted Soviet help against Japan and support for a new United Nations. The promised votes did not come in any free form. Disputes over Yalta fed the Cold War that followed.',
        ],
        checkId: 'ww6-q5',
      },
      {
        id: 'end',
        kicker: 'May 8, 1945',
        headline: 'Germany surrenders',
        body: [
          'In the spring of 1945 Allied armies crossed into Germany from the west while Soviet forces drove in from the east. Roosevelt did not live to see the end. He died in April, and Harry Truman became president.',
          'Soviet troops reached Berlin, and Hitler killed himself. Germany surrendered, and May 8, 1945, was celebrated as Victory in Europe Day.[^ww6-1] The joy was real but not complete. War still raged in the Pacific, and much of Europe lay in ruins.',
        ],
        checkId: 'ww6-q6',
      },
    ],
    debate: {
      question: 'Did the Yalta agreement give away too much?',
      agreed: 'It reflected Soviet military position and left a hard question.[^ww6-1]',
      positions: [
        {
          label: 'Too much',
          claim: 'Poland fell under Soviet sway.',
          evidence: ['A communist government stayed.[^ww6-1]', 'Promised votes were uncertain.[^ww6-1]'],
        },
        {
          label: 'Realistic',
          claim: 'Soviet armies already held the ground.',
          evidence: ['The Red Army was advancing.[^ww6-1]', 'Allies needed Soviet help.[^ww6-1]'],
        },
      ],
    },
    evidence: ['WW11', 'WW12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Allies land in North Africa', date: '1942' },
            { label: 'Troops land in Normandy', date: 'June 1944' },
            { label: 'Leaders meet at Yalta', date: 'February 1945' },
            { label: 'Germany surrenders', date: 'May 1945' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was D-Day important?',
          starters: ['It', 'Troops', 'This'],
          checklist: ['Mentions a western front', 'Mentions France'],
          model: 'It opened a front in the west. Troops pushed into France. This squeezed Germany from two sides.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the camps matter to the war’s meaning?',
          starters: ['Soldiers', 'They', 'So'],
          checklist: ['Mentions the Holocaust', 'Mentions witness'],
          model: 'Soldiers found mass death. They saw what Nazi rule had done. So the war’s stakes became plain.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW12',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'ww6-s1',
              question: 'The writer is describing',
              options: ['a flooded trench in the last war', 'a factory that built war planes', 'a Nazi concentration camp', 'a meeting of the Allied leaders'],
              correctIndex: 2,
              rationale: 'Dachau.',
            },
            {
              id: 'ww6-s2',
              question: 'The policy that created such places was',
              options: ['the rationing of food at home', 'the genocide of Europe’s Jews', 'the lending of goods to allies', 'the island campaign in the Pacific'],
              correctIndex: 1,
              rationale: 'Holocaust.',
            },
            {
              id: 'ww6-s3',
              question: 'One result after the war was',
              options: ['trials of Nazi leaders', 'a new ban on all immigration', 'the return of Hitler to power', 'a second war over the same camps'],
              correctIndex: 0,
              rationale: 'Nuremberg.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW11',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the operation.', model: 'The June 1944 landing in France.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the Allies opened this front.', model: 'To defeat Germany and ease Soviet pressure.' },
            { label: 'c', prompt: 'Briefly explain ONE issue among the Allies.', model: 'The timing of the front or the fate of Poland.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Allied cooperation explains victory in Europe.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much cooperation mattered.' },
            { label: 'Context', hint: 'German conquests.' },
            { label: 'Allies', hint: 'Two fronts.' },
            { label: 'Limits', hint: 'Disputes over strategy.' },
            { label: 'Complexity', hint: 'Include production.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['The Allies closed on Germany from west and east.[^ww6-1]', 'Victory came with proof of horrors and a new quarrel over Europe.[^ww6-1]'],
    keyEvents: [
      { date: '1943', title: 'Casablanca', detail: 'Surrender terms.' },
      { date: '1944', title: 'D-Day', detail: 'Landing.' },
      { date: '1945', title: 'Yalta', detail: 'Big Three.' },
      { date: '1945', title: 'VE Day', detail: 'Germany yields.' },
    ],
  },
  washington: {
    keyActors: ['Dwight Eisenhower'],
    strategicObjective: 'Lead the invasion to victory.',
    underlyingAssumptions: ['A western front will finish Germany.[^ww6-1]'],
    internalDebates: ['When to strike.[^ww6-1]'],
    homeFrontConstraints: ['Strong defenses.[^ww6-1]'],
  },
  hanoi: {
    keyActors: ['Joseph Stalin'],
    strategicObjective: 'Win quickly and secure the east.',
    underlyingAssumptions: ['We carry the heaviest load.[^ww6-1]'],
    internalDebates: ['What to demand.[^ww6-1]'],
    homeFrontConstraints: ['Allied distrust.[^ww6-1]'],
  },
  causalChain: {
    decision: { actor: 'The Allies', action: 'They landed in France.', date: '1944' },
    assumption: { premise: 'Germany might hold.', blindSpot: 'It would collapse.' },
    result: { immediate: 'Armies advanced from two sides.', counterAction: 'Germany surrendered.' },
    unintendedConsequence: 'Europe was divided.',
    nextDecision: 'How did the Pacific war end?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How was Japan defeated?', framing: 'Island by island and then with new weapons.' },
  citations: ['WW11', 'WW12', 'ww6-1'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
