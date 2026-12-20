import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'twenties-new-negro',
  number: 4,
  timeframe: '1919–1929',
  leadImageId: 'harlem',
  title: 'Harlem and the New Negro',
  subtitle: 'A great move north, a cultural flowering and two paths to pride',
  summary: 'Many Black southerners moved to northern cities. Harlem became a center of art and ideas. Alain Locke wrote of a New Negro. Marcus Garvey urged pride and a return to Africa.',
  layout: 'layered',
  sideLabels: ['Integration', 'Separation'],
  story: {
    objectives: {
      ah1: ['Explain the move to Harlem', 'Explain the Harlem Renaissance', 'Compare Du Bois and Garvey'],
      apush: [
        'Explain migration and culture (Topic 7.8)',
        'Explain Black identity and politics (Topic 7.8)',
        'Compare strategies for equality (Topic 7.8)',
      ],
    },
    beats: [
      {
        id: 'north',
        imageId: 'migrants',
        kicker: 'Leaving the South',
        headline: 'Going north',
        body: [
          'The Great Migration that began during the war went on in the 1920s. Over half a million Black southerners moved north and west during the decade.[^tw4-1]',
          'They left behind Jim Crow laws, low pay and the threat of violence for the hope of schools, votes and work.[^tw4-1] Cities such as Chicago, Detroit and New York drew many. Newcomers often met high rents, crowded housing and barriers to good jobs. Even so, they built churches, newspapers, businesses and political clubs, and their votes began to count in northern cities.',
        ],
        checkId: 'tw4-q1',
      },
      {
        id: 'harlem',
        imageId: 'harlem',
        kicker: 'Upper Manhattan',
        headline: 'Harlem',
        body: [
          'In these years New York’s Black population doubled.[^tw4-1] Many settled in Harlem, a neighborhood in upper Manhattan. They came from the South and also from the islands of the Caribbean.',
          'Harlem became a hub of music, art and ideas.[^tw4-1] This flowering is called the Harlem Renaissance. Jazz and blues filled its clubs, and magazines and reading groups gave new authors an audience. Some famous clubs admitted only white customers to hear Black performers. That contrast shows both the reach of Black culture and the color line that still stood.',
        ],
        checkId: 'tw4-q2',
      },
      {
        id: 'writers',
        imageId: 'hughes',
        kicker: 'A rebirth',
        headline: 'Writers and poets',
        body: [
          'Writers gave the movement much of its voice. Claude McKay, born in Jamaica, wrote poems that answered racist violence with defiance. Langston Hughes drew on the rhythms of jazz and blues and on the lives of ordinary people.[^tw4-1]',
          'Zora Neale Hurston, trained in the study of folk culture, recorded the stories and speech of southern Black communities.[^tw4-1] These authors did not all agree on how Black life should be shown. They shared a refusal to apologize for it. Their work reached white readers as well and changed American literature.',
        ],
        checkId: 'tw4-q3',
      },
      {
        id: 'locke',
        imageId: 'locke',
        kicker: '1925',
        headline: 'The New Negro',
        body: [
          'Alain Locke, a philosophy professor, gathered new writing in a book called The New Negro. He argued that a change in outlook was under way. He wrote that “the new spirit is awake in the masses.”[^TW07] [^tw4-2]',
          'The phrase New Negro meant a person who would no longer accept a lowly place or wait for white approval. It drew on the service of Black soldiers, the move to the cities and the fight against violence. Locke saw art as one way to win respect and equality. Others believed that politics and economic power must come first.',
        ],
        visual: { kind: 'quote', citationId: 'TW07' },
        checkId: 'tw4-q4',
      },
      {
        id: 'garvey',
        imageId: 'garvey',
        kicker: 'A mass movement',
        headline: 'Marcus Garvey',
        body: [
          'Marcus Garvey, born in Jamaica, led the Universal Negro Improvement Association. He built the largest mass movement of Black Americans up to that time.[^tw4-1]',
          'He aimed “to unite, into one solid body, the four hundred million Negroes in the world.”[^TW08] [^tw4-3] He preached race pride, urged Black people to start their own businesses and spoke of a strong independent Africa. His parades and uniforms drew large crowds. His message reached many working people who felt ignored by older civil rights groups.',
        ],
        visual: { kind: 'quote', citationId: 'TW08' },
        checkId: 'tw4-q5',
      },
      {
        id: 'paths',
        kicker: 'Two roads',
        headline: 'Debate over the way',
        body: [
          'Black leaders disagreed about the best way forward. W. E. B. Du Bois of the NAACP also supported ties among people of African descent, an idea called Pan Africanism. But he scorned Garvey’s methods and business schemes.[^tw4-1]',
          'The NAACP worked through courts and lawmakers for equal rights within the United States. Garvey doubted that whites would ever grant them. He was jailed for mail fraud and later deported.[^tw4-1] His movement declined, but its stress on pride and self reliance returned in later decades. Compare these paths when you study the civil rights era.',
        ],
        checkId: 'tw4-q6',
      },
    ],
    debate: {
      question: 'Should Black Americans seek equality within the nation or apart from it?',
      agreed: 'Leaders offered different paths.[^tw4-1]',
      positions: [
        {
          label: 'Within',
          claim: 'Press for rights in America.',
          evidence: ['Du Bois helped found the NAACP.[^tw4-1]', 'Art could claim respect.[^tw4-2]'],
        },
        {
          label: 'Apart',
          claim: 'Build Black power and look to Africa.',
          evidence: ['Garvey drew thousands.[^tw4-1]', 'He sought unity.[^tw4-3]'],
        },
      ],
    },
    evidence: ['TW07', 'TW08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Postwar riots shake cities', date: '1919' },
            { label: 'Garvey records his message', date: '1921' },
            { label: 'Locke writes of the New Negro', date: '1925' },
            { label: 'Garvey has been jailed and deported', date: 'late 1920s' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What was the Harlem Renaissance?',
          starters: ['Harlem', 'Writers', 'They'],
          checklist: ['Mentions a writer or art', 'Mentions pride'],
          model: 'Harlem was full of Black artists. Writers and poets worked there. They showed pride in their culture.',
        },
        {
          kind: 'explain',
          prompt: 'Why did Garvey appeal to many?',
          starters: ['Many', 'He', 'So'],
          checklist: ['Mentions racism', 'Mentions pride or unity'],
          model: 'Many faced racism and riots. He offered pride and unity. So thousands joined him.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'TW07',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'tw4-s1',
              question: 'The author is describing',
              options: ['a new federal law that limited immigration', 'a rise in farm prices', 'a plan for a canal', 'a new confidence among Black Americans'],
              correctIndex: 3,
              rationale: 'He saw a changed outlook.',
            },
            {
              id: 'tw4-s2',
              question: 'A cause of this change was',
              options: ['migration to northern cities', 'the decline of all the big cities', 'a fall in literacy', 'the closing of churches'],
              correctIndex: 0,
              rationale: 'Migration built new communities.',
            },
            {
              id: 'tw4-s3',
              question: 'This mood later helped feed',
              options: ['the fight over the gold standard', 'the Open Door policy', 'the civil rights movement', 'the gag rule'],
              correctIndex: 2,
              rationale: 'Pride fed later activism.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'TW08',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Garvey’s stated aim.', model: 'To unite Black people around the world.' },
            { label: 'b', prompt: 'Briefly explain ONE way another leader differed.', model: 'Du Bois scorned Garvey and worked through the NAACP.' },
            { label: 'c', prompt: 'Briefly explain ONE cultural sign of new Black pride.', model: 'The writing of Hughes, McKay or Hurston.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Great Migration changed Black life and culture in the 1920s.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it changed.' },
            { label: 'Context', hint: 'Jim Crow South.' },
            { label: 'Change', hint: 'Cities, art, politics.' },
            { label: 'Continuity', hint: 'Discrimination in the North.' },
            { label: 'Complexity', hint: 'Compare leaders.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A movement of people became a movement of ideas.[^tw4-1]', 'Leaders disagreed on where that energy should go.[^tw4-1]'],
    keyEvents: [
      { date: '1919', title: 'Riots', detail: 'Violence in cities.' },
      { date: '1921', title: 'UNIA message', detail: 'Garvey records.' },
      { date: '1925', title: 'New Negro', detail: 'Locke’s essay.' },
      { date: '1920s', title: 'Migration', detail: 'Half a million move.' },
    ],
  },
  washington: {
    keyActors: ['Alain Locke'],
    strategicObjective: 'Show a new Black identity through culture.',
    underlyingAssumptions: ['Art reveals the new spirit.[^tw4-2]'],
    internalDebates: ['How to present Black life.[^tw4-2]'],
    homeFrontConstraints: ['Old stereotypes.[^tw4-2]'],
  },
  hanoi: {
    keyActors: ['Marcus Garvey'],
    strategicObjective: 'Unite Black people and build power.',
    underlyingAssumptions: ['Unity brings strength.[^tw4-3]'],
    internalDebates: ['Whether to look to Africa.[^tw4-1]'],
    homeFrontConstraints: ['Rivals and prosecution.[^tw4-1]'],
  },
  causalChain: {
    decision: { actor: 'Black southerners', action: 'They moved north.', date: '1920s' },
    assumption: { premise: 'Their lives would stay as before.', blindSpot: 'New communities and culture would form.' },
    result: { immediate: 'Harlem grew.', counterAction: 'Writers and leaders found audiences.' },
    unintendedConsequence: 'A new pride took hold.',
    nextDecision: 'Who opposed the new America?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who pushed back against these changes?', framing: 'Nativists and a revived Klan.' },
  citations: ['TW07', 'TW08', 'tw4-1', 'tw4-2', 'tw4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
