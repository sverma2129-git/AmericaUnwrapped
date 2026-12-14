import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'reagan-morning-in-america',
  number: 4,
  timeframe: '1981–1987',
  leadImageId: 'reagan-mondale-call-1984',
  title: 'Morning in America',
  subtitle: 'A landslide, a drug war, a new immigration law and AIDS',
  summary:
    'In 1984 Reagan won 525 electoral votes, and his campaign called it morning in America. At home, his years brought the first woman on the Supreme Court, a war on drugs and a major immigration law. They also brought AIDS, and many people said the government answered too slowly.',
  isLandmark: false,
  layout: 'layered',
  sideLabels: ['The Reagan White House', 'Critics'],
  story: {
    objectives: {
      ah1: [
        'Explain why Reagan won the 1984 election by so much',
        'Describe the war on drugs and the 1986 immigration law',
        'Explain how AIDS became a national issue',
      ],
      apush: [
        'Explain the effects of conservative policies on American society (Topic 9.2)',
        'Explain the causes of new immigration policy after 1980 (Topic 9.5)',
        'Evaluate the purpose of a campaign message as a source (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'oconnor',
        imageId: 'oconnor-reagan-1981',
        kicker: 'September 1981',
        headline: 'A first for the Court',
        body: [
          'Early in his first term, Reagan named Sandra Day O’Connor to the Supreme Court. He had promised to name the first woman justice.[^r4-4] The Senate agreed. “After the hearings were completed, the full Senate voted to confirm O’Connor on September 21, 1981 by a vote of 99-0.”[^RG23]',
          'Reagan went on to name two more justices, Antonin Scalia and Anthony Kennedy, and 368 other federal judges, almost all of them white men. In 1987 the Senate rejected his choice of Robert Bork, a strong conservative, by a vote of 58 to 42.[^r4-5]',
        ],
        checkId: 'r4-q1',
      },
      {
        id: 'morning',
        imageId: 'reagan-mondale-call-1984',
        kicker: '1984',
        headline: 'The landslide',
        body: [
          'By 1984 the economy had recovered. Unemployment had fallen to 7.5 percent and inflation to 3.5 percent, and people had more money to spend. Congress had also passed a bipartisan plan to save Social Security, which slowly raised the retirement age from 65 to 67.[^r4-5]',
          'A Reagan ad showed towns waking up to a new day. It began, “It’s morning again in America.”[^RG17] The Democrat, Walter Mondale, had been Carter’s vice president. He chose Geraldine Ferraro as his running mate, the first woman on a major party’s ticket.[^r4-5] Reagan beat Mondale with 525 electoral votes to 13. Mondale won only Minnesota and the District of Columbia.[^r4-1]',
        ],
        visual: { kind: 'quote', citationId: 'RG17' },
        checkId: 'r4-q2',
      },
      {
        id: 'drugs',
        imageId: 'just-say-no-rally-1986',
        kicker: '1986',
        headline: 'Just say no',
        body: [
          'In September 1986 Reagan and First Lady Nancy Reagan spoke on television together. Nancy Reagan said, “There’s no moral middle ground.”[^RG19] The president said, “Drug abuse is a repudiation of everything America is.”[^RG20] Repudiation means rejection.',
          'Six weeks later, he signed the Anti-Drug Abuse Act.[^r4-3] It set tougher penalties for drug crimes.',
        ],
        checkId: 'r4-q3',
      },
      {
        id: 'immigration',
        imageId: 'irca-signing-1986',
        kicker: 'November 6, 1986',
        headline: 'A new immigration law',
        body: [
          'Reagan signed the Immigration Reform and Control Act. He called it “the most comprehensive reform of our immigration laws since 1952.”[^RG21]',
          'It did two things. Employers could now be punished for hiring workers without legal status. “The employer sanctions program is the keystone and major element.”[^RG22] It also let many people who had lived in the country for years apply to become legal.[^RG21] Nearly three million people gained legal status, but the law did not stop new unauthorized immigration.[^r4-5]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'r4-q4',
      },
      {
        id: 'aids',
        kicker: '1981–1987',
        headline: 'AIDS',
        body: [
          'In June 1981 doctors reported a rare pneumonia in five young men in Los Angeles. It was the first published report of what became known as AIDS.[^r4-2] At first most of its victims were gay men, and the government did little.[^r4-5]',
          'Gay Americans organized their own response. The writer Larry Kramer helped found the Gay Men’s Health Crisis, and in 1985 activists began the AIDS Memorial Quilt to honor the dead. Surgeon General C. Everett Koop called for more research money. By 1987 federal spending on AIDS research reached $500 million.[^r4-5]',
          'In May 1987 Reagan gave a speech on AIDS. He said, “And this calls for urgency, not panic. It calls for compassion, not blame.”[^RG18] That year he also set up a presidential commission on the disease.[^r4-5]',
        ],
        checkId: 'r4-q5',
      },
    ],
    debate: {
      question: 'Who did morning in America include?',
      agreed:
        'Reagan won 525 electoral votes in 1984.[^r4-1] People disagree about how widely the good times reached.',
      positions: [
        {
          label: 'Most Americans shared in it',
          claim: 'The country felt confident again, and voters rewarded the president with a huge win.',
          evidence: [
            'Reagan won every state but one.[^r4-1]',
            'The 1986 immigration law let many people apply for legal status.[^RG21]',
          ],
        },
        {
          label: 'Many were left out',
          claim: 'The sunny picture hid people who were suffering, including those with AIDS and those caught in the drug war.',
          evidence: [
            'Reagan’s major AIDS speech came in 1987, years after the first reports.[^r4-2][^RG18]',
            'The drug law put the weight on punishment.[^r4-3]',
          ],
        },
      ],
    },
    evidence: ['RG17', 'RG18', 'RG19', 'RG20', 'RG21', 'RG22', 'RG23'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Doctors report the first cases of AIDS', date: 'June 1981' },
            { label: 'The Senate confirms Sandra Day O’Connor', date: 'September 1981' },
            { label: 'Reagan wins reelection', date: 'November 1984' },
            { label: 'Reagan signs the immigration law', date: 'November 1986' },
            { label: 'Reagan gives a speech on AIDS', date: 'May 1987' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'In your own words, what did the 1986 immigration law do?',
          starters: ['The law', 'Employers', 'Many people already here'],
          checklist: ['Mentions employer penalties', 'Mentions legal status for some', 'Names the year'],
          model:
            'The law of 1986 changed immigration rules. Employers could be punished for hiring people without legal status. Many people already here could apply to become legal.',
        },
        {
          kind: 'explain',
          prompt: 'Why might an ad like Morning in America appeal to voters?',
          starters: ['The ad showed', 'After the 1970s', 'Voters might'],
          checklist: ['Describes the hopeful tone', 'Connects to the troubles of the 1970s'],
          model:
            'The ad showed ordinary towns starting a new day. After the 1970s, with inflation and the hostage crisis, many people wanted to feel hopeful. Voters might reward the president they linked with that feeling.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'RG22',
          intro: 'Read this sentence from Reagan’s statement on the 1986 immigration law, then answer the questions.',
          questions: [
            {
              id: 'r4-s1',
              question: 'Which part of the law does the speaker call most important?',
              options: [
                'Penalties for employers who hire unlawfully',
                'New limits on visas for students',
                'A wall along the whole southern border',
                'An end to all legal immigration',
              ],
              correctIndex: 0,
              rationale: 'Reagan called employer sanctions the keystone of the law.',
            },
            {
              id: 'r4-s2',
              question: 'The law’s other main change was to',
              options: [
                'restore the quotas of the 1920s',
                'ban immigration from Latin America',
                'let many people apply for legal status',
                'end citizenship for children born here',
              ],
              correctIndex: 2,
              rationale: 'Legalization was the other major part of the law.',
            },
            {
              id: 'r4-s3',
              question: 'Which earlier law most changed who could come to the United States?',
              options: [
                'The Homestead Act of 1862',
                'The Immigration Act of 1965',
                'The Taft-Hartley Act of 1947',
                'The GI Bill of 1944',
              ],
              correctIndex: 1,
              rationale: 'The 1965 law ended national origins quotas and changed where immigrants came from.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'RG18',
          intro: 'Answer (a), (b), and (c) using the excerpt from Reagan’s 1987 speech on AIDS.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the response the speaker asks for.', model: 'He asks for urgency and compassion instead of panic and blame.' },
            { label: 'b', prompt: 'Briefly explain ONE criticism of the government’s response.', model: 'Critics said the government acted too slowly while thousands of people died.' },
            { label: 'c', prompt: 'Briefly explain ONE other social issue Reagan addressed in the 1980s.', model: 'The war on drugs, with the 1986 Anti-Drug Abuse Act, or immigration reform.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which conservative ideas shaped social policy in the United States from 1981 to 1989.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much conservative ideas shaped policy.' },
            { label: 'Context', hint: 'The New Right of the 1970s and the 1960s social changes.' },
            { label: 'Evidence', hint: 'Drug laws, appointments to the courts, Reagan’s rhetoric.' },
            { label: 'Limits', hint: 'The immigration law’s legalization and bipartisan votes.' },
            { label: 'Complexity', hint: 'Compare promises with results.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Morning again',
    dateline: 'September 1984',
    location: 'On television across the country',
    quote: 'It’s morning again in America.',
    quoteCitationId: 'RG17',
    quoteSpeaker: 'Reagan-Bush ’84 campaign',
    quoteContext: 'The opening line of a campaign ad',
  },
  whatHappened: {
    narrative: [
      'Reagan named the first woman justice in 1981 and won reelection in a landslide in 1984.[^RG23][^r4-1]',
      'In 1986 he signed a drug law and an immigration law.[^r4-3][^RG21] AIDS spread through the decade.[^r4-2]',
    ],
    keyEvents: [
      { date: 'Jun 1981', title: 'First AIDS report', detail: 'Doctors describe a rare pneumonia in five young men.' },
      { date: 'Sep 21, 1981', title: 'O’Connor confirmed', detail: 'The Senate votes 99 to 0 for the first woman justice.' },
      { date: 'Nov 1984', title: 'Landslide', detail: 'Reagan wins 525 electoral votes.' },
      { date: 'Oct 27, 1986', title: 'Anti-Drug Abuse Act', detail: 'Reagan signs a tough drug law.' },
      { date: 'Nov 6, 1986', title: 'Immigration reform', detail: 'The law punishes unlawful hiring and offers legal status.' },
    ],
  },
  washington: {
    keyActors: ['Ronald Reagan', 'Nancy Reagan', 'Congress'],
    strategicObjective: 'Restore confidence and traditional values.',
    underlyingAssumptions: ['Drug use was a moral threat to the nation.[^RG20]', 'Employer penalties would slow unlawful immigration.[^RG22]'],
    internalDebates: ['How fast and how openly to speak about AIDS.[^RG18]'],
    homeFrontConstraints: ['Immigration reform needed support from both parties.[^RG21]'],
  },
  hanoi: {
    keyActors: ['AIDS activists', 'Opponents of the drug war', 'Immigrant families'],
    strategicObjective: 'Get help, fairness and attention for people left out.',
    underlyingAssumptions: ['Silence about AIDS cost lives.[^r4-2]'],
    internalDebates: ['Whether to work with the government or protest it.'],
    homeFrontConstraints: ['Prejudice made it harder to be heard.[^RG18]'],
  },
  causalChain: {
    decision: { actor: 'Reagan and Congress', action: 'They passed a tough drug law.', date: 'October 1986' },
    assumption: { premise: 'Harsh penalties would stop drug abuse.', blindSpot: 'Punishment would also fill prisons.' },
    result: { immediate: 'Penalties for many drug crimes rose.', counterAction: 'Critics called for more treatment.' },
    unintendedConsequence: 'Prison numbers grew in the years that followed.',
    nextDecision: 'Would the president’s popularity survive a secret scandal?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What was Iran-Contra?',
    framing: 'In late 1986, a secret came out about arms and money. Chapter 5 asks what the White House did and who paid for it.',
  },
  citations: [
    CITATION_REGISTRY['RG17'],
    CITATION_REGISTRY['RG18'],
    CITATION_REGISTRY['RG19'],
    CITATION_REGISTRY['RG20'],
    CITATION_REGISTRY['RG21'],
    CITATION_REGISTRY['RG22'],
    CITATION_REGISTRY['RG23'],
    CITATION_REGISTRY['r4-1'],
    CITATION_REGISTRY['r4-2'],
    CITATION_REGISTRY['r4-3'],
    CITATION_REGISTRY['r4-4'],
    CITATION_REGISTRY['r4-5'],
  ],
};

export default chapter;
