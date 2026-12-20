import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-over-there',
  number: 3,
  timeframe: '1917–1918',
  leadImageId: 'doughboys',
  title: 'Over there',
  subtitle: 'A draft, an army sent to France and the battles that ended the war',
  summary: 'A draft built a large army from a small one. American troops reached France under General Pershing. In 1918 they helped stop a German attack and then pushed forward. Fighting ended on November 11.',
  layout: 'layered',
  sideLabels: ['Serve', 'Resist'],
  story: {
    objectives: {
      ah1: ['Explain how the army was raised', 'Explain what Americans did in battle', 'Explain how the war ended'],
      apush: [
        'Explain mobilization for war (Topic 7.5)',
        'Explain the American military role (Topic 7.5)',
        'Explain service and its limits (Topic 7.6)',
      ],
    },
    beats: [
      {
        id: 'small',
        kicker: '1917',
        headline: 'A small army',
        body: [
          'When war was declared the nation was not ready for it. The army had about 200,000 men, far too few for a war on this scale.[^gw3-1] It was short of guns, shells and planes, and few officers had led large forces.',
          'The Allies badly needed help. France and Britain had lost huge numbers of men and were close to worn out. The United States had to raise, train and supply a mass army and then ship it across an ocean where submarines lay in wait. That would take many months.',
        ],
        checkId: 'gw3-q1',
      },
      {
        id: 'draft',
        imageId: 'draft-card',
        kicker: 'The draft',
        headline: 'Sign up',
        body: [
          'Volunteers alone would not fill the ranks fast enough, so Congress passed the Selective Service Act. Men aged twenty-one to thirty had to register, and later the range grew to eighteen to forty-five. Local boards chose who would serve.[^gw3-1]',
          'About five million men were drafted, and some 1.5 million more volunteered. About two million went overseas.[^gw3-1] Black men served in units kept apart from white ones and were often given labor jobs.[^gw4-2] Some still saw heavy combat and won high praise from the French.',
        ],
        checkId: 'gw3-q2',
      },
      {
        id: 'resist',
        kicker: 'Refusal',
        headline: 'Not everyone agreed',
        body: [
          'Not everyone agreed to go. Textbook authors report that “almost 350,000 eligible Americans refused to register.”[^GW06] Some moved, some hid and some simply did not show up.',
          'Others objected in the open. About 65,000 men asked to be excused because their faith or conscience forbade killing.[^gw3-1] Many of them took noncombat jobs. Those who refused all service could be tried by military courts, and some received long prison terms and harsh treatment.[^gw3-1] The draft raised a lasting question about what a citizen owes the nation.',
        ],
        visual: { kind: 'quote', citationId: 'GW06' },
        checkId: 'gw3-q3',
      },
      {
        id: 'france',
        imageId: 'doughboys',
        kicker: '1918',
        headline: 'Into the line',
        body: [
          'In 1918 the war took a sharp turn. Russia, shaken by revolution, left the fight. Germany could now move troops west, and it launched huge attacks to win before the Americans arrived in force.[^gw3-2]',
          'General John Pershing led the American forces. He wanted them to fight as their own army and not just fill gaps in Allied lines. In the crisis, though, he sent troops where they were needed. They helped stop the German drive near Paris.[^gw3-2] Their fresh numbers also lifted Allied spirits.',
        ],
        checkId: 'gw3-q4',
      },
      {
        id: 'push',
        kicker: 'Summer and fall',
        headline: 'Forward',
        body: [
          'American troops fought at Cantigny, at Chateau Thierry and at Belleau Wood, where Marines took heavy losses.[^gw3-2] These fights were small next to the great battles of the war, but they showed that the new army could attack.',
          'In September over a million Americans joined a great drive through the Argonne forest.[^gw3-2] The ground was rough and well defended, and supplies were slow. Progress was costly. Still, with British and French attacks farther along the line, it pushed the German army back and broke its will to go on.',
        ],
        checkId: 'gw3-q5',
      },
      {
        id: 'armistice',
        imageId: 'armistice',
        kicker: 'November 11',
        headline: 'The guns stop',
        body: [
          'By the fall of 1918 Germany’s allies were giving up, its people were hungry and its army was falling back. Its leaders asked for a halt. Germany agreed to stop fighting on November 11, 1918.[^gw3-2]',
          'Textbook authors call the American role “brief but decisive.”[^GW07] The United States suffered far fewer deaths than France, Britain or Russia. Its soldiers, money and supplies came at the point when both sides were nearly spent. That gave Wilson a strong voice as the nations turned to making peace.',
        ],
        visual: { kind: 'quote', citationId: 'GW07' },
        checkId: 'gw3-q6',
      },
    ],
    debate: {
      question: 'Did the United States win the war?',
      agreed: 'American help came late but at a key time.[^gw3-2]',
      positions: [
        {
          label: 'Key role',
          claim: 'Fresh troops changed the balance.',
          evidence: ['Over a million joined the Argonne drive.[^gw3-2]', 'They helped stop the German attack.[^gw3-2]'],
        },
        {
          label: 'Shared victory',
          claim: 'The Allies bore the war for years.',
          evidence: ['They fought from 1914.[^gw3-2]', 'Their losses were far greater.[^gw3-2]'],
        },
      ],
    },
    evidence: ['GW06', 'GW07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The draft begins', date: '1917' },
            { label: 'Germany launches a spring attack', date: 'March 1918' },
            { label: 'The Argonne drive begins', date: 'September 1918' },
            { label: 'The armistice stops the fighting', date: 'November 1918' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the army grow so fast?',
          starters: ['Congress', 'Men', 'Some'],
          checklist: ['Mentions the draft', 'Mentions volunteers'],
          model: 'Congress passed a draft law. Men registered at local boards. Some others volunteered.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the war end in 1918?',
          starters: ['Germany', 'Fresh', 'So'],
          checklist: ['Mentions the German attack', 'Mentions American troops'],
          model: 'Germany spent its strength in a last attack. Fresh American troops joined the Allies. So Germany asked for a halt.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW06',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gw3-s1',
              question: 'The sentence is evidence of',
              options: ['opposition to the draft', 'a shortage of guns', 'the size of the German army', 'the end of the war'],
              correctIndex: 0,
              rationale: 'It counts refusals.',
            },
            {
              id: 'gw3-s2',
              question: 'One cause of such refusal was',
              options: ['religious or moral objection', 'the lack of any war news', 'a ban on service by Congress', 'the armistice'],
              correctIndex: 0,
              rationale: 'Faith led some to refuse.',
            },
            {
              id: 'gw3-s3',
              question: 'Officials often responded with',
              options: ['praise for all who refused', 'punishment in some cases', 'an end to the draft', 'free land'],
              correctIndex: 1,
              rationale: 'Courts gave sentences.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW07',
          intro: 'Answer (a), (b), and (c) using the claim and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the authors’ claim.', model: 'The American role was short but important.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE piece of evidence for it.',
              model: 'Troops helped stop the German attack and drove forward in the Argonne.',
            },
            { label: 'c', prompt: 'Briefly explain ONE reason to qualify it.', model: 'The Allies had fought and lost far more over four years.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the war changed the relationship between citizens and the federal government in 1917 and 1918.',
          reasoning: 'Change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'A small peacetime army.' },
            { label: 'Change', hint: 'Draft and local boards.' },
            { label: 'Limits', hint: 'Refusal and later demobilization.' },
            { label: 'Complexity', hint: 'Compare groups.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A nation with a small army built a large one in months.[^gw3-1]', 'Its troops arrived in time to help end the war.[^gw3-2]'],
    keyEvents: [
      { date: '1917', title: 'Draft', detail: 'Men register.' },
      { date: '1918', title: 'Cantigny', detail: 'First American attack.' },
      { date: '1918', title: 'Argonne', detail: 'A great drive.' },
      { date: 'November 11', title: 'Armistice', detail: 'Fighting stops.' },
    ],
  },
  washington: {
    keyActors: ['John Pershing'],
    strategicObjective: 'Build an army that could win.',
    underlyingAssumptions: ['Fresh troops can tip the war.[^gw3-2]'],
    internalDebates: ['How fast to commit them.[^gw3-2]'],
    homeFrontConstraints: ['Little training time.[^gw3-2]'],
  },
  hanoi: {
    keyActors: ['Draft resisters'],
    strategicObjective: 'Follow conscience.',
    underlyingAssumptions: ['War or compulsion is wrong.[^gw3-1]'],
    internalDebates: ['Whether to register.[^gw3-1]'],
    homeFrontConstraints: ['Prison terms.[^gw3-1]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed a draft law.', date: '1917' },
    assumption: { premise: 'Volunteers would be enough.', blindSpot: 'A draft would supply most soldiers.' },
    result: { immediate: 'Millions registered.', counterAction: 'An army reached France.' },
    unintendedConsequence: 'Germany was forced to stop.',
    nextDecision: 'What happened at home?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did the war change life at home?', framing: 'Factories, farms and families all felt it.' },
  citations: ['GW06', 'GW07', 'gw3-1', 'gw3-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
