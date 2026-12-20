import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-abolition',
  number: 7,
  timeframe: '1816–1848',
  leadImageId: 'garrison-portrait',
  title: 'Abolition and women’s rights',
  subtitle: 'A demand to end slavery now, a violent backlash and the Seneca Falls meeting',
  summary: 'Abolitionists demanded an end to slavery and faced mobs and a gag on their petitions. Women who joined learned to organize. In 1848 they met at Seneca Falls and declared men and women equal.',
  layout: 'layered',
  sideLabels: ['Immediate change', 'Resistance to change'],
  story: {
    objectives: {
      ah1: ['Compare colonization with abolition', 'Explain opposition to abolitionists', 'Explain how women’s rights grew'],
      apush: [
        'Explain the abolitionist movement (Topic 4.11)',
        'Explain opposition to reform (Topic 4.11)',
        'Explain the women’s rights movement (Topic 4.11)',
      ],
    },
    beats: [
      {
        id: 'colonize',
        kicker: '1816',
        headline: 'Colonization',
        body: [
          'One early answer to slavery was colonization. The American Colonization Society, founded in 1816, planned to send free Black people to Africa. It helped create the colony of Liberia. Some backers hoped owners would then free more people. Others mainly wanted free Black people gone.[^ab7-1]',
          'The plan assumed that Black and white people could not live as equals. Most free Black people said no. They had been born here, and this was their home. Later abolitionists also attacked the plan. They said it dodged the real question.[^ab7-1]',
        ],
        checkId: 'ab7-q1',
      },
      {
        id: 'garrison',
        imageId: 'garrison-portrait',
        kicker: '1831',
        headline: 'No compromise',
        body: [
          'A bolder movement grew in the 1830s. David Walker was a free Black man in Boston. In 1829 his Appeal urged Black people to resist. In 1831 William Lloyd Garrison began his paper, The Liberator. He demanded that slavery end at once, with no payment to owners.[^ab7-1]',
          'He wrote, “I will not equivocate.”[^AB13] Garrison rejected gradual plans and compromise, and he called for equal rights for Black Americans. His harsh words offended many, even some who disliked slavery. But they forced people to face the question.',
        ],
        visual: { kind: 'quote', citationId: 'AB13' },
        checkId: 'ab7-q2',
      },
      {
        id: 'spread',
        imageId: 'walker-appeal',
        kicker: '1830s',
        headline: 'A movement grows',
        body: [
          'Abolitionists organized. In 1833 Garrison helped found the American Anti Slavery Society, and by 1838 it claimed 250,000 members. Black abolitionists supplied leadership, money and firsthand testimony.[^ab7-1]',
          'Most members relied on moral suasion. This meant trying to convince people that slavery was a sin. They sent out speakers and printed tracts. They told of families broken by sale. They flooded Congress with petitions. Others concluded that politics was also necessary, and the Liberty Party ran James Birney for president in 1840.[^ab7-1] The movement split over such tactics and over the role of women.',
        ],
        checkId: 'ab7-q3',
      },
      {
        id: 'backlash',
        kicker: 'Opposition',
        headline: 'Mobs and a gag',
        body: [
          'Most northerners rejected abolition. Some feared that freed people would take their jobs. Many shared the racial bias of the time. Others worried that the fight would break the Union or hurt trade with the South.[^ab7-1] Mobs broke up meetings and destroyed presses. In 1837 a mob in Illinois killed the editor Elijah Lovejoy.[^ab7-2]',
          'Congress answered the petition campaign in 1836 with the gag rule, which blocked any discussion of antislavery petitions.[^ab7-2] The rule backfired in part. It let abolitionists argue that slavery threatened the rights of free white citizens, including the right to petition their government, and that argument reached people who had not cared about slavery before.',
        ],
        checkId: 'ab7-q4',
      },
      {
        id: 'women',
        kicker: 'Women',
        headline: 'From abolition to rights',
        body: [
          'Women were active throughout the movement. They raised money, gathered signatures, wrote and sometimes lectured. Many people were shocked when a woman spoke to men. The American Anti Slavery Society also kept women from leading for years.[^ab7-3]',
          'The experience led some women to examine their own position. Married women had little control over property or wages, and no woman could vote in national elections. Lucretia Mott and Elizabeth Cady Stanton met at an antislavery meeting in London in 1840. Women could not take full part there. The two later decided that women needed a meeting of their own.[^ab7-3]',
        ],
        checkId: 'ab7-q5',
      },
      {
        id: 'seneca',
        imageId: 'mott-portrait',
        kicker: '1848',
        headline: 'Seneca Falls',
        body: [
          'That meeting took place at Seneca Falls, New York, in 1848, and drew about three hundred people.[^ab7-3] Frederick Douglass was among those who supported its demands.',
          'The statement it adopted was modeled on the Declaration of Independence. It declared that “all men and women are created equal” and listed the ways in which men had denied women education, property, work and a voice.[^AB14] It also asked for the vote, the most disputed demand of all.[^ab7-4] The convention did not change the law at once, but it began an organized movement that continued for generations.',
        ],
        visual: { kind: 'quote', citationId: 'AB14' },
        checkId: 'ab7-q6',
      },
    ],
    debate: {
      question: 'Was moral persuasion enough to end slavery?',
      agreed: 'Abolitionists tried words and petitions.[^ab7-1]',
      positions: [
        {
          label: 'Persuasion',
          claim: 'Change minds and the law follows.',
          evidence: ['Membership grew quickly.[^ab7-1]', 'Narratives moved readers.[^ab7-1]'],
        },
        {
          label: 'Politics',
          claim: 'Power needs votes and parties.',
          evidence: ['Congress blocked petitions.[^ab7-2]', 'Some formed the Liberty Party.[^ab7-1]'],
        },
      ],
    },
    evidence: ['AB13', 'AB14'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Colonization society forms', date: '1816' },
            { label: 'Garrison starts The Liberator', date: '1831' },
            { label: 'Congress adopts the gag rule', date: '1836' },
            { label: 'Seneca Falls meets', date: '1848' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did many oppose abolitionists?',
          starters: ['Many', 'Some', 'So'],
          checklist: ['Mentions race or union', 'Mentions violence'],
          model: 'Many northerners held racist views. Some feared breaking the Union. So mobs attacked abolitionists.',
        },
        {
          kind: 'explain',
          prompt: 'How did women move from abolition to rights?',
          starters: ['Women', 'But', 'Then'],
          checklist: ['Mentions exclusion', 'Mentions the meeting'],
          model: 'Women worked against slavery. But they were barred from leading. Then they called a meeting for their own rights.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB14',
          intro: 'Read this phrase, then answer the questions.',
          questions: [
            {
              id: 'ab7-s1',
              question: 'The writers revised a phrase from',
              options: ['the Bank veto', 'the Declaration of Independence', 'the Embargo Act', 'Jackson’s Proclamation of 1832'],
              correctIndex: 1,
              rationale: 'The original said all men.',
            },
            {
              id: 'ab7-s2',
              question: 'The main goal of adding women was to',
              options: ['end all government', 'claim equal natural rights', 'support slavery', 'limit the vote to property owners'],
              correctIndex: 1,
              rationale: 'It asserts equality.',
            },
            {
              id: 'ab7-s3',
              question: 'A limit of the statement is that it',
              options: ['was written by a committee of Congress', 'concerned only canals', 'was never published', 'did not change law at once'],
              correctIndex: 3,
              rationale: 'Rights came much later.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB13',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Garrison’s attitude.', model: 'He would not soften or delay his demand.' },
            { label: 'b', prompt: 'Briefly explain ONE method abolitionists used.', model: 'They published newspapers or sent petitions to Congress.' },
            { label: 'c', prompt: 'Briefly explain ONE form of opposition they faced.', model: 'Mob violence or the gag rule.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which reform movements challenged American society from 1830 to 1850.',
          reasoning: 'Change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how deep the challenge was.' },
            { label: 'Context', hint: 'Revival and market change.' },
            { label: 'Abolition', hint: 'Immediate end and equality.' },
            { label: 'Women', hint: 'Claim to equal rights.' },
            { label: 'Complexity', hint: 'Weigh backlash and limits.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['A few reformers asked for what most Americans rejected.[^ab7-1]', 'From that fight grew a claim for women’s equality.[^ab7-3]'],
    keyEvents: [
      { date: '1831', title: 'The Liberator', detail: 'Garrison begins.' },
      { date: '1836', title: 'Gag rule', detail: 'Petitions blocked.' },
      { date: '1840', title: 'Liberty Party', detail: 'Birney runs.' },
      { date: '1848', title: 'Seneca Falls', detail: 'Equality declared.' },
    ],
  },
  washington: {
    keyActors: ['Abolitionists', 'Seneca Falls organizers'],
    strategicObjective: 'End slavery and win equal rights.',
    underlyingAssumptions: ['Moral truth will prevail.[^ab7-1]'],
    internalDebates: ['Whether to enter politics.[^ab7-1]'],
    homeFrontConstraints: ['Mobs and laws stood against them.[^ab7-2]'],
  },
  hanoi: {
    keyActors: ['Anti-abolitionists', 'Congress'],
    strategicObjective: 'Keep order and the Union.',
    underlyingAssumptions: ['Agitation is dangerous.[^ab7-2]'],
    internalDebates: ['How to silence it.[^ab7-2]'],
    homeFrontConstraints: ['Petitions kept coming.[^ab7-1]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It adopted the gag rule.', date: '1836' },
    assumption: { premise: 'Debate on slavery would stop.', blindSpot: 'It would make abolition a free speech cause.' },
    result: { immediate: 'Petitions were set aside.', counterAction: 'Protest against the rule grew.' },
    unintendedConsequence: 'Slavery stayed a national question.',
    nextDecision: 'Could the Union avoid it?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What would westward growth do to the slavery question?', framing: 'New land in the West soon forced the issue.' },
  citations: ['AB13', 'AB14', 'ab7-1', 'ab7-2', 'ab7-3', 'ab7-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
