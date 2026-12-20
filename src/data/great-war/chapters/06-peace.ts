import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-peace',
  number: 6,
  timeframe: '1918–1920',
  leadImageId: 'big-four',
  title: 'The fight over peace',
  subtitle: 'Fourteen Points, a harsh treaty and a League the Senate would not join',
  summary: 'Wilson offered Fourteen Points for a fair peace. The Allies wanted more from Germany. The treaty created a League of Nations. The Senate rejected the treaty, and the country stayed out.',
  layout: 'layered',
  sideLabels: ['Join', 'Reject'],
  story: {
    objectives: {
      ah1: ['Explain the Fourteen Points', 'Explain how the treaty differed', 'Explain why the Senate refused'],
      apush: ['Explain Wilson’s peace aims (Topic 7.5)', 'Explain the treaty debate (Topic 7.5)', 'Explain continuity in foreign policy (Topic 7.5)'],
    },
    beats: [
      {
        id: 'points',
        imageId: 'wilson-points',
        kicker: 'January 1918',
        headline: 'Fourteen Points',
        body: [
          'Months before the fighting ended, Wilson laid out his goals for peace in a speech known as the Fourteen Points. He wanted to remove what he saw as the causes of war.[^gw6-1]',
          'First came “Open covenants of peace, openly arrived at.”[^GW13] [^gw6-1] Secret pacts had helped drag nations into the conflict. Other points called for free travel on the seas, lower trade barriers and fewer arms. Several dealt with borders and with the right of peoples to have a say in who ruled them.',
        ],
        visual: { kind: 'quote', citationId: 'GW13' },
        checkId: 'gw6-q1',
      },
      {
        id: 'league-idea',
        kicker: 'Point XIV',
        headline: 'A league',
        body: [
          'The last point was the one Wilson cared about most. It said that “A general association of nations must be formed.”[^GW14] This became the League of Nations.',
          'The idea was that members would settle quarrels by talk and would act together against an attacker. No nation would have to stand alone, and small states would be safer.[^gw6-1] Many people around the world greeted Wilson as a hero for it. Whether the United States would accept the duties that came with it was another matter.',
        ],
        visual: { kind: 'quote', citationId: 'GW14' },
        checkId: 'gw6-q2',
      },
      {
        id: 'paris',
        imageId: 'big-four',
        kicker: '1919',
        headline: 'Paris',
        body: [
          'Wilson went to Paris himself, the first sitting president to take such a part in Europe.',
          'At the table he faced leaders with other aims. France, Britain and Italy had suffered greatly. They wanted land, safety and payment from Germany.[^gw6-2] Germany was not allowed to bargain. Wilson gave way on many points to save the League. Some peoples gained new nations, while others, especially colonies, got little of the self rule they had hoped for.',
        ],
        checkId: 'gw6-q3',
      },
      {
        id: 'treaty',
        kicker: 'Versailles',
        headline: 'A hard peace',
        body: [
          'The Treaty of Versailles was signed in 1919. It was hard on Germany. It put the blame for the war on that country and made it pay more than 33 billion dollars.[^gw6-1]',
          'Germany also lost land and its colonies and had to shrink its army. The treaty created the League of Nations.[^gw6-2] Many Germans saw the terms as unfair and humiliating. Their anger, and the burden of payment, later helped extremists. The treaty ended one war but left seeds of bitterness for the future.',
        ],
        checkId: 'gw6-q4',
      },
      {
        id: 'senate',
        imageId: 'lodge',
        kicker: 'The Senate',
        headline: 'Lodge objects',
        body: [
          'A treaty needs a two thirds vote in the Senate. Henry Cabot Lodge, a Republican leader, raised doubts and asked for changes, called reservations.[^gw6-2]',
          'His main target was Article X, which pledged members to defend one another.[^gw6-1] Lodge and others feared that it could pull the country into war without a vote by Congress. A smaller group rejected the League in any form. Personal and party rivalry with Wilson played a part too. So did a real debate about how far the nation should bind itself.',
        ],
        checkId: 'gw6-q5',
      },
      {
        id: 'defeat',
        kicker: '1919 and 1920',
        headline: 'Defeat',
        body: [
          'Wilson refused to accept the changes. He took his case to the people on a long speaking tour by train. In September 1919 he collapsed, and soon after he had a severe stroke.[^gw6-1]',
          'Ill and cut off, he would not bend and told his supporters to reject the treaty with Lodge’s terms. The Senate voted it down in November 1919 and again in March 1920.[^gw6-1] The country never joined the League.[^gw6-2] The League went on without the power that had first proposed it.',
        ],
        checkId: 'gw6-q6',
      },
    ],
    debate: {
      question: 'Was the Senate right to reject the treaty?',
      agreed: 'It failed two votes.[^gw6-2]',
      positions: [
        {
          label: 'Right',
          claim: 'The country should keep its own choice on war.',
          evidence: ['Article X raised that risk.[^gw6-2]', 'Congress has power over war.[^gw6-2]'],
        },
        {
          label: 'Wrong',
          claim: 'A league needed its strongest backer.',
          evidence: ['Wilson saw it as the hope for peace.[^gw6-1]', 'The League lost weight without the nation.[^gw6-2]'],
        },
      ],
    },
    evidence: ['GW13', 'GW14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Wilson states the Fourteen Points', date: 'January 1918' },
            { label: 'Wilson arrives in Paris', date: 'December 1918' },
            { label: 'The Senate first defeats the treaty', date: 'November 1919' },
            { label: 'The treaty fails again', date: 'March 1920' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the treaty differ from the Fourteen Points?',
          starters: ['Wilson', 'But', 'So'],
          checklist: ['Mentions Wilson’s aims', 'Mentions punishment of Germany'],
          model: 'Wilson wanted a fair and open peace. But the Allies wanted payment and land. So the treaty was much harsher.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the Senate say no?',
          starters: ['Many', 'Wilson', 'So'],
          checklist: ['Mentions the League or Article X', 'Mentions compromise'],
          model: 'Many senators feared the League. Wilson would not accept their changes. So the treaty failed.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW14',
          intro: 'Read this point, then answer the questions.',
          questions: [
            {
              id: 'gw6-s1',
              question: 'The body it proposes became the',
              options: ['Congress of Vienna', 'United States Senate', 'League of Nations', 'Allied army'],
              correctIndex: 2,
              rationale: 'The treaty created it.',
            },
            {
              id: 'gw6-s2',
              question: 'Its main purpose was to',
              options: ['collect all the debts left by the war', 'guard peace among nations', 'run the colonies', 'end all trade'],
              correctIndex: 1,
              rationale: 'It was for mutual guarantees.',
            },
            {
              id: 'gw6-s3',
              question: 'American critics mostly worried about',
              options: ['losing control over going to war', 'having to pay for a great many new railroads', 'the draft of German men', 'a rise in farm prices'],
              correctIndex: 0,
              rationale: 'Article X raised this.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW13',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Wilson calls for.', model: 'Open agreements instead of secret ones.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way the final treaty fell short of his aims.',
              model: 'Harsh terms and payments placed on Germany.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE reason the Senate rejected the treaty.',
              model: 'Fear that the League would commit the country to war.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Wilson achieved his goals for the peace.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far he succeeded.' },
            { label: 'Context', hint: 'Ideals set out in war.' },
            { label: 'Success', hint: 'The League was created.' },
            { label: 'Failure', hint: 'Harsh terms and Senate defeat.' },
            { label: 'Complexity', hint: 'Weigh abroad and at home.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Wilson’s ideals met the aims of the Allies and the doubts of the Senate.[^gw6-2]',
      'The country helped design a League and then stayed outside it.[^gw6-2]',
    ],
    keyEvents: [
      { date: '1918', title: 'Fourteen Points', detail: 'Aims stated.' },
      { date: '1919', title: 'Versailles', detail: 'Treaty signed.' },
      { date: '1919', title: 'Stroke', detail: 'Wilson falls ill.' },
      { date: '1920', title: 'Defeat', detail: 'The treaty fails.' },
    ],
  },
  washington: {
    keyActors: ['Woodrow Wilson'],
    strategicObjective: 'Build a lasting peace with a League.',
    underlyingAssumptions: ['Nations can settle disputes by talking.[^gw6-1]'],
    internalDebates: ['Whether to accept changes.[^gw6-2]'],
    homeFrontConstraints: ['Allied demands and Senate doubts.[^gw6-2]'],
  },
  hanoi: {
    keyActors: ['Henry Cabot Lodge'],
    strategicObjective: 'Guard the country’s freedom of action.',
    underlyingAssumptions: ['Article X commits too much.[^gw6-2]'],
    internalDebates: ['What reservations to demand.[^gw6-2]'],
    homeFrontConstraints: ['Support for the League.[^gw6-2]'],
  },
  causalChain: {
    decision: { actor: 'Wilson', action: 'He refused to accept changes.', date: '1919' },
    assumption: { premise: 'Democrats could still pass the treaty.', blindSpot: 'It would fail for lack of votes.' },
    result: { immediate: 'The Senate rejected it.', counterAction: 'The country stayed out.' },
    unintendedConsequence: 'The League was weakened.',
    nextDecision: 'What came home with the peace?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What was life like after the war?', framing: 'Peace did not bring calm.' },
  citations: ['GW13', 'GW14', 'gw6-1', 'gw6-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
