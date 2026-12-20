import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-removal',
  number: 4,
  timeframe: '1830–1839',
  leadImageId: 'removal-map',
  title: 'the policy of Indian removal',
  subtitle: 'A law to move Native nations west, a court ruling for the Cherokee and the Trail of Tears',
  summary: 'Jackson pushed to move southern Native nations west. Congress passed the Removal Act in 1830. The Supreme Court upheld Cherokee rights, but it did not stop removal. Thousands of Cherokee died on the march.',
  layout: 'layered',
  sideLabels: ['Removal', 'Treaty rights'],
  story: {
    objectives: {
      ah1: ['Explain why Georgia wanted Cherokee land', 'Explain the Court cases', 'Describe the results of removal'],
      apush: [
        'Explain how government policy affected Native nations (Topic 4.8)',
        'Explain how Native nations resisted (Topic 4.8)',
        'Explain limits of judicial power (Topic 4.8)',
      ],
    },
    beats: [
      {
        id: 'land',
        kicker: 'Georgia',
        headline: 'Why the land was wanted',
        body: [
          'By 1830 the large nations of the Southeast held land that white settlers wanted for farming, especially for cotton. In Georgia the pressure fell heavily on the Cherokee, and it grew sharply after gold was found on their territory.[^ja4-1]',
          'The Cherokee had adopted much that white Americans said they valued. Many farmed and owned property, some held enslaved people, and the nation had a written form of its language and a newspaper, the Cherokee Phoenix.[^ja4-1] None of this protected them. Their success as a settled, self-governing people made it harder to move them, and Georgia treated that as a problem.',
        ],
        checkId: 'ja4-q1',
      },
      {
        id: 'act',
        kicker: '1830',
        headline: 'The Removal Act',
        body: [
          'Jackson had fought Native nations as a general, and he made removal a priority. In 1830 Congress passed the Indian Removal Act, which allowed the president to exchange land west of the Mississippi for Native homelands in the East. It was aimed especially at the Creek, Choctaw, Chickasaw, Seminole and Cherokee.[^ja4-1]',
          'Supporters called the policy generous and said it would protect Native people from conflict with settlers. Jackson told Congress that removal was “approaching to a happy consummation.”[^JA07] The act spoke of exchange and consent. In practice officials used pressure, broken promises and the refusal to stop state abuses to obtain that consent.',
        ],
        visual: { kind: 'quote', citationId: 'JA07' },
        checkId: 'ja4-q2',
      },
      {
        id: 'court',
        kicker: '1831–1832',
        headline: 'In court',
        body: [
          'The Cherokee chose to fight in court as well as in politics. In Cherokee Nation v. Georgia, the Supreme Court held that they were not a foreign nation and so could not bring their suit in that way.[^ja4-1]',
          'A second case followed when Georgia jailed Samuel Worcester, a missionary living among them. In Worcester v. Georgia in 1832, Chief Justice John Marshall ruled that the Cherokee were a distinct community with its own territory, “in which the laws of Georgia can have no force.”[^JA08] [^ja4-4] It was a clear victory on paper. Georgia ignored the spirit of the ruling, and Jackson did nothing to enforce it.',
        ],
        visual: { kind: 'quote', citationId: 'JA08' },
        checkId: 'ja4-q3',
      },
      {
        id: 'treaty',
        imageId: 'john-ross',
        kicker: '1836',
        headline: 'A disputed treaty',
        body: [
          'Federal officials then found Cherokees willing to sign. A small group, believing removal could not be stopped, agreed to a treaty that traded the eastern lands for territory in the West. It did not represent the Cherokee government or most of the people.[^ja4-2]',
          'Cherokee leaders called the treaty “fraudulent, false upon its face.”[^JA09] Their principal chief, John Ross, led those who refused to leave and gathered petitions showing that most Cherokee had never agreed. The Senate nevertheless approved the treaty, and the government treated it as binding on the whole nation.[^ja4-2] [^ja4-5]',
        ],
        visual: { kind: 'quote', citationId: 'JA09' },
        checkId: 'ja4-q4',
      },
      {
        id: 'tears',
        kicker: '1838',
        headline: 'The Trail of Tears',
        body: [
          'In 1838, after the deadline passed, President Van Buren sent the army to force the Cherokee out. Soldiers held families in camps before moving them west.[^ja4-2]',
          'About sixteen thousand began the journey, and only about ten thousand completed it. Disease, hunger, exposure and exhaustion took many lives in the camps and along the way. The route and the ordeal came to be known as the Trail of Tears.[^ja4-2] The removal had the support of much of the voting public, which shows that majority rule offered no protection to people who had no vote.',
        ],
        checkId: 'ja4-q5',
      },
      {
        id: 'others',
        kicker: 'Beyond the Cherokee',
        headline: 'Many nations',
        body: [
          'The Cherokee story was part of a larger one. The Choctaw, Creek and Chickasaw were also moved west, often under treaties made under heavy pressure. Some nations resisted by force, as the Seminole did in a long and costly war in Florida, and the Sauk and Fox did under Black Hawk in Illinois.[^ja4-2] [^ja4-1]',
          'In all, more than sixty thousand Native people were forced west before the Civil War.[^ja4-2] Removal opened millions of acres to white farmers and to cotton grown by enslaved workers. The promise that the new western lands would remain Native property forever did not last, as settlement soon followed them there.',
        ],
        checkId: 'ja4-q6',
      },
    ],
    debate: {
      question: 'Could the Court protect the Cherokee?',
      agreed: 'The Court ruled for them in 1832.[^ja4-4]',
      positions: [
        {
          label: 'Removal',
          claim: 'Jackson and Georgia said the land should pass to settlers.',
          evidence: ['Jackson called removal nearly complete.[^ja4-3]', 'Congress passed a law for it.[^ja4-1]'],
        },
        {
          label: 'Treaty rights',
          claim: 'Treaties and the Court upheld Cherokee rule of their land.',
          evidence: ['Worcester denied Georgia’s authority.[^ja4-4]', 'Most Cherokee never agreed.[^ja4-5]'],
        },
      ],
    },
    evidence: ['JA08', 'JA09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Congress passes the Removal Act', date: '1830' },
            { label: 'The Court decides Worcester v. Georgia', date: '1832' },
            { label: 'Cherokee delegates petition against the treaty', date: '1836' },
            { label: 'The army forces the Cherokee west', date: '1838' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Court ruling not stop removal?',
          starters: ['The Court', 'Jackson and Georgia', 'So'],
          checklist: ['Mentions ruling', 'Mentions enforcement or treaty'],
          model: 'The Court ruled for the Cherokee. The president and the state did not enforce it in their favor. So pressure continued and a disputed treaty led to removal.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Cherokee resist?',
          starters: ['They used', 'They sent', 'However'],
          checklist: ['Mentions courts', 'Mentions petitions'],
          model: 'They used the courts and won a ruling. They sent petitions. However, the government forced them west.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA09',
          intro: 'Read this part of the petition, then answer the questions.',
          questions: [
            {
              id: 'ja4-s1',
              question: 'The writers are attacking',
              options: ['a high tariff on imported cotton goods', 'a new national bank', 'a ban on their newspaper', 'a treaty they never agreed to'],
              correctIndex: 3,
              rationale: 'The treaty is called fraudulent.',
            },
            {
              id: 'ja4-s2',
              question: 'Which earlier effort did the Cherokee make?',
              options: [
                'They brought a case to the Supreme Court',
                'They formally declared war on the United States',
                'They moved west of their own accord',
                'They asked Britain to invade Georgia',
              ],
              correctIndex: 0,
              rationale: 'They used legal means first.',
            },
            {
              id: 'ja4-s3',
              question: 'A historian would treat the petition as',
              options: [
                'proof that no one had signed any treaty',
                'the official view of the Jackson government on removal',
                'evidence of Cherokee objections and argument',
                'a neutral report from an outside judge',
              ],
              correctIndex: 2,
              rationale: 'It presents the Cherokee position.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA07',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe how Jackson presents removal.',
              model: 'He presents it as a helpful policy that is nearly complete.',
            },
            { label: 'b', prompt: 'Briefly explain ONE response from the Cherokee.', model: 'They went to court and petitioned against removal.' },
            { label: 'c', prompt: 'Briefly explain ONE consequence of the policy.', model: 'Thousands died on the forced march west.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which removal reflected a change in American policy toward Native nations.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say what changed and what had long continued.' },
            { label: 'Context', hint: 'Treaties and settler demand for land.' },
            { label: 'Change', hint: 'A law to move whole nations.' },
            { label: 'Continuity', hint: 'Long pressure on Native land.' },
            { label: 'Complexity', hint: 'Include Native resistance and court rulings.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'A law and a demand for land drove Native nations west.[^ja4-1]',
      'Courts and petitions could not stop a government set on removal.[^ja4-2] [^ja4-4]',
    ],
    keyEvents: [
      { date: '1830', title: 'Removal Act', detail: 'Congress passes it.' },
      { date: '1832', title: 'Worcester', detail: 'The Court backs the Cherokee.' },
      { date: '1836', title: 'Petition', detail: 'Cherokee protest.' },
      { date: '1838', title: 'Trail of Tears', detail: 'Forced march west.' },
    ],
  },
  washington: {
    keyActors: ['Andrew Jackson', 'Georgia officials'],
    strategicObjective: 'Open the land to white settlement.',
    underlyingAssumptions: ['Native nations cannot stay inside states.[^ja4-1]'],
    internalDebates: ['How to pay for moving them.[^ja4-3]'],
    homeFrontConstraints: ['Treaties promised protection.[^ja4-1]'],
  },
  hanoi: {
    keyActors: ['Cherokee leaders', 'Samuel Worcester'],
    strategicObjective: 'Keep the homeland under treaty rights.',
    underlyingAssumptions: ['The nation governs its own land.[^ja4-4]'],
    internalDebates: ['Whether any terms could be fair.[^ja4-5]'],
    homeFrontConstraints: ['The army was far stronger.[^ja4-2]'],
  },
  causalChain: {
    decision: { actor: 'Jackson’s government', action: 'It pressed for a removal treaty.', date: '1830s' },
    assumption: { premise: 'Removal would protect everyone.', blindSpot: 'Thousands would die.' },
    result: { immediate: 'A small group signed.', counterAction: 'Cherokee leaders petitioned.' },
    unintendedConsequence: 'The army removed the nation.',
    nextDecision: 'What did the nation owe to earlier treaties?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What was Jackson’s next great fight?', framing: 'A powerful bank stood in his way.' },
  citations: ['JA07', 'JA08', 'JA09', 'ja4-1', 'ja4-2', 'ja4-3', 'ja4-4', 'ja4-5'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
