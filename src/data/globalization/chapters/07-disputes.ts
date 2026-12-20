import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-disputes',
  number: 7,
  timeframe: '2000–2015',
  leadImageId: 'marriage',
  title: 'A diverse nation argues',
  subtitle: 'Immigration, families facing deportation, marriage, climate and identity',
  summary: 'The country grew more diverse. Leaders fought over immigration and climate. In 2015 the Supreme Court ruled for same-sex marriage.',
  layout: 'layered',
  sideLabels: ['Change', 'Tradition'],
  story: {
    objectives: {
      ah1: ['Explain immigration debates', 'Explain the marriage ruling', 'Explain other disputes'],
      apush: ['Explain immigration after 1980 (Topic 9.5)', 'Explain changing identity (Topic 9.5)', 'Compare views (Topic 9.5)'],
    },
    beats: [
      {
        id: 'diverse',
        imageId: 'citizens',
        kicker: '2000s',
        headline: 'More diverse',
        body: [
          'By the early twenty first century the population looked very different from that of 1965. More people had roots outside Europe, many of them from Latin America and Asia, and the nation grew more diverse.[^gz7-1]',
          'The immigration law of 1965 had opened the way for much of this change. Newcomers worked in every part of the economy and changed the life of cities, suburbs and small towns. Some Americans welcomed the change, while others worried about jobs, law and national identity.',
        ],
        checkId: 'gz7-q1',
      },
      {
        id: 'laws',
        kicker: 'Immigration',
        headline: 'Strict state laws',
        body: [
          'Millions of people lived in the country without legal papers, many of them for years and with children born here. Congress tried more than once to pass a broad reform and failed.',
          'Some states then passed strict laws aimed at these residents.[^gz7-1] Arizona’s law of 2010 told police to check immigration status in certain stops. Supporters said states had to act when the federal government would not. Opponents warned of racial profiling.',
        ],
        checkId: 'gz7-q2',
      },
      {
        id: 'family',
        kicker: 'A family',
        headline: 'Deported',
        body: [
          'Policy can be judged partly by what it does to particular lives. A boy named Pedro saw his mother deported. Looking back, he said, “You kind of had to leave some of your childhood behind.”[^GZ09] [^gz7-2]',
          'Children who were citizens could stay while a parent was forced to leave. One account cannot show how common such cases were or settle what the law should be. It does show the human cost that numbers leave out. Weigh it alongside evidence about the scale and goals of the policy.',
        ],
        visual: { kind: 'quote', citationId: 'GZ09' },
        checkId: 'gz7-q3',
      },
      {
        id: 'climate',
        kicker: 'Science and policy',
        headline: 'Climate',
        body: [
          'Scientists reported with growing confidence that burning coal, oil and gas was warming the planet. The effects included rising seas and more extreme weather.',
          'Leaders fought over climate change and what to do about it.[^gz7-1] Some called for limits on emissions and support for clean energy. Others doubted the science or feared lost jobs and higher costs. American policy shifted as control of the government changed, including on whether to join international agreements.',
        ],
        checkId: 'gz7-q4',
      },
      {
        id: 'ban',
        kicker: '1996',
        headline: 'Marriage law',
        body: [
          'Gay rights advanced unevenly. In 1996 Congress passed the Defense of Marriage Act, and Clinton signed it. This federal law refused to count same-sex marriages.[^gz7-1]',
          'Couples married under a state’s law would not receive federal benefits. Many states also passed their own bans. Over the next two decades public opinion shifted quickly, as more people came to know gay friends and relatives. Courts in some states began to rule in favor of equal marriage.',
        ],
        checkId: 'gz7-q5',
      },
      {
        id: 'ruling',
        imageId: 'marriage',
        kicker: '2015',
        headline: 'The ruling',
        body: [
          'In 2013 the Supreme Court struck down the key federal part of the 1996 law. Then in 2015, in Obergefell v. Hodges, it ruled that same-sex couples could marry in every state.[^gz7-3]',
          'Justice Anthony Kennedy’s opinion for the Court said, “The nature of injustice is that we may not always see it in our own times.”[^GZ10] [^gz7-3] The Court was closely divided. Dissenting justices argued that voters, not judges, should decide. The case shows again how Americans have argued over the meaning of equal rights.',
        ],
        visual: { kind: 'quote', citationId: 'GZ10' },
        checkId: 'gz7-q6',
      },
    ],
    debate: {
      question: 'Should states set their own immigration rules?',
      agreed: 'Some states acted. Others held that it is a federal matter.[^gz7-1]',
      positions: [
        { label: 'Yes', claim: 'States face the effects.', evidence: ['States passed strict laws.[^gz7-1]', 'Some feared change.[^gz7-1]'] },
        {
          label: 'No',
          claim: 'Rules should be national and humane.',
          evidence: ['Families were split.[^gz7-2]', 'A mother was deported.[^gz7-2]'],
        },
      ],
    },
    evidence: ['GZ09', 'GZ10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'A federal marriage law passes', date: '1996' },
            { label: 'A workplace raid occurs', date: '2008' },
            { label: 'The health law is signed', date: '2010' },
            { label: 'The marriage ruling is issued', date: '2015' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was immigration so disputed?',
          starters: ['Some', 'Others', 'So'],
          checklist: ['Mentions law', 'Mentions families'],
          model: 'Some wanted strict laws. Others saw families harmed. So the debate was sharp.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Court’s ruling change rights?',
          starters: ['Before', 'After', 'So'],
          checklist: ['Mentions marriage', 'Mentions states'],
          model: 'Before, states could ban such marriages. After, couples could marry. So rights widened.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ10',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gz7-s1',
              question: 'The speaker is',
              options: ['a platform adopted by a party', 'a Supreme Court opinion', 'a campaign song', 'a farm report'],
              correctIndex: 1,
              rationale: 'Court.',
            },
            {
              id: 'gz7-s2',
              question: 'The case dealt with',
              options: ['the price of wheat', 'the right to marry', 'the silver question', 'the draft of 1917'],
              correctIndex: 1,
              rationale: 'Marriage.',
            },
            {
              id: 'gz7-s3',
              question: 'It shows the Court’s view that rights',
              options: ['never change at all', 'belong only to states', 'are fixed by tradition', 'can be understood anew'],
              correctIndex: 3,
              rationale: 'Growth.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ10',
          intro: 'Answer (a), (b), and (c) using the sentence and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the idea.', model: 'People may not see unfairness at first.' },
            { label: 'b', prompt: 'Briefly explain ONE ruling or law on marriage.', model: 'The 1996 law or the 2015 ruling.' },
            { label: 'c', prompt: 'Briefly explain ONE other dispute.', model: 'Immigration or climate.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which diversity shaped political conflict after 2000.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'Immigration Act of 1965.' },
            { label: 'Immigration', hint: 'State laws.' },
            { label: 'Rights', hint: 'Marriage.' },
            { label: 'Complexity', hint: 'Weigh economics.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A changing population raised old questions.[^gz7-1]', 'Courts, states and Congress each answered.[^gz7-3]'],
    keyEvents: [
      { date: '1996', title: 'Marriage law', detail: 'Federal limit.' },
      { date: '2008', title: 'Raid', detail: 'A family split.' },
      { date: '2010s', title: 'States', detail: 'Strict laws.' },
      { date: '2015', title: 'Ruling', detail: 'Marriage right.' },
    ],
  },
  washington: {
    keyActors: ['Supporters of strict laws'],
    strategicObjective: 'Enforce the rules.',
    underlyingAssumptions: ['Laws must be followed.[^gz7-1]'],
    internalDebates: ['How strict to be.[^gz7-1]'],
    homeFrontConstraints: ['Court challenges.[^gz7-1]'],
  },
  hanoi: {
    keyActors: ['Pedro Lopez'],
    strategicObjective: 'Keep a family together.',
    underlyingAssumptions: ['A mother was taken.[^gz7-2]'],
    internalDebates: ['How to cope.[^gz7-2]'],
    homeFrontConstraints: ['Federal enforcement.[^gz7-2]'],
  },
  causalChain: {
    decision: { actor: 'The nation', action: 'It grew more diverse.', date: '2000s' },
    assumption: { premise: 'Debate would fade.', blindSpot: 'It would grow.' },
    result: { immediate: 'States passed laws.', counterAction: 'Courts took cases.' },
    unintendedConsequence: 'Rights shifted.',
    nextDecision: 'What comes next?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Which disputes still continue?', framing: 'Immigration, climate and health care.' },
  citations: ['GZ09', 'GZ10', 'gz7-1', 'gz7-2', 'gz7-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
