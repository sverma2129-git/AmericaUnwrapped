import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'global-terror',
  number: 4,
  timeframe: '2001–2008',
  leadImageId: 'towers',
  title: 'September 11 and the war on terror',
  subtitle: 'The attacks, new security laws, and wars in Afghanistan and Iraq',
  summary: 'Attackers used planes to strike the country in 2001. The government made new security rules. It went to war in Afghanistan and Iraq.',
  layout: 'layered',
  sideLabels: ['Security', 'Liberty'],
  story: {
    objectives: {
      ah1: ['Explain the attacks', 'Explain new security laws', 'Explain the two wars'],
      apush: ['Explain the response to terrorism (Topic 9.6)', 'Explain civil liberty debates (Topic 9.6)', 'Analyze a primary source (Topic 9.6)'],
    },
    beats: [
      {
        id: 'attack',
        imageId: 'towers',
        kicker: 'September 2001',
        headline: 'The attacks',
        body: [
          'On the morning of September 11, 2001, men from the group al-Qaeda seized four airliners.[^gz4-1] Two struck the towers of the World Trade Center in New York, which later collapsed.',
          'A third hit the Pentagon. The fourth crashed in a field in Pennsylvania after passengers fought back. Thousands of people died. It was the deadliest attack of its kind on American soil. The group’s leader, Osama bin Laden, opposed American power and the presence of troops in the Middle East.',
        ],
        checkId: 'gz4-q1',
      },
      {
        id: 'rules',
        imageId: 'patriot',
        kicker: '2001–2002',
        headline: 'New powers',
        body: [
          'The government moved quickly to prevent another attack. Congress passed the USA Patriot Act within weeks. It let police and intelligence agencies watch emails and calls more widely, in some cases without a warrant.[^gz4-1]',
          'A new Department of Homeland Security brought together agencies that guard borders, airports and disaster response.[^gz4-1] Critics warned that privacy and civil liberties were being traded for security, a tension that recalls earlier wars. Muslim Americans reported suspicion and attacks.',
        ],
        checkId: 'gz4-q2',
      },
      {
        id: 'afghan',
        imageId: 'afghanistan',
        kicker: '2001',
        headline: 'Afghanistan',
        body: [
          'Al-Qaeda had its base in Afghanistan, ruled by a movement called the Taliban. Its leaders had let the group live and train there.[^gz4-1]',
          'In October 2001 American forces and Afghan allies attacked. The Taliban fell from power within weeks.[^gz4-1] Bin Laden escaped and was not killed until 2011. Holding the country proved far harder than taking it. The Taliban regrouped, and the war went on for many years.',
        ],
        checkId: 'gz4-q3',
      },
      {
        id: 'beginning',
        imageId: 'bush',
        kicker: '2002',
        headline: 'A wider war',
        body: [
          'Bush framed the response as something much larger than a strike on one group. Speaking to Congress, he said that “our war against terror is only beginning.”[^GZ05] [^gz4-2]',
          'He warned that nations had to choose sides and the government later argued for acting against threats before they struck. This was a major change in stated policy. A war against a method, not a country, had no clear end point. That made it hard to say what victory would look like.',
        ],
        visual: { kind: 'quote', citationId: 'GZ05' },
        checkId: 'gz4-q4',
      },
      {
        id: 'iraq',
        imageId: 'iraq',
        kicker: '2003',
        headline: 'Iraq',
        body: [
          'In 2002 the administration turned to Iraq. Its leaders said that Saddam Hussein had weapons of mass destruction, such as chemical or nuclear arms, and might share them with terrorists.',
          'In 2003 American troops invaded and quickly removed him.[^gz4-1] No stockpiles of such weapons were found. Iraq fell into violence between armed groups, and thousands of Americans and far more Iraqis died. The war divided public opinion and hurt trust in government claims. Most troops left in 2011.',
        ],
        checkId: 'gz4-q5',
      },
      {
        id: 'borders',
        kicker: '2004',
        headline: 'A new threat',
        body: [
          'An independent commission studied how the attacks had happened and what had changed in the world. It found failures to share information among agencies.',
          'It also described a new kind of danger. It said that “threats are defined more by the fault lines within societies than by the territorial boundaries between them.”[^GZ06] [^gz4-3] Dangers could now come from small groups that crossed borders, not only from the armies of rival states. That view shaped policy on intelligence, travel and finance.',
        ],
        visual: { kind: 'quote', citationId: 'GZ06' },
        checkId: 'gz4-q6',
      },
    ],
    debate: {
      question: 'Did the new security laws go too far?',
      agreed: 'Supporters saw safety. Critics saw lost privacy.[^gz4-1]',
      positions: [
        {
          label: 'Needed',
          claim: 'A grave threat called for action.',
          evidence: ['Planes were seized.[^gz4-1]', 'Threats crossed borders.[^GZ06]'],
        },
        {
          label: 'Too far',
          claim: 'Privacy was reduced.',
          evidence: ['Watching could happen without a warrant.[^gz4-1]', 'New powers grew.[^gz4-1]'],
        },
      ],
    },
    evidence: ['GZ05', 'GZ06'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Planes strike the country', date: 'September 2001' },
            { label: 'Forces attack Afghanistan', date: 'October 2001' },
            { label: 'The security department is created', date: '2002' },
            { label: 'Troops invade Iraq', date: '2003' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the attacks change the government?',
          starters: ['The', 'Congress', 'So'],
          checklist: ['Mentions new laws', 'Mentions a new department'],
          model: 'The attacks shocked the nation. Congress passed new laws. So security grew.',
        },
        {
          kind: 'explain',
          prompt: 'Why was the Iraq war debated?',
          starters: ['The', 'Some', 'So'],
          checklist: ['Mentions weapons', 'Mentions doubts'],
          model: 'The case rested on weapons. Some doubted it. So the war stayed disputed.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GZ06',
          intro: 'Read this sentence, then answer the questions.',
          questions: [
            {
              id: 'gz4-s1',
              question: 'The writers argue that dangers now',
              options: ['come only from large armies', 'are limited to Europe', 'ended with the Cold War', 'cross national borders'],
              correctIndex: 3,
              rationale: 'Borders.',
            },
            {
              id: 'gz4-s2',
              question: 'The report was written after',
              options: ['the 2001 attacks', 'the Berlin airlift', 'the Cuban missile crisis', 'the Tet Offensive'],
              correctIndex: 0,
              rationale: 'After.',
            },
            {
              id: 'gz4-s3',
              question: 'A policy linked to this view was',
              options: ['a return to isolation', 'ending the army', 'new security agencies', 'closing all airports'],
              correctIndex: 2,
              rationale: 'Security.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GZ05',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the speaker’s claim.', model: 'The fight would continue and widen.' },
            { label: 'b', prompt: 'Briefly explain ONE military action.', model: 'Afghanistan or Iraq.' },
            { label: 'c', prompt: 'Briefly explain ONE effect at home.', model: 'New security laws.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which September 11 changed American policy.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much.' },
            { label: 'Context', hint: 'After the Cold War.' },
            { label: 'Abroad', hint: 'Two wars.' },
            { label: 'Home', hint: 'Security laws.' },
            { label: 'Complexity', hint: 'Weigh liberty.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['One morning of attacks reshaped national policy.[^gz4-1]', 'War and new security rules followed.[^gz4-1]'],
    keyEvents: [
      { date: '2001', title: 'Attacks', detail: 'Four planes.' },
      { date: '2001', title: 'War', detail: 'Afghanistan.' },
      { date: '2002', title: 'Security', detail: 'New department.' },
      { date: '2003', title: 'Iraq', detail: 'Invasion.' },
    ],
  },
  washington: {
    keyActors: ['George W. Bush'],
    strategicObjective: 'Stop the threat before it strikes.',
    underlyingAssumptions: ['The war is only beginning.[^GZ05]'],
    internalDebates: ['Where to strike.[^gz4-2]'],
    homeFrontConstraints: ['Doubts abroad.[^gz4-1]'],
  },
  hanoi: {
    keyActors: ['9/11 Commission'],
    strategicObjective: 'Reorganize for a new threat.',
    underlyingAssumptions: ['Dangers cross borders.[^GZ06]'],
    internalDebates: ['What to change.[^gz4-3]'],
    homeFrontConstraints: ['Agencies that did not share.[^gz4-1]'],
  },
  causalChain: {
    decision: { actor: 'Al-Qaeda', action: 'It attacked.', date: '2001' },
    assumption: { premise: 'Little would change.', blindSpot: 'Policy would shift.' },
    result: { immediate: 'Laws passed.', counterAction: 'War began.' },
    unintendedConsequence: 'Debate grew.',
    nextDecision: 'What happened to the economy?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What happened at home after 2001?', framing: 'Tax cuts, a storm and a deep recession.' },
  citations: ['GZ05', 'GZ06', 'gz4-1', 'gz4-2', 'gz4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
