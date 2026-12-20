import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-neutrality',
  number: 1,
  timeframe: '1914–1916',
  leadImageId: 'lusitania',
  title: 'Staying out',
  subtitle: 'War in Europe, trade with both sides and the submarine problem',
  summary: 'War broke out in Europe in 1914. Wilson asked the country to stay neutral. German submarines sank ships and killed Americans. Wilson still kept the peace and won the 1916 election.',
  layout: 'layered',
  sideLabels: ['Stay out', 'Step in'],
  story: {
    objectives: {
      ah1: ['Explain why Europe went to war', 'Explain the submarine problem', 'Explain Wilson’s choice to stay out'],
      apush: ['Explain causes of World War I (Topic 7.5)', 'Explain debates over neutrality (Topic 7.5)', 'Explain how trade shaped policy (Topic 7.5)'],
    },
    beats: [
      {
        id: 'spark',
        kicker: 'June 1914',
        headline: 'A killing in the Balkans',
        body: [
          'Europe in 1914 was split into two armed camps. Nations had signed pacts to defend one another, built large armies and raced to build warships. Pride in one’s own nation ran high, and so did rivalry over colonies.',
          'Then, on June 28, 1914, a Serbian nationalist shot and killed Austria’s Archduke Franz Ferdinand.[^gw1-1] The pacts turned a local quarrel into a wide war within weeks. Germany and Austria led the Central Powers. Britain, France and Russia led the Allies.[^gw1-1]',
        ],
        checkId: 'gw1-q1',
      },
      {
        id: 'trenches',
        imageId: 'trenches',
        kicker: 'A new war',
        headline: 'Trenches and guns',
        body: [
          'Many people expected a short war. They were badly wrong. Machine guns, heavy guns and barbed wire made it very deadly to attack across open ground. Poison gas added a new horror.[^gw1-1]',
          'Armies dug long lines of trenches and faced each other across a strip of broken land. Great battles cost huge numbers of lives and moved the lines only a few miles.[^gw1-1] Reports of this slaughter made many Americans glad that an ocean lay between them and the fighting.',
        ],
        checkId: 'gw1-q2',
      },
      {
        id: 'neutral',
        kicker: 'Wilson’s policy',
        headline: 'Neutral, with trade',
        body: [
          'President Woodrow Wilson declared that the United States would stay neutral. Few Americans wished to join the fight. The country also held millions of people with family ties to both sides, so taking a side could split it at home.[^gw1-1]',
          'Neutral did not mean cut off. American goods still went to the nations at war.[^gw1-1] In practice most of this trade went to Britain and France, since the British navy controlled the sea lanes. American banks lent the Allies large sums too. These ties slowly gave the country a stake in who won.',
        ],
        checkId: 'gw1-q3',
      },
      {
        id: 'uboats',
        kicker: 'Under the sea',
        headline: 'Submarines',
        body: [
          'Britain used its navy to block German ports and cut off supplies, including food. It also stopped and seized some American cargoes, which caused real anger. Germany fought back with submarines, called U-boats.[^gw1-1]',
          'A submarine was easy to sink if it came to the surface to warn a ship. So U-boats often fired without warning. Textbook authors write that “surprise torpedo attacks from German submarines were deadly.”[^GW02] British blockades cost Americans money, while German attacks cost lives. That gap shaped how the public judged each side.[^gw1-2]',
        ],
        visual: { kind: 'quote', citationId: 'GW02' },
        checkId: 'gw1-q4',
      },
      {
        id: 'lusitania',
        imageId: 'lusitania',
        kicker: 'May 1915',
        headline: 'The Lusitania',
        body: [
          'On May 7, 1915, a U-boat sank the British liner Lusitania off the coast of Ireland. Among the dead were 128 Americans.[^gw1-1] The ship was also carrying war supplies, a fact Germany stressed.',
          'Many Americans were outraged, and a few called for war. Wilson chose to protest and to demand that Germany protect civilian lives. Germany later agreed to limit its attacks for a time. Anger rose, yet Wilson held to peace.[^gw1-1]',
        ],
        checkId: 'gw1-q5',
      },
      {
        id: 'election',
        kicker: '1916',
        headline: 'A vote for peace',
        body: [
          'Wilson ran again in 1916. By then the country was arguing about whether to build up its army and navy, and the president had begun to support a buildup while still seeking peace.',
          'His side told voters, “He kept us out of war.” He won a close race.[^GW01] [^gw1-3] The slogan spoke of what had happened so far. It did not promise what would happen next, and Wilson knew that one German decision could change everything. Within months of the vote, that decision came.',
        ],
        visual: { kind: 'quote', citationId: 'GW01' },
        checkId: 'gw1-q6',
      },
    ],
    debate: {
      question: 'Could the country stay neutral while it kept trading?',
      agreed: 'Wilson tried to do both.[^gw1-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'Neutral nations had rights to trade.',
          evidence: ['Wilson kept the peace for almost three years.[^gw1-1]', 'Voters rewarded him.[^gw1-3]'],
        },
        {
          label: 'No',
          claim: 'Trade and submarines made conflict likely.',
          evidence: ['U-boats attacked shipping.[^gw1-1]', 'Americans died at sea.[^gw1-2]'],
        },
      ],
    },
    evidence: ['GW01', 'GW02'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The archduke is killed', date: 'June 1914' },
            { label: 'Germany sinks the Lusitania', date: 'May 1915' },
            { label: 'Wilson wins a second term', date: 'November 1916' },
            { label: 'The country enters the war', date: 'April 1917' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did Wilson try to stay out?',
          starters: ['Few', 'He', 'So'],
          checklist: ['Mentions public opinion', 'Mentions trade or principle'],
          model: 'Few Americans wanted to fight. He also wanted to keep trading. So he chose a neutral course.',
        },
        {
          kind: 'explain',
          prompt: 'Why were submarines a problem for him?',
          starters: ['They', 'Americans', 'This'],
          checklist: ['Mentions attacks without warning', 'Mentions American deaths'],
          model: 'They struck without warning. Americans died on ships. This made neutrality harder to keep.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW02',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gw1-s1',
              question: 'The authors contrast submarine attacks with',
              options: [
                'taxes that Congress had placed on goods from abroad',
                'speeches given by leaders in Europe',
                'blockades that stopped and seized ships',
                'the draft of young men into the army',
              ],
              correctIndex: 2,
              rationale: 'Both sides interfered with trade.',
            },
            {
              id: 'gw1-s2',
              question: 'A likely effect of such attacks was',
              options: ['an end to anger at Germany', 'a ban on all travel by the British', 'peace talks in 1915', 'more American support for war'],
              correctIndex: 3,
              rationale: 'Deaths stirred the public.',
            },
            {
              id: 'gw1-s3',
              question: 'Germany used submarines mainly to',
              options: ['carry mail and passengers to America', 'attack New York City', 'break the British blockade', 'help the Russian army'],
              correctIndex: 2,
              rationale: 'The blockade hurt Germany.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW01',
          intro: 'Answer (a), (b), and (c) using the slogan and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the slogan claims.', model: 'Wilson had kept the country out of the war.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE pressure that tested that claim.',
              model: 'German submarine attacks or trade with the nations at war.',
            },
            { label: 'c', prompt: 'Briefly explain ONE reason war broke out in Europe.', model: 'Alliances, rivalry over empire or nationalism.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which trade undermined American neutrality from 1914 to 1917.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much trade mattered.' },
            { label: 'Context', hint: 'A war among European alliances.' },
            { label: 'Trade', hint: 'Goods and loans to nations at war.' },
            { label: 'Other causes', hint: 'Submarines and public opinion.' },
            { label: 'Complexity', hint: 'Weigh together.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Europe’s quarrel became a world war while the United States watched.[^gw1-1]', 'Submarines made watching harder each year.[^gw1-2]'],
    keyEvents: [
      { date: '1914', title: 'War', detail: 'Europe fights.' },
      { date: '1915', title: 'Lusitania', detail: 'A liner is sunk.' },
      { date: '1916', title: 'Election', detail: 'Wilson wins.' },
      { date: '1917', title: 'Entry', detail: 'Peace ends.' },
    ],
  },
  washington: {
    keyActors: ['Woodrow Wilson'],
    strategicObjective: 'Keep the country out and keep trade open.',
    underlyingAssumptions: ['Peace serves the nation.[^gw1-1]'],
    internalDebates: ['How hard to press Germany.[^gw1-1]'],
    homeFrontConstraints: ['Submarine attacks.[^gw1-2]'],
  },
  hanoi: {
    keyActors: ['German leaders'],
    strategicObjective: 'Break the blockade.',
    underlyingAssumptions: ['Submarines can cut supplies.[^gw1-1]'],
    internalDebates: ['Whether to risk American anger.[^gw1-1]'],
    homeFrontConstraints: ['Britain ruled the surface.[^gw1-1]'],
  },
  causalChain: {
    decision: { actor: 'German leaders', action: 'They sank the Lusitania.', date: 'May 1915' },
    assumption: { premise: 'Britain would lose its supplies.', blindSpot: 'It would turn American opinion.' },
    result: { immediate: 'Ships went down.', counterAction: 'Americans grew angry.' },
    unintendedConsequence: 'Wilson still chose peace.',
    nextDecision: 'How long could that last?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What finally brought the country in?', framing: 'Germany took a great gamble in 1917.' },
  citations: ['GW01', 'GW02', 'gw1-1', 'gw1-2', 'gw1-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
