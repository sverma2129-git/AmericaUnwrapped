import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'new-republic-election-1800',
  number: 7,
  timeframe: '1796–1801',
  leadImageId: 'congressional-pugilists',
  title: 'Crisis and the election of 1800',
  subtitle: 'War with France, the Sedition Act, Gabriel’s plot and a change of power',
  summary: 'John Adams faced a war at sea with France. Federalists passed the Alien and Sedition Acts and jailed critics. Jefferson and Madison said states could resist such laws. In 1800 Gabriel planned a rising against slavery. Jefferson won a bitter election, and power changed hands in peace.',
  layout: 'layered',
  sideLabels: ['Federalists', 'Republicans'],
  story: {
    objectives: {
      ah1: ['Explain the quarrel with France', 'Explain why the Sedition Act was controversial', 'Explain why the election of 1800 mattered'],
      apush: [
        'Explain how foreign conflict shaped domestic politics (Topic 3.10)',
        'Explain the debate over liberty and federal power (Topic 3.10)',
        'Explain continuity and change in ideas about liberty and slavery (Topic 3.13)',
      ],
    },
    beats: [
      {
        id: 'warning',
        kicker: '1796',
        headline: 'A warning about parties',
        body: [
          'In the same farewell, Washington warned against “the baneful effects of the spirit of party.”[^NR20] He feared that loyalty to a party would divide the country by region and open the door to foreign influence.',
          'The warning came too late to stop the contest already under way. In 1796 the two parties competed for the presidency for the first time. John Adams, the Federalist, defeated Thomas Jefferson by only three electoral votes. Under the rules then in force, the second-place finisher became vice president, so Adams served with the leader of the opposing side.[^nr7-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR20' },
        checkId: 'nr7-q1',
      },
      {
        id: 'france',
        kicker: '1797–1798',
        headline: 'Trouble with France',
        body: [
          'Adams inherited a crisis with France. The French government regarded Jay’s Treaty as a tilt toward Britain and began seizing American ships.[^nr7-2][^nr7-1] Adams sent envoys to settle the quarrel. French agents, identified in the published reports only as X, Y and Z, demanded a loan and a large bribe before talks could begin.[^nr7-1]',
          'When Adams released the reports, public opinion swung sharply against France, and the Federalists gained popularity.[^nr7-2] Congress enlarged the navy, and the two nations fought at sea without a formal declaration of war. This conflict is known as the Quasi-War. Adams resisted pressure from within his own party for full war.[^nr7-1]',
        ],
        checkId: 'nr7-q2',
      },
      {
        id: 'sedition',
        kicker: '1798',
        headline: 'Alien and Sedition Acts',
        body: [
          'In the war fever of 1798, the Federalist Congress passed the Alien and Sedition Acts. The alien laws allowed the president to deport foreigners judged dangerous, and they were aimed largely at French arrivals and others thought likely to support the Republicans.[^nr7-1]',
          'The Sedition Act went further by making it a crime to publish “false, scandalous and malicious writing” against the government.[^NR21] Twenty-five men, all Republicans, were indicted, and ten were convicted. One was Congressman Matthew Lyon of Vermont, who also ran a newspaper. To Republicans the law showed that Federalists would use national power to silence opponents, despite the First Amendment.[^nr7-1]',
        ],
        visual: { kind: 'quote', citationId: 'NR21' },
        checkId: 'nr7-q3',
      },
      {
        id: 'resolutions',
        kicker: '1798–1799',
        headline: 'States answer back',
        body: [
          'With Federalists in control of Congress and the courts, Jefferson and Madison turned to the states. Each secretly drafted a set of resolutions, one passed by Kentucky and the other by Virginia.[^nr7-2] Virginia declared that states “have the right, and are in duty bound, to interpose” against dangerous and unconstitutional acts.[^NR22]',
          'Kentucky used stronger language, calling “a nullification” by the states “the rightful remedy” when the national government exceeded its powers.[^NR23] Most other states rejected the resolutions.[^nr7-1] The idea did not die, however. Later generations revived the claim that a state could judge federal laws for itself, most seriously in the disputes that led toward the Civil War.[^nr7-2]',
        ],
        visual: { kind: 'quote', citationId: 'NR23' },
        checkId: 'nr7-q4',
      },
      {
        id: 'gabriel',
        kicker: '1800',
        headline: 'Gabriel’s plot',
        body: [
          'Arguments about liberty did not stay within the circle of voters. In 1800 an enslaved blacksmith named Gabriel organized a plan to march on Richmond and force an end to slavery in Virginia. He recruited among enslaved workers who could move about the countryside and city.[^nr7-3]',
          'On the appointed day a severe storm delayed the gathering, and two enslaved men revealed the plot. Gabriel and twenty-five others were hanged. White Virginians linked the plan to the successful revolt in Haiti and to the political talk of the 1790s. The state responded with tighter limits on the movement of enslaved people and on free Black residents.[^nr7-3]',
        ],
        checkId: 'nr7-q5',
      },
      {
        id: 'election',
        kicker: '1800–1801',
        headline: 'Power changes hands',
        body: [
          'The election of 1800 was bitter. Federalists were split, and Hamilton even attacked Adams in print. Jefferson won more electoral votes than Adams, but he tied with his own running mate, Aaron Burr. The decision went to the House of Representatives, which chose Jefferson only on the thirty-sixth ballot.[^nr7-2] The Twelfth Amendment later provided separate votes for president and vice president.',
          'Adams left office peacefully. For the first time, power passed from one party to its opponent without violence, which is why Jefferson’s supporters spoke of a revolution of 1800.[^nr7-2] In his first address Jefferson tried to calm the quarrel, saying, “We are all Republicans, we are all Federalists.”[^NR24]',
        ],
        visual: { kind: 'quote', citationId: 'NR24' },
        checkId: 'nr7-q6',
      },
    ],
    debate: {
      question: 'Was the Sedition Act a fair defense of the nation?',
      agreed: 'The United States was in an undeclared war with France.[^nr7-1]',
      positions: [
        {
          label: 'Federalists',
          claim: 'A government may punish lies meant to weaken it.',
          evidence: ['The law applied to false and malicious writing.[^NR21]', 'French agents seemed a real danger.[^nr7-2]'],
        },
        {
          label: 'Republicans',
          claim: 'The law was used to silence the opposition.',
          evidence: ['All those indicted were Republicans.[^nr7-1]', 'States could stand against such acts.[^NR22]'],
        },
      ],
    },
    evidence: ['NR21', 'NR23'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Adams wins the presidency', date: '1796' },
            { label: 'Congress passes the Sedition Act', date: '1798' },
            { label: 'Gabriel’s plot is revealed', date: 'August 1800' },
            { label: 'Jefferson takes office', date: 'March 1801' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did foreign conflict lead to limits on speech?',
          starters: ['The Quasi-War', 'Federalists feared', 'So they'],
          checklist: ['Mentions France', 'Mentions critics or foreigners'],
          model: 'The Quasi-War raised fear of French influence. Federalists feared that foreigners and hostile writers would weaken the nation. So they passed laws against both.',
        },
        {
          kind: 'explain',
          prompt: 'How did the transfer of power in 1801 set a precedent?',
          starters: ['For the first time', 'Adams', 'This showed'],
          checklist: ['Mentions two parties', 'Mentions peaceful transfer'],
          model: 'For the first time power moved from one party to its rival. Adams accepted the result and left. This showed that elections could settle deep quarrels without force.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'NR23',
          intro: 'Read this line from the Kentucky Resolution of 1799, then answer the questions.',
          questions: [
            {
              id: 'nr7-s1',
              question: 'The resolution was written mainly to oppose',
              options: ['the Northwest Ordinance', 'the Alien and Sedition Acts', 'the tax on imported tea', 'the signing of the Treaty of Greenville'],
              correctIndex: 1,
              rationale: 'Kentucky called those laws violations of the Constitution.',
            },
            {
              id: 'nr7-s2',
              question: 'Its view of the union is closest to that of',
              options: [
                'those who held that Congress defines its own power',
                'those who held that the states formed a compact',
                'those who wanted to abolish the state governments',
                'those who wished to restore royal authority',
              ],
              correctIndex: 1,
              rationale: 'It treats sovereign states as judges of the compact.',
            },
            {
              id: 'nr7-s3',
              question: 'A later effect of the idea of nullification was that',
              options: [
                'the Supreme Court soon adopted it as the settled law of the land',
                'Congress never again passed a disputed law',
                'all later presidents refused to enforce tariffs',
                'states revived it in other fights with federal power',
              ],
              correctIndex: 3,
              rationale: 'The claim returned in later disputes between states and the nation.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'NR21',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what the law forbade.', model: 'It forbade false and malicious writing against the government.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason Federalists passed it.',
              model: 'They feared French influence during the undeclared war.',
            },
            { label: 'c', prompt: 'Briefly explain ONE response by opponents.', model: 'Virginia and Kentucky passed resolutions against the laws.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the election of 1800 marked a turning point in American politics.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say what turned and what did not.' },
            { label: 'Context', hint: 'A decade of party conflict.' },
            { label: 'Change', hint: 'A peaceful transfer between parties.' },
            { label: 'Continuity', hint: 'The government, the bank and slavery remained.' },
            { label: 'Complexity', hint: 'Note Gabriel and who had no vote.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'War with France led Federalists to punish critics, and Republicans answered with state resolutions.[^nr7-1][^nr7-2]',
      'Gabriel’s plot showed the limits of liberty, while Jefferson’s election showed that power could change hands peacefully.[^nr7-3][^nr7-2]',
    ],
    keyEvents: [
      { date: '1797', title: 'XYZ affair', detail: 'A demand for a bribe angers Americans.' },
      { date: '1798', title: 'Alien and Sedition Acts', detail: 'Federalists target foreigners and critics.' },
      { date: '1800', title: 'Gabriel’s plot', detail: 'A planned rising is betrayed.' },
      { date: '1801', title: 'Jefferson takes office', detail: 'Power passes between parties.' },
    ],
  },
  washington: {
    keyActors: ['John Adams', 'Federalists in Congress'],
    strategicObjective: 'Defend the nation against France and its friends.',
    underlyingAssumptions: ['Attacks on the government endangered the country.[^nr7-2]'],
    internalDebates: ['Whether to seek full war with France.[^nr7-1]'],
    homeFrontConstraints: ['Harsh laws cost the party support.[^nr7-2]'],
  },
  hanoi: {
    keyActors: ['Thomas Jefferson', 'James Madison', 'Republican printers'],
    strategicObjective: 'Defeat the Federalists and protect free expression.',
    underlyingAssumptions: ['The government’s powers were strictly limited.[^nr7-2]'],
    internalDebates: ['How far states could go in resisting.[^NR23]'],
    homeFrontConstraints: ['Critics risked prosecution.[^nr7-1]'],
  },
  causalChain: {
    decision: { actor: 'The Federalist Congress', action: 'It passed the Alien and Sedition Acts.', date: '1798' },
    assumption: { premise: 'Punishing critics would protect the nation.', blindSpot: 'Many voters saw an attack on liberty.' },
    result: { immediate: 'Republican printers were prosecuted.', counterAction: 'Virginia and Kentucky protested.' },
    unintendedConsequence: 'The laws helped unite the opposition that defeated Adams.',
    nextDecision: 'What would Republicans do with power?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How would Jefferson govern?',
    framing: 'The next unit follows a party that had opposed federal power as it took charge of it.',
  },
  citations: ['NR20', 'NR21', 'NR22', 'NR23', 'NR24', 'nr7-1', 'nr7-2', 'nr7-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
