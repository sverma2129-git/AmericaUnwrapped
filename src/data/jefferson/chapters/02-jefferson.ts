import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jefferson-president',
  number: 2,
  timeframe: '1801–1805',
  leadImageId: 'jefferson-stuart',
  title: 'Jefferson takes power',
  subtitle: 'A new tone, a smaller government and a stronger Supreme Court',
  summary: 'Jefferson spoke of unity and cut taxes and the army. His fight with Federalist judges led to Marbury v. Madison. Chief Justice John Marshall claimed the power to judge laws. Jefferson spoke for ordinary voters, though he held people in slavery.',
  layout: 'layered',
  sideLabels: ['Jefferson’s party', 'The Federalists'],
  story: {
    objectives: {
      ah1: [
        'Explain what changed when Jefferson took office',
        'Explain the decision in Marbury v. Madison',
        'Weigh Jefferson’s ideals against his actions',
      ],
      apush: [
        'Explain causes and effects of policy under Jefferson (Topic 4.2)',
        'Explain how the Supreme Court gained power (Topic 4.8)',
        'Explain how political participation grew (Topic 4.7)',
      ],
    },
    beats: [
      {
        id: 'inaugural',
        kicker: 'March 1801',
        headline: 'One nation, two parties',
        body: [
          'Jefferson took office in 1801 after one of the bitterest campaigns in the nation’s history. Power passed from the Federalists to his Republicans without violence, something many people had doubted could happen.[^je2-1] The peaceful transfer set a precedent that a losing party would give up office.',
          'In his inaugural speech he said, “We are all Republicans, we are all Federalists.”[^JE03] He asked citizens to put the quarrel behind them and to respect the rights of those who had lost. The words did not mean he would keep Federalist policies. He believed most Americans shared republican principles, and he intended to govern by his own reading of them.',
        ],
        visual: { kind: 'quote', citationId: 'JE03' },
        checkId: 'je2-q1',
      },
      {
        id: 'cuts',
        kicker: 'First term',
        headline: 'Less government',
        body: [
          'Jefferson wanted a small national government that left farmers and families alone. He thought large budgets, standing armies and heavy debts led toward the kind of power Americans had rebelled against. He cut spending and held the army to three thousand men, and the navy was reduced too.[^je2-1]',
          'He also ended the federal taxes collected inside the country, including the hated tax on whiskey, and paid down the national debt.[^je2-1] Much of Hamilton’s system stayed in place, though. The government still collected tariffs, and the Bank of the United States kept operating. The change was real, but it was less complete than Jefferson’s language suggested.',
        ],
        checkId: 'je2-q2',
      },
      {
        id: 'judges',
        kicker: '1801',
        headline: 'The midnight judges',
        body: [
          'The Federalists had lost the presidency and Congress, but judges served for life. In his last weeks Adams appointed many Federalists to the courts. Republicans saw this as a way for the defeated party to hold on to power. When Jefferson took office, some of the official papers, called commissions, had not yet been delivered, and he held them back.[^je2-2]',
          'One man left waiting was William Marbury, who had been named a justice of the peace. He asked the Supreme Court to order Secretary of State James Madison to hand over his commission.[^je2-2] The case put the new Federalist chief justice, John Marshall, in a difficult position, since the administration might simply ignore an order.',
        ],
        checkId: 'je2-q3',
      },
      {
        id: 'marbury',
        kicker: '1803',
        headline: 'Marbury v. Madison',
        body: [
          'In 1803 Marshall found a way through. He said Marbury had a right to the post and deserved a legal remedy. However, the part of the Judiciary Act of 1789 that let Marbury come straight to the Supreme Court gave the Court a power the Constitution did not grant. That part of the law could not stand, so the Court could not order delivery.[^je2-2]',
          'Marshall wrote, “It is emphatically the province and duty of the judicial department to say what the law is.”[^JE04] Jefferson won the immediate dispute, and Marbury never got his commission. The larger victory went to the Court. It had claimed the power of judicial review, the authority to strike down a law that conflicts with the Constitution.[^je2-2]',
        ],
        visual: { kind: 'quote', citationId: 'JE04' },
        checkId: 'je2-q4',
      },
      {
        id: 'burr',
        kicker: '1804',
        headline: 'A deadly quarrel',
        body: [
          'Party anger could still turn violent. Aaron Burr, Jefferson’s first vice president, ran for governor of New York in 1804 and lost. He blamed Alexander Hamilton, who had long worked to discredit him. The two men met in a duel at Weehawken, New Jersey, and Burr shot Hamilton, who died of the wound.[^je2-2]',
          'The duel ended Burr’s standing as a national leader and removed the Federalists’ sharpest mind.[^je2-2] The party was already losing ground as more states widened voting and Jefferson remained popular. It kept support in New England, but it had no leader of Hamilton’s energy to rebuild it on a national scale.',
        ],
        checkId: 'je2-q5',
      },
      {
        id: 'people',
        kicker: 'Ideals and limits',
        headline: 'Whose revolution?',
        body: [
          'Jefferson later wrote that the election “was as real a revolution in the principles of our government as that of 76.”[^JE05] He meant that government would again answer to the people and stay within narrow limits. Over the following years more white men gained the vote, and by 1824 only three states still required property.[^je2-1]',
          'That wider freedom had clear boundaries. Jefferson spoke of liberty while he held people in slavery. A journalist, James Callender, charged that he had a sexual relationship with Sally Hemings, one of the people he enslaved, and DNA evidence later made the charge credible.[^je2-1] A judgment of this revolution has to include those it left out.',
        ],
        visual: { kind: 'quote', citationId: 'JE05' },
        checkId: 'je2-q6',
      },
    ],
    debate: {
      question: 'Was the election of 1800 really a revolution?',
      agreed: 'Power passed between parties, and policy changed.[^je2-1]',
      positions: [
        {
          label: 'Jefferson’s party',
          claim: 'The government moved toward ordinary voters.',
          evidence: ['Taxes and the army were cut.[^je2-1]', 'Property rules for voting faded.[^je2-1]'],
        },
        {
          label: 'The Federalists',
          claim: 'The structure of government stayed much the same.',
          evidence: ['Federalist judges kept their posts.[^je2-2]', 'Slavery went on.[^je2-1]'],
        },
      ],
    },
    evidence: ['JE03', 'JE04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Jefferson gives his first inaugural address', date: '1801' },
            { label: 'Marbury v. Madison is decided', date: '1803' },
            { label: 'Burr shoots Hamilton', date: '1804' },
            { label: 'Most states drop property rules', date: 'by 1824' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Marshall turn a small case into a large power?',
          starters: ['Marbury asked', 'Marshall ruled', 'In doing so'],
          checklist: ['Mentions the commission', 'Mentions judicial review'],
          model: 'Marbury asked the Court to give him his post. Marshall ruled that the law sending the case to the Court was unconstitutional. In doing so, he claimed the power to judge laws.',
        },
        {
          kind: 'explain',
          prompt: 'In what ways did Jefferson change the government?',
          starters: ['He cut', 'He also', 'However'],
          checklist: ['Mentions taxes or army', 'Mentions a limit'],
          model: 'He cut taxes, spending and the army. He also paid down debt. However, the courts and the Constitution stayed in place.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JE04',
          intro: 'Read this sentence from Marbury v. Madison, then answer the questions.',
          questions: [
            {
              id: 'je2-s1',
              question: 'The sentence claims a power for',
              options: ['judges', 'the president', 'state governors', 'voters'],
              correctIndex: 0,
              rationale: 'It names the judicial department.',
            },
            {
              id: 'je2-s2',
              question: 'This power is now called',
              options: ['a state’s nullification', 'impeachment', 'the veto', 'judicial review'],
              correctIndex: 3,
              rationale: 'Courts may judge whether laws fit the Constitution.',
            },
            {
              id: 'je2-s3',
              question: 'A historian would add that in the years after 1803',
              options: [
                'the Court struck down at least one federal law in every single year',
                'the Court rarely used this power against Congress',
                'Congress removed Marshall from the bench',
                'the states gave up their own courts',
              ],
              correctIndex: 1,
              rationale: 'The principle mattered more in the long run than in daily use.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JE03',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe Jefferson’s message.',
              model: 'He says the two parties share the same basic principles as Americans.',
            },
            {
              label: 'b',
              prompt: 'Briefly explain ONE cause of the bitterness he addresses.',
              model: 'The Sedition Act and the tied election of 1800 had deepened party anger.',
            },
            { label: 'c', prompt: 'Briefly explain ONE way party conflict continued.', model: 'The fight over judges led to Marbury v. Madison.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which Jefferson’s presidency changed the federal government from 1801 to 1809.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'State the size of the change.' },
            { label: 'Context', hint: 'A decade of Federalist rule.' },
            { label: 'Change', hint: 'Smaller budget and army, ended taxes.' },
            { label: 'Continuity', hint: 'Courts, the Constitution and slavery.' },
            { label: 'Complexity', hint: 'Show that the courts grew stronger.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Jefferson came in promising unity and a lighter government.[^je2-1]',
      'His quarrel with Federalist judges gave Marshall the chance to claim judicial review.[^je2-2]',
    ],
    keyEvents: [
      { date: '1801', title: 'Inaugural address', detail: 'Jefferson calls for unity.' },
      { date: '1803', title: 'Marbury v. Madison', detail: 'Judicial review is claimed.' },
      { date: '1804', title: 'Burr and Hamilton duel', detail: 'Hamilton is killed.' },
      { date: '1805', title: 'Second term', detail: 'Jefferson begins again.' },
    ],
  },
  washington: {
    keyActors: ['Thomas Jefferson', 'James Madison'],
    strategicObjective: 'Shrink the federal government and keep power near voters.',
    underlyingAssumptions: ['Federalist power in courts is a threat.[^je2-2]'],
    internalDebates: ['How far to challenge the judges.[^je2-2]'],
    homeFrontConstraints: ['Judges serve for life.[^je2-2]'],
  },
  hanoi: {
    keyActors: ['John Marshall', 'John Adams'],
    strategicObjective: 'Protect a strong national government and independent courts.',
    underlyingAssumptions: ['Courts must guard the Constitution.[^je2-3]'],
    internalDebates: ['How to avoid a direct clash with the president.[^je2-2]'],
    homeFrontConstraints: ['The Court could not enforce orders alone.[^je2-2]'],
  },
  causalChain: {
    decision: { actor: 'John Marshall', action: 'He ruled in Marbury v. Madison.', date: '1803' },
    assumption: { premise: 'Jefferson would ignore a direct order.', blindSpot: 'Judicial review would grow after him.' },
    result: { immediate: 'Marbury got no post.', counterAction: 'Jefferson disliked the ruling but had nothing to disobey.' },
    unintendedConsequence: 'The Court gained a lasting power.',
    nextDecision: 'Who would have the last word on the Constitution?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What would Jefferson do when a huge chance came in the West?',
    framing: 'A president who wanted limited powers would soon double the country.',
  },
  citations: ['JE03', 'JE04', 'JE05', 'je2-1', 'je2-2', 'je2-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
