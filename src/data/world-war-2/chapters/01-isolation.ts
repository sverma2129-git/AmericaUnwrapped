import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'ww2-isolation',
  number: 1,
  timeframe: '1921–1939',
  leadImageId: 'nye-protest',
  title: 'Staying out',
  subtitle: 'Arms limits, dictators abroad and the neutrality laws',
  summary: 'After one world war many Americans wanted no other. Dictators rose in Europe and Asia. Congress passed laws to keep the country out.',
  layout: 'layered',
  sideLabels: ['Stay out', 'Get involved'],
  story: {
    objectives: {
      ah1: ['Explain interwar diplomacy', 'Explain the rise of dictators', 'Explain the neutrality laws'],
      apush: ['Explain foreign policy between the wars (Topic 7.11)', 'Explain the causes of the war (Topic 7.11)', 'Explain isolationism (Topic 7.11)'],
    },
    beats: [
      {
        id: 'arms',
        kicker: '1921–1922',
        headline: 'Smaller navies',
        body: [
          'After the First World War the United States stayed out of the League of Nations. It did not withdraw from the world, though. Its banks lent abroad and its companies traded widely.',
          'It also tried to prevent a new arms race. In 1921 and 1922 the leading powers met in Washington and agreed to limit warships.[^ww1-1] The agreement slowed building for a time. It relied on each nation keeping its word, since it had no strong way to enforce the limits. Later, when some governments turned to conquest, such promises proved weak.',
        ],
        checkId: 'ww1-q1',
      },
      {
        id: 'dictators',
        imageId: 'hitler-mussolini',
        kicker: 'Hard times abroad',
        headline: 'Dictators',
        body: [
          'The crash of 1929 spread economic crisis around the world. Jobs vanished, savings were lost and faith in elected governments weakened. In several countries leaders who promised order and national glory gained ground.[^ww1-1]',
          'Benito Mussolini already led a Fascist government in Italy. In Germany, Adolf Hitler and the Nazi Party came to power in 1933.[^ww1-1] Hitler blamed Germany’s troubles on the peace treaty and on Jews. He crushed opposition and built up the army. Germany began to take back and seize land.',
        ],
        checkId: 'ww1-q2',
      },
      {
        id: 'japan',
        kicker: 'Asia',
        headline: 'Japan expands',
        body: [
          'In Asia, military leaders in Japan sought land and raw materials, since the home islands had little oil, iron or rubber.',
          'In 1931 Japan seized Manchuria in northern China and set up a state it controlled, called Manchukuo. In 1937 it launched a full invasion of China.[^ww1-1] The fighting was brutal, and civilians suffered terribly. The United States objected but did not act with force. These moves showed that the League and the treaties could not stop a determined power.',
        ],
        checkId: 'ww1-q3',
      },
      {
        id: 'mood',
        kicker: 'At home',
        headline: 'Wary of war',
        body: [
          'Most Americans in the 1930s wanted to stay out of another war. Authors write that many were “leery of getting too involved in European affairs.”[^WW02]',
          'Memories of the trenches were still fresh, and the Depression made problems at home seem more urgent. Some had concluded that the last war was a mistake that had not made the world safe for democracy. This outlook is often called isolationism. Many who held it still favored trade and arms limits. What they opposed was being pulled into another fight.',
        ],
        visual: { kind: 'quote', citationId: 'WW02' },
        checkId: 'ww1-q4',
      },
      {
        id: 'laws',
        imageId: 'nye-protest',
        kicker: '1935–1937',
        headline: 'Neutrality laws',
        body: [
          'In the Senate, Gerald Nye led an inquiry into the last war. He argued that arms makers and bankers had drawn the country in for profit.[^ww1-1] His claim was too simple, but many people believed it.',
          'Congress passed Neutrality Acts between 1935 and 1937. They banned arms sales and loans to nations at war.[^ww1-1] The aim was to cut the ties that had seemed to pull the country in before. The laws treated attacker and victim alike. Roosevelt grew worried about this as aggression spread, but he moved with care.',
        ],
        checkId: 'ww1-q5',
      },
      {
        id: 'refugees',
        kicker: 'A hard record',
        headline: 'Refugees turned away',
        body: [
          'Nazi Germany stripped Jews of rights, property and safety, and attacks on them grew violent. Many tried to leave. The 1924 quota law set tight limits on who could enter the United States.',
          'Roosevelt knew of the attacks but did not ask Congress to raise the limits.[^ww1-1] Unemployment, fear of foreigners and open prejudice against Jews all made change unpopular. Officials often made the process harder. In 1939 a ship of Jewish refugees, the St. Louis, was turned away. Many of its passengers later died in the Holocaust.',
        ],
        checkId: 'ww1-q6',
      },
    ],
    debate: {
      question: 'Was neutrality a wise policy?',
      agreed: 'It reflected real regret, yet it limited responses to aggression.[^ww1-1]',
      positions: [
        {
          label: 'Wise',
          claim: 'The country had been drawn into war before.',
          evidence: ['Nye raised doubts about motives.[^ww1-1]', 'Many wished to stay out.[^ww1-1]'],
        },
        {
          label: 'Costly',
          claim: 'Aggressors grew stronger.',
          evidence: ['Japan and Germany expanded.[^ww1-1]', 'Refugees found the door shut.[^ww1-1]'],
        },
      ],
    },
    evidence: ['WW01', 'WW02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Japan sets up a puppet state', date: '1931' },
            { label: 'Hitler takes power', date: '1933' },
            { label: 'The first Neutrality Act passes', date: '1935' },
            { label: 'Japan invades China', date: '1937' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did many Americans oppose war?',
          starters: ['They', 'Some', 'So'],
          checklist: ['Mentions the last war', 'Mentions Nye or neutrality'],
          model: 'They remembered the last war. Some blamed bankers and arms makers. So they wanted to stay out.',
        },
        {
          kind: 'explain',
          prompt: 'How did the laws try to keep the peace?',
          starters: ['They', 'They also', 'This'],
          checklist: ['Mentions arms or loans', 'Mentions ships or nations at war'],
          model: 'They banned arms sales. They also barred loans to nations at war. This aimed to cut ties.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'WW01',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'ww1-s1',
              question: 'The speaker is defending',
              options: ['sending troops to Europe at once', 'ending all defense of the country', 'staying out of the war', 'joining a league to police the world'],
              correctIndex: 2,
              rationale: 'America First.',
            },
            {
              id: 'ww1-s2',
              question: 'A group that shared his view was',
              options: [
                'the Committee on Public Information',
                'the Liberty League of rich opponents',
                'the Fair Employment Committee',
                'the America First Committee',
              ],
              correctIndex: 3,
              rationale: 'America First.',
            },
            {
              id: 'ww1-s3',
              question: 'An event that ended this debate was',
              options: ['the crash of the stock market', 'the passing of the Social Security law', 'the attack on Pearl Harbor', 'the end of the war in Europe'],
              correctIndex: 2,
              rationale: 'War came.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'WW02',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the mood.', model: 'Caution about being drawn into European affairs.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of that mood.', model: 'Regret over World War I or the depression.' },
            { label: 'c', prompt: 'Briefly explain ONE law that reflected it.', model: 'A Neutrality Act banning arms sales or loans.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which isolationism shaped American policy from 1921 to 1939.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how strong it was.' },
            { label: 'Context', hint: 'World War I.' },
            { label: 'Evidence', hint: 'Arms limits and neutrality.' },
            { label: 'Limits', hint: 'Ties in Latin America and Asia.' },
            { label: 'Complexity', hint: 'Weigh public and leaders.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['The country tried to limit arms and stay clear of quarrels.[^ww1-1]', 'Aggressive states grew bolder.[^ww1-1]'],
    keyEvents: [
      { date: '1922', title: 'Navies', detail: 'Limits are agreed.' },
      { date: '1933', title: 'Hitler', detail: 'He takes power.' },
      { date: '1935', title: 'Neutrality', detail: 'Arms sales banned.' },
      { date: '1937', title: 'China', detail: 'Japan invades.' },
    ],
  },
  washington: {
    keyActors: ['Gerald Nye'],
    strategicObjective: 'Keep the country out of foreign war.',
    underlyingAssumptions: ['Profit seekers drew us in before.[^ww1-1]'],
    internalDebates: ['How strict to make laws.[^ww1-1]'],
    homeFrontConstraints: ['Growing danger abroad.[^ww1-1]'],
  },
  hanoi: {
    keyActors: ['Franklin Roosevelt'],
    strategicObjective: 'Help nations facing attack.',
    underlyingAssumptions: ['Aggression threatens peace.[^ww1-1]'],
    internalDebates: ['How far Congress would go.[^ww1-1]'],
    homeFrontConstraints: ['Public opposition.[^ww1-1]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed neutrality laws.', date: '1935–1937' },
    assumption: { premise: 'War could be avoided by law.', blindSpot: 'War would still spread.' },
    result: { immediate: 'Aggressors expanded.', counterAction: 'Europe went to war.' },
    unintendedConsequence: 'The laws were loosened.',
    nextDecision: 'What drew the country in?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What changed the debate?', framing: 'War in Europe and an attack in the Pacific.' },
  citations: ['WW01', 'WW02', 'ww1-1'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
