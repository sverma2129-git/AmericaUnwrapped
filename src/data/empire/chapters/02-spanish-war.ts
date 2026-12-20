import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'empire-spanish-war',
  number: 2,
  timeframe: '1895–1898',
  leadImageId: 'rough-riders',
  title: 'War with Spain',
  subtitle: 'A Cuban revolt, a sunken battleship and a short war with large results',
  summary: 'Cuba rebelled against Spain in 1895. Sensational newspapers stirred anger. After the Maine blew up, Congress went to war and promised not to keep Cuba. The fighting lasted about ten weeks.',
  layout: 'layered',
  sideLabels: ['Intervention', 'Caution'],
  story: {
    objectives: {
      ah1: ['Explain the causes of the war', 'Explain the Teller Amendment', 'Analyze who volunteered and why'],
      apush: [
        'Explain causes of the Spanish American War (Topic 7.3)',
        'Explain effects of the war (Topic 7.3)',
        'Explain debates about service and rights (Topic 7.3)',
      ],
    },
    beats: [
      {
        id: 'revolt',
        kicker: '1895',
        headline: 'Cuba rises',
        body: [
          'Cuba was one of the last pieces of Spain’s American empire. In 1895 Cubans rose again for independence. To cut the rebels off from support, Spanish forces moved rural people into guarded camps, where crowding, hunger and disease killed many.[^em2-1]',
          'Many Americans sympathized with the rebels and compared their struggle to the American Revolution. Cuban exiles in the United States raised money and lobbied for help. Businesses with money in Cuban sugar and trade wanted order restored. Humanitarian concern and self interest both pointed toward involvement.[^em2-1]',
        ],
        checkId: 'em2-q1',
      },
      {
        id: 'press',
        imageId: 'yellow-kid-press',
        kicker: 'Headlines',
        headline: 'Yellow journalism',
        body: [
          'Newspapers turned concern into anger. In New York, William Randolph Hearst’s Journal and Joseph Pulitzer’s World competed fiercely for readers. Their reporters filled pages with vivid, sometimes exaggerated or invented, accounts of Spanish cruelty.[^em2-1]',
          'This style became known as yellow journalism. It did not cause the war by itself, since there were real abuses in Cuba and serious American interests at stake. It did shape how the public saw events and put pressure on President McKinley, who was reluctant to fight with an untested navy and army.[^em2-1]',
        ],
        checkId: 'em2-q2',
      },
      {
        id: 'maine',
        imageId: 'maine-wreck',
        kicker: 'February 1898',
        headline: 'The Maine',
        body: [
          'McKinley sent the battleship Maine to Havana to protect Americans there. On February 15, 1898, the ship exploded in the harbor and more than 250 sailors died.[^em2-1]',
          'Newspapers quickly blamed Spain, and calls to remember the Maine became a rallying cry. A naval inquiry at the time pointed to a mine. Many historians now think an accident inside the ship, perhaps near the coal bunkers, was more likely.[^em2-1] What mattered in 1898 was what people believed. Public demand for war grew too strong for the president to resist for long.',
        ],
        checkId: 'em2-q3',
      },
      {
        id: 'war',
        kicker: 'April 1898',
        headline: 'Congress acts',
        body: [
          'McKinley made a last effort to settle the matter and then asked Congress to act. In April Congress recognized Cuban independence and authorized force to remove Spain. It also added the Teller Amendment.[^em2-1]',
          'In it the nation said it “disclaims any disposition of intention to exercise sovereignty” over Cuba.[^EM04] [^em2-3] That was a promise that the war was for Cuban freedom and not for American rule. It reassured Americans who opposed conquest. The pledge covered Cuba only, and it said nothing about other Spanish lands such as the Philippines or Puerto Rico.',
        ],
        visual: { kind: 'quote', citationId: 'EM04' },
        checkId: 'em2-q4',
      },
      {
        id: 'volunteers',
        imageId: 'rough-riders',
        kicker: 'Who fought',
        headline: 'Volunteers',
        body: [
          'The regular army was small, so the war depended on volunteers. Far more men offered to serve than the government could equip. Among them were nearly ten thousand Black men, along with veteran Black regiments that played a key part in the fighting in Cuba.[^em2-1]',
          'Black Americans debated whether to fight for a country that denied them equal rights at home. Some hoped service would win respect. Some writers insisted first on “freedom and equality before the law.”[^EM03] [^em2-2] Black soldiers faced segregation and hostility in southern camps, and their service did not end either one.',
        ],
        visual: { kind: 'quote', citationId: 'EM03' },
        checkId: 'em2-q5',
      },
      {
        id: 'short',
        kicker: 'Summer 1898',
        headline: 'Ten weeks',
        body: [
          'The war lasted about ten weeks. Its first major battle was on the other side of the world, where Commodore George Dewey destroyed the Spanish fleet in the Philippines. In Cuba, American troops, including Theodore Roosevelt’s Rough Riders, took the heights around Santiago, and the navy destroyed Spain’s fleet there.[^em2-1]',
          'Spain lost. Far more Americans died of disease than in combat.[^em2-1] The quick victory showed Europe that the United States was now a military power, and many northerners and southerners celebrated fighting on the same side. It also left the government holding Spanish islands, with no settled idea of what to do with them.',
        ],
        checkId: 'em2-q6',
      },
    ],
    debate: {
      question: 'Was the war mainly to free Cuba or to gain power?',
      agreed: 'Congress disclaimed control of Cuba.[^em2-1]',
      positions: [
        {
          label: 'Freedom',
          claim: 'Americans sympathized with the rebels.',
          evidence: ['Teller disclaimed control.[^em2-3]', 'Spanish brutality moved many.[^em2-1]'],
        },
        {
          label: 'Power',
          claim: 'Interests and ambition played a part.',
          evidence: ['Sugar interests pushed.[^em2-1]', 'The navy was ready to be used.[^em2-1]'],
        },
      ],
    },
    evidence: ['EM03', 'EM04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Cuban revolt begins', date: '1895' },
            { label: 'The Maine explodes', date: 'February 1898' },
            { label: 'Congress authorizes war', date: 'April 1898' },
            { label: 'The war ends after about ten weeks', date: 'summer 1898' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What caused the United States to go to war?',
          starters: ['News', 'Then', 'So'],
          checklist: ['Mentions Cuba or the press', 'Mentions the Maine'],
          model: 'News of Spanish brutality angered many. Then the Maine exploded. So Congress voted for war.',
        },
        {
          kind: 'explain',
          prompt: 'Why did some Black Americans hesitate?',
          starters: ['They', 'At home', 'So'],
          checklist: ['Mentions violence', 'Mentions rights'],
          model: 'They faced violence and discrimination. At home the government did not protect them. So they asked for rights first.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'EM03',
          intro: 'Read this statement, then answer the questions.',
          questions: [
            {
              id: 'em2-s1',
              question: 'The writers mainly argue that',
              options: [
                'citizenship duties should match citizenship rights',
                'war is wrong for every person in every possible case',
                'only the rich should fight abroad',
                'the navy should not have steel ships',
              ],
              correctIndex: 0,
              rationale: 'They link service to equality.',
            },
            {
              id: 'em2-s2',
              question: 'The statement was made in the context of',
              options: ['a tariff on sugar', 'the purchase of Alaska', 'the closing of the western frontier', 'lynching and discrimination at home'],
              correctIndex: 3,
              rationale: 'They named violence against Black people.',
            },
            {
              id: 'em2-s3',
              question: 'A historian would note that the view',
              options: ['stands for the opinion of all Americans of that time', 'was not shared by every Black American', 'was a federal law', 'came from Spain'],
              correctIndex: 1,
              rationale: 'Many still volunteered.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'EM04',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the amendment disclaims.', model: 'American sovereignty or control over Cuba.' },
            { label: 'b', prompt: 'Briefly explain ONE cause of the war.', model: 'Spanish repression in Cuba, the press or the Maine explosion.' },
            {
              label: 'c',
              prompt: 'Briefly explain ONE later way the United States influenced Cuba.',
              model: 'The Platt Amendment allowed intervention.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the press caused the Spanish American War.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Weigh the press against other causes.' },
            { label: 'Context', hint: 'A Cuban revolt.' },
            { label: 'Press', hint: 'Sensational stories.' },
            { label: 'Other causes', hint: 'Interests, humanitarian concern, the Maine.' },
            { label: 'Complexity', hint: 'Show how they worked together.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Revolt, newspapers and a lost ship pulled the nation into war.[^em2-1]',
      'Victory raised new questions about what to do with the results.[^em2-1]',
    ],
    keyEvents: [
      { date: '1895', title: 'Revolt', detail: 'Cubans rise.' },
      { date: '1898', title: 'The Maine', detail: 'The ship explodes.' },
      { date: '1898', title: 'War', detail: 'Congress acts.' },
      { date: '1898', title: 'Victory', detail: 'Spain is defeated.' },
    ],
  },
  washington: {
    keyActors: ['President McKinley', 'Congress'],
    strategicObjective: 'Respond to Cuba and public pressure.',
    underlyingAssumptions: ['Spain will not yield.[^em2-1]'],
    internalDebates: ['Whether to fight.[^em2-1]'],
    homeFrontConstraints: ['The army was small.[^em2-1]'],
  },
  hanoi: {
    keyActors: ['Cuban rebels'],
    strategicObjective: 'Win independence.',
    underlyingAssumptions: ['Freedom must be fought for.[^em2-1]'],
    internalDebates: ['Whether to accept American help.[^em2-1]'],
    homeFrontConstraints: ['Spanish force.[^em2-1]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It declared war and disclaimed control of Cuba.', date: '1898' },
    assumption: { premise: 'Cuba would be free.', blindSpot: 'Influence would continue.' },
    result: { immediate: 'Spain was defeated.', counterAction: 'The treaty gave the United States other lands.' },
    unintendedConsequence: 'Cuba later accepted limits.',
    nextDecision: 'What should the nation do with them?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Should a republic hold colonies?', framing: 'The peace treaty set off a great argument.' },
  citations: ['EM03', 'EM04', 'em2-1', 'em2-2', 'em2-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
