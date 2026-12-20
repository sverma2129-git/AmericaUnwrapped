import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-missouri-monroe',
  number: 7,
  timeframe: '1819–1825',
  leadImageId: 'missouri-map',
  title: 'Missouri, Monroe and new parties',
  subtitle: 'Florida, a fight over slavery, a warning to Europe and a disputed election',
  summary: 'The United States gained Florida from Spain. Missouri’s bid for statehood split Congress over slavery, and a compromise drew a line. Monroe warned Europe to stay out of the Americas. A disputed election in 1824 broke the one party era.',
  layout: 'layered',
  sideLabels: ['Restrict slavery', 'Allow slavery'],
  story: {
    objectives: {
      ah1: ['Explain how Florida was acquired', 'Explain the Missouri Compromise', 'Analyze the Monroe Doctrine and the election of 1824'],
      apush: [
        'Explain the causes of sectional conflict (Topic 4.3)',
        'Explain American foreign policy (Topic 4.4)',
        'Explain how political parties changed (Topic 4.7)',
      ],
    },
    beats: [
      {
        id: 'florida',
        kicker: '1818–1819',
        headline: 'Florida from Spain',
        body: [
          'Spain still held Florida but could barely control it. Seminoles and Creeks raided across the border, and they took in people who had escaped slavery in the United States. In 1818 Andrew Jackson marched into Florida, seized Spanish posts and executed two British subjects.[^je7-1]',
          'Spain protested, and some Americans thought Jackson had exceeded his orders. Secretary of State John Quincy Adams instead used the episode to argue that Spain must either police the territory or give it up. In the Adams-Onís Treaty of 1819 Spain ceded Florida and agreed to a western boundary, and the United States dropped its claim to Texas.[^je7-1]',
        ],
        checkId: 'je7-q1',
      },
      {
        id: 'tallmadge',
        kicker: '1819',
        headline: 'Missouri asks to join',
        body: [
          'In 1819 Missouri, which had about ten thousand enslaved people, asked to become a state. James Tallmadge of New York proposed to bar the entry of more enslaved people and to provide that children born after admission “shall be free at the age of twenty-five years.”[^JE16]',
          'The plan would have ended slavery there gradually. It also raised the question of power, since a new slave state would upset the balance in the Senate, and the three-fifths rule already gave southern states extra seats in the House. Members divided by section, not by party. The amendment passed the House but failed in the Senate.[^je7-2]',
        ],
        visual: { kind: 'quote', citationId: 'JE16' },
        checkId: 'je7-q2',
      },
      {
        id: 'compromise',
        imageId: 'missouri-map',
        kicker: '1820',
        headline: 'A line on the map',
        body: [
          'The deadlock produced open talk of disunion. In 1820 Congress settled it with a bargain known as the Missouri Compromise. Missouri entered as a slave state and Maine, until then part of Massachusetts, entered as a free state. The number of free and slave states stayed equal.[^je7-2]',
          'Congress also drew a line at latitude 36 degrees 30 minutes across the rest of the Louisiana Purchase. North of it, apart from Missouri, slavery was barred; south of it, slavery was allowed.[^je7-2] The settlement held for more than three decades. It did not resolve whether slavery should expand. It divided the western land between the two sections and left the argument for later.',
        ],
        checkId: 'je7-q3',
      },
      {
        id: 'firebell',
        kicker: 'April 1820',
        headline: 'An old man’s alarm',
        body: [
          'Jefferson was living in retirement at Monticello when the crisis broke. In a letter to John Holmes he wrote that the news struck him “like a fire bell in the night.”[^JE17] He said he regarded it at once as a death knell for the union.',
          'His fear was specific. A geographic line that matched a moral and political division, once drawn in anger, would not be erased, and each new dispute would cut it deeper.[^je7-3] Jefferson was also a slaveholder who saw no easy way to end slavery. His alarm shows that a leader of the founding generation could see the danger to the union without having an answer to its cause.[^je7-3]',
        ],
        visual: { kind: 'quote', citationId: 'JE17' },
        checkId: 'je7-q4',
      },
      {
        id: 'monroe',
        kicker: '1823',
        headline: 'Keep out',
        body: [
          'James Monroe was president during these years, a period sometimes called the Era of Good Feelings because one-party rule followed the Federalist collapse.[^je7-4] Abroad, most of Spain’s American colonies had been breaking free. Americans worried that European monarchies might try to restore them.',
          'In 1823 Monroe told Congress that the Americas were no longer open to new European colonization and that European interference would be seen as unfriendly. He also said the United States would stay out of Europe’s wars.[^JE18] The country lacked the power to enforce this alone, and British naval interests helped. Later generations named the statement the Monroe Doctrine and gave it far more weight.[^je7-4]',
        ],
        visual: { kind: 'quote', citationId: 'JE18' },
        checkId: 'je7-q5',
      },
      {
        id: 'election',
        imageId: 'jq-adams',
        kicker: '1824',
        headline: 'The disputed election',
        body: [
          'With the Federalists gone, rivalry moved inside the Republican party. In 1824 four candidates remained in the presidential race: Andrew Jackson, John Quincy Adams, William Crawford and Henry Clay. All called themselves Republicans.[^je7-5] [^je7-6] Far more voters now took part, and most states chose electors by popular vote.',
          'Jackson won the most popular and electoral votes but no majority, so the House of Representatives had to choose. Clay, its Speaker, backed Adams, who won. Adams then made Clay secretary of state, and Jackson’s supporters called it a corrupt bargain.[^je7-6] No proof of a deal appeared, but the charge shaped the next four years and helped build a new party around Jackson.',
        ],
        checkId: 'je7-q6',
      },
    ],
    debate: {
      question: 'Did the Missouri Compromise solve the problem?',
      agreed: 'It kept peace by balancing the states.[^je7-2]',
      positions: [
        {
          label: 'Restrict slavery',
          claim: 'Congress should bar slavery from new states.',
          evidence: ['Tallmadge offered gradual freedom.[^je7-2]', 'The Northwest had already barred it.[^je7-2]'],
        },
        {
          label: 'Allow slavery',
          claim: 'Settlers should bring their property as they chose.',
          evidence: ['Missouri already held enslaved people.[^je7-2]', 'Balance in the Senate mattered.[^je7-2]'],
        },
      ],
    },
    evidence: ['JE17', 'JE18'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Spain cedes Florida', date: '1819' },
            { label: 'The Missouri Compromise passes', date: '1820' },
            { label: 'Monroe delivers his warning', date: '1823' },
            { label: 'The House chooses Adams', date: '1825' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the Missouri crisis reveal sectional division?',
          starters: ['The vote', 'Northern', 'This'],
          checklist: ['Mentions sections, not parties', 'Mentions slavery'],
          model: 'The vote split Congress by region, not party. Northern members mostly opposed slavery’s spread and southern members defended it. This showed a deep fault.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the election of 1824 change politics?',
          starters: ['No candidate', 'The House', 'As a result'],
          checklist: ['Mentions no majority', 'Mentions new parties'],
          model: 'No candidate had a majority. The House chose Adams. As a result, Jackson’s supporters organized against him.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE18',
          intro: 'Read this line from Monroe’s message, then answer the questions.',
          questions: [
            {
              id: 'je7-s1',
              question: 'The statement is aimed mainly at',
              options: ['Native nations', 'European powers', 'southern planters', 'New England merchants'],
              correctIndex: 1,
              rationale: 'It names European powers.',
            },
            {
              id: 'je7-s2',
              question: 'Which event prompted this warning?',
              options: [
                'The invasion of Canada by American forces during the war',
                'Latin American nations winning independence',
                'The Missouri statehood debate in Congress',
                'The founding of the Second Bank',
              ],
              correctIndex: 1,
              rationale: 'Europe might try to reclaim the new nations.',
            },
            {
              id: 'je7-s3',
              question: 'A historian would note that at the time',
              options: [
                'the United States already ruled every part of Latin America',
                'no European nation had any colony left',
                'Congress had voted to repeal the message',
                'the United States had limited power to enforce it',
              ],
              correctIndex: 3,
              rationale: 'Its force grew with later American strength.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE17',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Jefferson’s reaction.', model: 'He feels terror at a crisis that could break the union.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of the crisis.',
              model: 'Missouri sought to enter as a slave state and Tallmadge moved to limit slavery.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE result of the compromise.',
              model: 'Slavery was barred north of 36 degrees 30 minutes in the rest of the Louisiana lands.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which sectional conflict grew from 1819 to 1825.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much conflict grew.' },
            { label: 'Context', hint: 'National pride after 1815.' },
            { label: 'Change', hint: 'Missouri and a disputed election.' },
            { label: 'Continuity', hint: 'Compromise still worked.' },
            { label: 'Complexity', hint: 'Compare foreign unity with domestic division.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Florida arrived by treaty while Missouri split Congress over slavery.[^je7-1] [^je7-2]',
      'Monroe spoke for a confident nation abroad, and a disputed vote at home ended one party rule.[^je7-4] [^je7-6]',
    ],
    keyEvents: [
      { date: '1819', title: 'Florida and Tallmadge', detail: 'Spain cedes land as Missouri divides Congress.' },
      { date: '1820', title: 'Compromise', detail: 'A line is drawn.' },
      { date: '1823', title: 'Monroe Doctrine', detail: 'Europe is warned.' },
      { date: '1825', title: 'Adams chosen', detail: 'The House decides.' },
    ],
  },
  washington: {
    keyActors: ['James Tallmadge', 'Northern members'],
    strategicObjective: 'Keep slavery from spreading.',
    underlyingAssumptions: ['Congress can set terms for new states.[^je7-2]'],
    internalDebates: ['How fast freedom should come.[^je7-2]'],
    homeFrontConstraints: ['The Senate was balanced.[^je7-2]'],
  },
  hanoi: {
    keyActors: ['Southern members', 'Missouri slaveholders'],
    strategicObjective: 'Protect slaveholding in the new state.',
    underlyingAssumptions: ['Congress should not restrict property.[^je7-2]'],
    internalDebates: ['Whether to threaten to leave the union.[^je7-2]'],
    homeFrontConstraints: ['The House leaned north.[^je7-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It drew the line at 36 degrees 30 minutes.', date: '1820' },
    assumption: { premise: 'The line would settle the question for good.', blindSpot: 'New land would reopen the fight.' },
    result: { immediate: 'Missouri and Maine entered.', counterAction: 'Jefferson and others feared division.' },
    unintendedConsequence: 'The line became a fixed test in later fights.',
    nextDecision: 'What would happen when the nation gained more land?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who would lead the new politics?', framing: 'Jackson’s supporters had already begun to organize.' },
  citations: ['JE16', 'JE17', 'JE18', 'je7-1', 'je7-2', 'je7-3', 'je7-4', 'je7-5', 'je7-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
