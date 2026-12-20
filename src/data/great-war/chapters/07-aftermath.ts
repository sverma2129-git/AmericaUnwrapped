import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-aftermath',
  number: 7,
  timeframe: '1918–1920',
  leadImageId: 'flu-ward',
  title: 'A troubled peace',
  subtitle: 'Influenza, high prices, strikes, race riots and a Red Scare',
  summary: 'A deadly flu spread as the war ended. Prices soared and millions went on strike. White mobs attacked Black neighborhoods. Fear of radicals led to raids, and voters turned to a promise of calm.',
  layout: 'layered',
  sideLabels: ['Change', 'Order'],
  story: {
    objectives: {
      ah1: ['Explain the flu and its toll', 'Explain the strikes and riots', 'Explain the Red Scare'],
      apush: [
        'Explain postwar social conflict (Topic 7.6)',
        'Explain anti-radical fears (Topic 7.6)',
        'Explain Black activism after the war (Topic 7.6)',
      ],
    },
    beats: [
      {
        id: 'flu',
        imageId: 'flu-ward',
        kicker: '1918–1919',
        headline: 'The great flu',
        body: [
          'Just as the war was ending, a deadly flu swept the world. It spread from place to place as the war ended. About 675,000 Americans died, far more than were lost in combat.[^gw7-1]',
          'Schools and theaters closed, and people wore masks. A volunteer nurse wrote of dying soldiers, “It was sure pitiful to see them die.”[^GW15] [^gw7-2] There was no vaccine or cure. The sickness added to a sense that the world had come loose.',
        ],
        visual: { kind: 'quote', citationId: 'GW15' },
        checkId: 'gw7-q1',
      },
      {
        id: 'prices',
        imageId: 'strikers',
        kicker: '1919',
        headline: 'Prices and strikes',
        body: [
          'Peace brought a rough return to normal life. War contracts were canceled, soldiers came home looking for work and price controls ended. Prices shot up, nearly doubling from 1916 to the end of 1919.[^gw7-1]',
          'Workers who had held back during the war now wanted their pay to catch up. More than four million went on strike in 1919, in thousands of separate walkouts.[^gw7-1] Many strikes failed. Employers and officials often claimed that radicals were behind them.',
        ],
        checkId: 'gw7-q2',
      },
      {
        id: 'riots',
        kicker: 'Red Summer',
        headline: 'Race riots',
        body: [
          'Racial violence surged in 1919, in what became known as the Red Summer. White mobs attacked Black people in many cities and towns, and more than 250 people were killed.[^gw7-1]',
          'In Chicago the trouble began when a Black youth swimming in Lake Michigan drifted toward a beach that whites claimed. He was stoned and drowned. The riot that followed lasted a week.[^gw7-1] Many Black residents fought back to defend their homes. Competition for jobs and housing fed the violence, along with white anger at Black veterans who expected better.',
        ],
        checkId: 'gw7-q3',
      },
      {
        id: 'dubois',
        imageId: 'veterans',
        kicker: 'Veterans',
        headline: 'Coming home',
        body: [
          'Some 350,000 Black Americans had served in the military.[^gw4-2] They had been told that the war was for democracy. Many came home determined to claim it for themselves.',
          'The scholar W. E. B. Du Bois wrote, “We are returning from war!” He urged veterans to fight for their rights at home.[^GW16] [^gw7-3] Membership in civil rights groups grew. A new spirit of pride showed in the arts and in politics. White violence against veterans in uniform showed how hard that fight would be.',
        ],
        visual: { kind: 'quote', citationId: 'GW16' },
        checkId: 'gw7-q4',
      },
      {
        id: 'redscare',
        kicker: 'Fear of radicals',
        headline: 'The Red Scare',
        body: [
          'In 1917 Communists had seized power in Russia. When strikes spread and bombs were mailed or set off in 1919, many Americans feared a similar revolt at home. This fear is called the Red Scare.[^gw7-1]',
          'Attorney General A. Mitchell Palmer, whose own house had been bombed, led raids in late 1919 and after. Agents seized thousands of people, many of them immigrants, often without proper warrants.[^gw7-1] Some were forced to leave the country. The predicted uprising never came, and the fear slowly faded.',
        ],
        checkId: 'gw7-q5',
      },
      {
        id: 'normalcy',
        imageId: 'harding',
        kicker: '1920',
        headline: 'Back to normal',
        body: [
          'By 1920 many voters were tired of war, reform drives, strikes and grand causes. The Republican Warren Harding promised a return to what he called normalcy.[^gw7-1]',
          'He won by a landslide.[^gw7-1] It was the first presidential election after the Nineteenth Amendment gave women the vote. The result was taken as a turn away from Wilson and his League. The country did not withdraw from the world, since its trade and loans kept growing, but it was wary of firm promises to other nations.',
        ],
        checkId: 'gw7-q6',
      },
    ],
    debate: {
      question: 'Was 1919 about real danger or about fear?',
      agreed: 'Bombs were real, and so was overreaction.[^gw7-1]',
      positions: [
        {
          label: 'Danger',
          claim: 'Bombings and large strikes alarmed people.',
          evidence: ['Bombs struck officials.[^gw7-1]', 'Millions struck.[^gw7-1]'],
        },
        {
          label: 'Fear',
          claim: 'Raids swept up many without cause.',
          evidence: ['Thousands were arrested.[^gw7-1]', 'Workers with plain grievances were called radicals.[^gw7-1]'],
        },
      ],
    },
    evidence: ['GW15', 'GW16'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The flu pandemic strikes', date: 'fall 1918' },
            { label: 'Du Bois publishes Returning Soldiers', date: 'May 1919' },
            { label: 'Palmer raids sweep cities', date: 'late 1919' },
            { label: 'Harding wins the presidency', date: '1920' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why was 1919 so troubled?',
          starters: ['Prices', 'Also', 'So'],
          checklist: ['Mentions strikes or prices', 'Mentions race or fear'],
          model: 'Prices rose and workers struck. Also race riots and bombings shook cities. So many people feared collapse.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Du Bois write to veterans?',
          starters: ['They', 'Yet', 'So'],
          checklist: ['Mentions service', 'Mentions rights at home'],
          model: 'They had fought for democracy. Yet they faced lynching and lost votes. So he urged them to press on.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW16',
          intro: 'Read this line, then answer the questions.',
          questions: [
            {
              id: 'gw7-s1',
              question: 'The writer is speaking for',
              options: ['German prisoners', 'Black veterans', 'Russian radicals', 'Factory owners'],
              correctIndex: 1,
              rationale: 'He wrote of Black soldiers.',
            },
            {
              id: 'gw7-s2',
              question: 'He went on to call for',
              options: [
                'a new war to be fought over in Europe',
                'struggle against injustice at home',
                'an end to the right to vote',
                'a return to plantation work',
              ],
              correctIndex: 1,
              rationale: 'He named lynching and the vote.',
            },
            {
              id: 'gw7-s3',
              question: 'This reflects a growing',
              options: ['support for the Sedition Act', 'wish to leave the cities', 'trust in segregation', 'demand for civil rights'],
              correctIndex: 3,
              rationale: 'Veterans pressed for rights.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW15',
          intro: 'Answer (a), (b), and (c) using the letter and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the writer saw.', model: 'Soldiers dying of influenza.' },
            { label: 'b', prompt: 'Briefly explain ONE other strain of 1919.', model: 'Inflation, strikes, riots or the Red Scare.' },
            { label: 'c', prompt: 'Briefly explain ONE political result of the unrest.', model: 'Harding won by promising normalcy.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the war caused the social conflicts of 1919.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much the war caused.' },
            { label: 'Context', hint: 'Demobilization.' },
            { label: 'War causes', hint: 'Prices, migration, fear.' },
            { label: 'Older causes', hint: 'Racism and labor disputes.' },
            { label: 'Complexity', hint: 'Weigh them together.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Peace arrived with sickness, high prices and fear.[^gw7-1]', 'Many voters wanted rest from both war and reform.[^gw7-1]'],
    keyEvents: [
      { date: '1918', title: 'Flu', detail: 'A pandemic.' },
      { date: '1919', title: 'Strikes', detail: 'Millions walk out.' },
      { date: '1919', title: 'Red Summer', detail: 'Riots.' },
      { date: '1920', title: 'Harding', detail: 'Normalcy wins.' },
    ],
  },
  washington: {
    keyActors: ['A. Mitchell Palmer'],
    strategicObjective: 'Stop radical violence.',
    underlyingAssumptions: ['Radicals threaten order.[^gw7-1]'],
    internalDebates: ['Whom to arrest.[^gw7-1]'],
    homeFrontConstraints: ['Legal rights.[^gw7-1]'],
  },
  hanoi: {
    keyActors: ['W. E. B. Du Bois'],
    strategicObjective: 'Win rights at home.',
    underlyingAssumptions: ['Service earns equal citizenship.[^gw7-3]'],
    internalDebates: ['How to press the fight.[^gw7-3]'],
    homeFrontConstraints: ['Mob violence.[^gw7-1]'],
  },
  causalChain: {
    decision: { actor: 'Unions', action: 'They struck for higher pay.', date: '1919' },
    assumption: { premise: 'Raises would follow.', blindSpot: 'Many would be called radicals.' },
    result: { immediate: 'Millions walked out.', counterAction: 'Fear of revolt grew.' },
    unintendedConsequence: 'Voters chose calm.',
    nextDecision: 'What kind of decade came next?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did the country do with its peace?', framing: 'A new decade of spending and conflict began.' },
  citations: ['GW15', 'GW16', 'gw7-1', 'gw7-2', 'gw7-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
