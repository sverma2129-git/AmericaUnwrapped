import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-nativism',
  number: 5,
  timeframe: '1915–1927',
  leadImageId: 'klan-march',
  title: 'Closing the gates',
  subtitle: 'Quota laws, a famous trial and a revived Klan',
  summary: 'Many native born Protestants feared immigrants. Congress set strict quotas in 1921 and 1924. Two Italian anarchists were executed after a disputed trial. A new Klan drew millions.',
  layout: 'layered',
  sideLabels: ['Restrict', 'Welcome'],
  story: {
    objectives: {
      ah1: ['Explain the quota laws', 'Explain the Sacco and Vanzetti case', 'Explain the appeal of the Klan'],
      apush: ['Explain nativism in the 1920s (Topic 7.8)', 'Explain immigration restriction (Topic 7.8)', 'Explain responses to diversity (Topic 7.8)'],
    },
    beats: [
      {
        id: 'fear',
        kicker: 'A changing country',
        headline: 'Fear of the new',
        body: [
          'Millions of immigrants had arrived in the years before the war. Many came from southern and eastern Europe, including large numbers of Catholics and Jews. They spoke languages and kept customs that some older Americans found strange.[^tw5-1]',
          'Nativists, who favored the native born, saw them as a threat.[^tw5-1] Some feared lower wages. Others linked foreigners to radicals and crime, a fear sharpened by the Red Scare. Many also accepted false theories that ranked European peoples by race. These ideas moved from the edges of public life into Congress.',
        ],
        checkId: 'tw5-q1',
      },
      {
        id: 'trial',
        imageId: 'sacco-vanzetti',
        kicker: '1920–1927',
        headline: 'Sacco and Vanzetti',
        body: [
          'Nicola Sacco and Bartolomeo Vanzetti were Italian immigrants and anarchists. They were charged with robbery and murder in Massachusetts and convicted in 1921, with no direct evidence tying them to the crime.[^tw5-1]',
          'Many believed they were judged for their politics and origins. The law professor Felix Frankfurter wrote that “the District Attorney invoked against them a riot of political passion and patriotic sentiment.”[^TW11] Protests spread around the world, but both men were executed in 1927.[^tw5-1] Historians still debate their guilt. Few defend the fairness of the trial.',
        ],
        visual: { kind: 'quote', citationId: 'TW11' },
        checkId: 'tw5-q2',
      },
      {
        id: 'quota21',
        kicker: '1921',
        headline: 'The first quotas',
        body: [
          'Congress moved to shut the door. A law in 1921 set the first numerical quotas on immigration from Europe.[^tw5-1]',
          'Each nation could send no more than 3 percent of the number of its people counted in the 1910 census.[^tw5-1] The method tied the future to the past. Countries with many people already here received larger shares. This was a sharp break for a nation that had let most Europeans enter. Asian immigrants had already faced severe limits, beginning with the Chinese.',
        ],
        checkId: 'tw5-q3',
      },
      {
        id: 'quota24',
        imageId: 'immigrants',
        kicker: '1924',
        headline: 'Tighter still',
        body: [
          'In 1924 Congress went further. The limit became 2 percent of the number counted in the 1890 census.[^tw5-1]',
          'The choice of 1890 was deliberate. In that year few southern and eastern Europeans had yet arrived, so their quotas became tiny.[^tw5-1] The law also shut out Asians almost entirely. President Coolidge said, “America must be kept American.”[^TW09] [^tw5-1] The national origins system shaped who could come until 1965, and it kept out many who later tried to flee persecution.',
        ],
        visual: { kind: 'quote', citationId: 'TW09' },
        checkId: 'tw5-q4',
      },
      {
        id: 'klan',
        imageId: 'klan-march',
        kicker: 'A revival',
        headline: 'The Klan returns',
        body: [
          'The Ku Klux Klan was born again in 1915, inspired partly by the film The Birth of a Nation. The new Klan was strong in the North and Midwest as well as the South.[^tw5-1]',
          'It attacked Black, Catholic and Jewish people, along with immigrants and those it judged immoral. Its slogan was “Native, white, Protestant supremacy.”[^TW10] [^tw5-2] Members burned crosses, marched in hoods, boycotted businesses and sometimes beat or killed people. The Klan also worked through elections and won offices in several states.',
        ],
        visual: { kind: 'quote', citationId: 'TW10' },
        checkId: 'tw5-q5',
      },
      {
        id: 'fall',
        kicker: 'Decline',
        headline: 'Loss of power',
        body: [
          'By 1924 the Klan claimed six million members.[^tw5-1] The true number is hard to know, but it was large. Many members thought of it as a club that defended church, family and the law.',
          'Its power did not last. Scandals involving its leaders, including violent crimes and theft of funds, shocked supporters. Public condemnation grew, and membership fell quickly.[^tw5-1] The attitudes that fed it did not vanish. The quota laws stayed in force, and segregation remained. A group could collapse while much of what it wanted stayed written into law.',
        ],
        checkId: 'tw5-q6',
      },
    ],
    debate: {
      question: 'Was restriction about jobs or about prejudice?',
      agreed: 'Motives were mixed, and bias was plain.[^tw5-1]',
      positions: [
        {
          label: 'Jobs',
          claim: 'Some feared competition for work.',
          evidence: ['Labor unions backed the law.[^tw5-1]', 'The postwar economy was rough.[^tw5-1]'],
        },
        {
          label: 'Prejudice',
          claim: 'Race and religion drove the lines.',
          evidence: ['Quotas targeted certain regions.[^tw5-1]', 'The Klan backed the law.[^tw5-1]'],
        },
      ],
    },
    evidence: ['TW09', 'TW10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'A second Klan forms', date: '1915' },
            { label: 'Sacco and Vanzetti are convicted', date: '1921' },
            { label: 'The National Origins Act passes', date: '1924' },
            { label: 'Sacco and Vanzetti are executed', date: '1927' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the 1924 law shape immigration?',
          starters: ['It', 'Since', 'So'],
          checklist: ['Mentions the 1890 count', 'Mentions which groups'],
          model: 'It set low limits. Since it used 1890, few southern and eastern Europeans counted. So their numbers fell.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the Sacco and Vanzetti case so bitter?',
          starters: ['Many', 'The evidence', 'So'],
          checklist: ['Mentions evidence', 'Mentions prejudice'],
          model: 'Many thought they were judged for their views. The evidence was weak. So protests spread.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW09',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'tw5-s1',
              question: 'The speaker supported',
              options: [
                'open entry for every person who wished to come',
                'an end to every tariff',
                'new aid to immigrant schools',
                'limits that favored certain nationalities',
              ],
              correctIndex: 3,
              rationale: 'It accompanied the quota law.',
            },
            {
              id: 'tw5-s2',
              question: 'The law he signed hit hardest',
              options: ['people whose families were born in the country', 'visitors from nearby lands', 'people from southern and eastern Europe', 'soldiers serving abroad'],
              correctIndex: 2,
              rationale: 'Quotas cut them.',
            },
            {
              id: 'tw5-s3',
              question: 'An earlier law in the same spirit was',
              options: ['the Chinese Exclusion Act', 'the Homestead Act that gave out western land', 'the Morrill Act', 'the Teller Amendment'],
              correctIndex: 0,
              rationale: 'Exclusion by origin.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW10',
          intro: 'Answer (a), (b), and (c) using the slogan and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the slogan asserts.', model: 'That native born white Protestants should rule.' },
            { label: 'b', prompt: 'Briefly explain ONE reason the Klan drew members.', model: 'Fear of immigrants, Catholics and social change.' },
            { label: 'c', prompt: 'Briefly explain ONE group that opposed it.', model: 'The NAACP, Jewish groups or some Protestant ministers.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which nativism shaped American policy in the 1920s.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large its role was.' },
            { label: 'Context', hint: 'Earlier immigration and the Red Scare.' },
            { label: 'Policy', hint: 'Quota laws.' },
            { label: 'Society', hint: 'Trials and the Klan.' },
            { label: 'Complexity', hint: 'Show opposition.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Fear of difference moved from the streets into law.[^tw5-1]', 'The gates narrowed for decades.[^tw5-1]'],
    keyEvents: [
      { date: '1915', title: 'Klan', detail: 'A second Klan.' },
      { date: '1921', title: 'Quota law', detail: 'Limits begin.' },
      { date: '1924', title: 'Origins Act', detail: 'Tighter limits.' },
      { date: '1927', title: 'Executions', detail: 'Sacco and Vanzetti die.' },
    ],
  },
  washington: {
    keyActors: ['Congress'],
    strategicObjective: 'Limit and shape who could come.',
    underlyingAssumptions: ['The nation must stay as it was.[^tw5-1]'],
    internalDebates: ['How strict to be.[^tw5-1]'],
    homeFrontConstraints: ['Few members objected.[^tw5-1]'],
  },
  hanoi: {
    keyActors: ['Immigrant groups'],
    strategicObjective: 'Win fair treatment.',
    underlyingAssumptions: ['Origin should not decide guilt.[^tw5-1]'],
    internalDebates: ['How to protest.[^tw5-1]'],
    homeFrontConstraints: ['Public fear.[^tw5-1]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed the quota law.', date: '1924' },
    assumption: { premise: 'Arrivals would continue as before.', blindSpot: 'They would fall sharply from some lands.' },
    result: { immediate: 'The law took effect.', counterAction: 'Southern and eastern European entry dropped.' },
    unintendedConsequence: 'The population changed more slowly.',
    nextDecision: 'What else divided city and country?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What other battles split the nation?', framing: 'Liquor and the teaching of evolution.' },
  citations: ['TW09', 'TW10', 'TW11', 'tw5-1', 'tw5-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
