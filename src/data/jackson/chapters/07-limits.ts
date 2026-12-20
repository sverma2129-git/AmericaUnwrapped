import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'jackson-limits',
  number: 7,
  timeframe: '1834–1842',
  leadImageId: 'forten-portrait',
  title: 'The limits of democracy',
  subtitle: 'Black voters stripped of rights, a warning about majorities and a revolt in Rhode Island',
  summary: 'As more white men voted, many Black men lost the vote. Black Philadelphians protested in 1838. A French visitor warned that majorities could crush minorities. Rhode Island reformers took up arms.',
  layout: 'layered',
  sideLabels: ['Majority rule', 'Minority rights'],
  story: {
    objectives: {
      ah1: ['Explain how race limited voting', 'Explain the tyranny of the majority', 'Describe the Rhode Island struggle'],
      apush: [
        'Explain limits on democracy (Topic 4.8)',
        'Explain how African Americans responded (Topic 4.12)',
        'Explain debates over democracy (Topic 4.8)',
      ],
    },
    beats: [
      {
        id: 'race',
        kicker: '1830s',
        headline: 'Race becomes the test',
        body: [
          'The same years that widened voting for white men often narrowed it for others. As states dropped property rules and northern states finished ending slavery, many passed laws that made race, not property, the test for voting. Free Black men lost rights that some had exercised for decades.[^ja7-3]',
          'Pennsylvania made the change in 1838, when a convention revising the state constitution limited the vote to white men.[^ja7-1] The timing matters for judging the era. These restrictions were not leftovers from an older time. They were new rules, adopted by democratic majorities as part of the same wave of reform.',
        ],
        checkId: 'ja7-q1',
      },
      {
        id: 'appeal',
        imageId: 'forten-portrait',
        kicker: '1838',
        headline: 'An appeal from Philadelphia',
        body: [
          'Black citizens in Philadelphia objected in writing. In an appeal to the public they pointed out that men of color had voted in the state for forty seven years, and they asked why that right should now be taken away.[^ja7-1]',
          'They wrote, “We love our native country, much as it has wronged us.”[^JA14] To answer the claim that they were unfit, they listed their churches, schools, charitable societies and the taxes they paid.[^ja7-1] Their argument used the principles the country claimed to honor. The voters approved the new constitution anyway.',
        ],
        visual: { kind: 'quote', citationId: 'JA14' },
        checkId: 'ja7-q2',
      },
      {
        id: 'tocqueville',
        imageId: 'tocqueville',
        kicker: '1835',
        headline: 'A visitor’s warning',
        body: [
          'A French visitor, Alexis de Tocqueville, toured the country in the early 1830s and later published Democracy in America. He was struck by the equality he saw among white Americans and by their habit of forming associations.[^ja7-2]',
          'He also warned of a danger he called the tyranny of the majority. If the same majority controlled the legislature, the executive, the juries and public opinion, a wronged person or group would have nowhere to turn.[^JA15] [^ja7-2] His concern was not that the people ruled, but that nothing might restrain them when they ruled unjustly.',
        ],
        visual: { kind: 'quote', citationId: 'JA15' },
        checkId: 'ja7-q3',
      },
      {
        id: 'minorities',
        kicker: 'Who paid',
        headline: 'Those outside the majority',
        body: [
          'Tocqueville’s warning fit the groups most exposed in this period. Native people and Black people had little or no vote and could not defend themselves at the ballot box. Those in power could act against them and still claim to carry out the popular will.[^ja7-2]',
          'Removal showed this in the Southeast, where even a Supreme Court ruling did not stop a popular policy. The loss of voting rights showed it in the North.[^ja7-2] [^ja7-3] These cases raise a lasting question about democracy, whether majority rule alone is enough, or whether it also needs protections that a majority cannot remove.',
        ],
        checkId: 'ja7-q4',
      },
      {
        id: 'rhode',
        kicker: 'Rhode Island',
        headline: 'A state that resisted',
        body: [
          'Rhode Island offers a different case, in which white men were the excluded. The state still operated under its old colonial charter and kept a land requirement, so many factory workers could not vote. Reformers protested in 1834 without success.[^ja7-4]',
          'Years later they held their own convention, wrote a new constitution and chose a rival government headed by Thomas Dorr. Some took up arms. The uprising, known as the Dorr Rebellion, was put down, but the state soon loosened its voting rules.[^ja7-4] It showed that even for white men the wider democracy had to be fought for.',
        ],
        checkId: 'ja7-q5',
      },
      {
        id: 'legacy',
        kicker: 'Looking ahead',
        headline: 'An unfinished promise',
        body: [
          'By 1840 American politics was far more open to white men than it had been a generation earlier. Parties competed for them, campaigns entertained them and officials claimed to serve them. The same system remained closed, or had newly closed, to most others.[^ja7-3]',
          'Both halves of that record matter. The language of equality and the habits of organizing did not stay with those who first used them. Later movements, including abolitionists, women’s rights reformers and Black citizens seeking the vote, took up these gaps and turned democratic claims against the limits of this era.[^ja7-1]',
        ],
        checkId: 'ja7-q6',
      },
    ],
    debate: {
      question: 'Was the new democracy good for minorities?',
      agreed: 'It widened politics while shutting others out.[^ja7-2] [^ja7-3]',
      positions: [
        {
          label: 'Majority rule',
          claim: 'Letting more voters decide is fairer.',
          evidence: ['Property rules fell.[^ja7-4]', 'More white men gained a voice.[^ja7-3]'],
        },
        {
          label: 'Minority rights',
          claim: 'Majorities can take rights away.',
          evidence: ['Black Pennsylvanians lost the vote.[^ja7-1]', 'Tocqueville warned of tyranny.[^ja7-2]'],
        },
      ],
    },
    evidence: ['JA14', 'JA15'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Rhode Islanders protest', date: '1834' },
            { label: 'Tocqueville publishes on democracy', date: '1835' },
            { label: 'Pennsylvania strips Black voting rights', date: '1838' },
            { label: 'Black Philadelphians appeal', date: '1838' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did expanding democracy hurt some groups?',
          starters: ['As property', 'States', 'So'],
          checklist: ['Mentions race', 'Mentions majority power'],
          model: 'As property rules fell, voting turned on race. States used majority votes to exclude. So some groups lost rights.',
        },
        {
          kind: 'explain',
          prompt: 'What did Tocqueville mean by tyranny of the majority?',
          starters: ['He meant', 'If the', 'This'],
          checklist: ['Mentions majority control', 'Mentions no appeal'],
          model: 'He meant the majority could control every part of government. If it wronged a person, that person had no appeal. This threatened liberty.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'JA15',
          intro: 'Read this excerpt, then answer the questions.',
          questions: [
            {
              id: 'ja7-s1',
              question: 'The author is worried about',
              options: ['the power of a king', 'the power of the majority', 'the weakness of the states', 'the cost of canals'],
              correctIndex: 1,
              rationale: 'Public opinion and legislature follow the majority.',
            },
            {
              id: 'ja7-s2',
              question: 'Which event fits the concern?',
              options: [
                'A Supreme Court ruling in favor of the Cherokee Nation',
                'Black men losing the vote by majority decision',
                'A president vetoing a bank charter',
                'A state lowering its tariff',
              ],
              correctIndex: 1,
              rationale: 'A majority removed rights.',
            },
            {
              id: 'ja7-s3',
              question: 'A defender of majority rule might answer that',
              options: ['only a few should ever vote', 'judges alone should decide every question', 'parties should be banned', 'ordinary people can govern themselves'],
              correctIndex: 3,
              rationale: 'Reformers argued for this.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'JA14',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the writers’ attitude.', model: 'They love their country yet say it has wronged them.' },
            { label: 'b', prompt: 'Briefly explain ONE action that prompted the appeal.', model: 'Pennsylvania’s convention took away their vote.' },
            { label: 'c', prompt: 'Briefly explain ONE other group excluded from the era’s democracy.', model: 'Women and Native people had no vote.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the democracy of the Jackson era was inclusive.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Say who was included and who was not.' },
            { label: 'Context', hint: 'Falling property rules.' },
            { label: 'Included', hint: 'White men gain a voice.' },
            { label: 'Excluded', hint: 'Black, Native and women.' },
            { label: 'Complexity', hint: 'Show that exclusion grew as inclusion grew.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The new democracy opened and closed doors at once.[^ja7-3]',
      'Black citizens, reformers and visitors pointed out what was missing.[^ja7-1] [^ja7-2]',
    ],
    keyEvents: [
      { date: '1834', title: 'Rhode Island protest', detail: 'Reformers demand the vote.' },
      { date: '1835', title: 'Democracy in America', detail: 'Tocqueville warns.' },
      { date: '1838', title: 'Pennsylvania', detail: 'Black men lose the vote.' },
      { date: '1838', title: 'Appeal', detail: 'Black Philadelphians protest.' },
    ],
  },
  washington: {
    keyActors: ['White reformers', 'Jacksonian voters'],
    strategicObjective: 'Give power to the majority of white men.',
    underlyingAssumptions: ['The majority can govern.[^ja7-4]'],
    internalDebates: ['Whom to include.[^ja7-3]'],
    homeFrontConstraints: ['Old rules resisted change.[^ja7-4]'],
  },
  hanoi: {
    keyActors: ['Black Philadelphians', 'Alexis de Tocqueville'],
    strategicObjective: 'Protect rights against majorities.',
    underlyingAssumptions: ['Rights should not depend on race.[^ja7-1]'],
    internalDebates: ['How to protect the few.[^ja7-2]'],
    homeFrontConstraints: ['They had little political power.[^ja7-1]'],
  },
  causalChain: {
    decision: { actor: 'Pennsylvania’s convention', action: 'It limited voting to white men.', date: '1838' },
    assumption: { premise: 'The change would draw little protest.', blindSpot: 'Black citizens would object publicly.' },
    result: { immediate: 'Black men lost the vote.', counterAction: 'They published an appeal.' },
    unintendedConsequence: 'The loss stayed for decades.',
    nextDecision: 'What would it take to restore it?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'How were the economy and society changing under this politics?',
    framing: 'Factories, cotton and reformers were remaking the nation.',
  },
  citations: ['JA14', 'JA15', 'ja7-1', 'ja7-2', 'ja7-3', 'ja7-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
