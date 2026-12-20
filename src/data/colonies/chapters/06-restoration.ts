import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'colonies-restoration',
  number: 6,
  timeframe: '1609–1701',
  leadImageId: 'penn-treaty',
  title: 'New York, the Carolinas and Pennsylvania',
  subtitle: 'The Restoration colonies fill in the coast',
  summary: 'After 1660 King Charles II gave huge grants of land to friends and supporters. England seized the Dutch colony of New Netherland and made it New York. Planters from Barbados built Carolina on rice and slavery. William Penn, a Quaker, founded Pennsylvania as a refuge for people of many faiths. By 1700 English colonies ran from New England to the Carolinas.',
  layout: 'layered',
  sideLabels: ['Proprietors and settlers', 'Native and African peoples'],
  story: {
    objectives: {
      ah1: [
        'Explain how New Netherland became New York',
        'Describe how slavery shaped Carolina from the start',
        'Explain what made Pennsylvania different',
      ],
      apush: [
        'Explain how the middle and southern colonies developed (Topic 2.3)',
        'Compare the regions of British North America (Topic 2.3)',
        'Explain the purpose and limits of a source (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'new-netherland',
        imageId: 'new-amsterdam',
        kicker: '1609–1664',
        headline: 'From New Netherland to New York',
        body: [
          'In 1609 Henry Hudson claimed the region around the river that now bears his name for the Dutch. The Dutch West India Company built a colony called New Netherland to trade for furs, with a fur post at present-day Albany allied with the Iroquois.[^co6-2]',
          'In 1626 Peter Minuit bought Manhattan from the Munsee people, who probably understood the deal differently. The town of New Amsterdam grew there. The Dutch allowed more religions than other colonizers, and by 1660 New Amsterdam held the largest population of enslaved people of any town on the continent.[^co6-2]',
          'In 1664 England seized the colony and renamed it New York for its new owner, James, Duke of York. Its city was already home to many peoples and faiths.[^co6-1]',
        ],
        checkId: 'co6-q1',
      },
      {
        id: 'carolina',
        kicker: '1663–1715',
        headline: 'Carolina, built on the Barbados model',
        body: [
          'Charles II paid off political debts with land. In 1663 he granted Carolina to eight proprietors.[^co6-1][^co6-3]',
          'Planters from Barbados, an English sugar island worked by enslaved Africans, founded Charles Town in 1670. They brought slavery with them, and Carolina later based its slave laws on those of Barbados. Land grants even counted the enslaved people a settler brought.[^co4-4][^co6-1][^co6-3]',
          'Rice and indigo made Carolina planters rich, and by 1715 South Carolina had a Black majority.[^co6-1] Carolina traders also enslaved Native people. Between 1670 and 1715 they captured 24,000 to 51,000 Native Americans, many shipped out through Charles Town.[^co6-3]',
        ],
        checkId: 'co6-q2',
      },
      {
        id: 'quakers',
        imageId: 'penn-portrait',
        kicker: '1681',
        headline: 'William Penn and the Quakers',
        body: [
          'In 1681 Charles II granted a huge colony to William Penn to settle a debt the king owed Penn’s family. Penn named it Pennsylvania.[^co6-1]',
          'Penn was a Quaker. Quakers believed every person had an inner light from God. They rejected the special respect usually shown to people of high rank. Massachusetts had executed several of them.[^co6-1]',
          'Penn wanted his colony to be a refuge for Quakers.[^co6-3] Pennsylvania had no official church.[^co6-1]',
        ],
        checkId: 'co6-q3',
      },
      {
        id: 'pennsylvania',
        imageId: 'penn-treaty',
        kicker: '1682–1701',
        headline: 'A colony open to many',
        body: [
          'Penn bought land from the Lenni Lenape instead of simply seizing it, and Pennsylvania avoided frontier wars in its early years.[^co6-1] Philadelphia grew quickly. Settlers came from England, France, Germany, the Netherlands and Sweden, and Scots-Irish settlers followed.[^co6-3][^co6-1]',
          'In 1701 Penn issued a Charter of Privileges. It declared that “no People can be truly happy, though under the greatest Enjoyment of Civil Liberties, if abridged of the Freedom of their Consciences, as to their Religious Profession and Worship.”[^CO08]',
          'That freedom had limits. The charter protected only people who believed in one God, and only Christians could hold office.[^CO08] Some Quaker merchants traded in enslaved people, though in 1688 Quakers in Germantown wrote a petition against slavery.[^co6-1][^co6-3]',
        ],
        visual: { kind: 'quote', citationId: 'CO08' },
        checkId: 'co6-q4',
      },
      {
        id: 'regions',
        kicker: '1700',
        headline: 'Three kinds of colonies',
        body: [
          'By 1700 the English colonies stretched along the coast. In New England, families farmed their own land in towns run by Puritan churches and town meetings.[^co5-1]',
          'In the Chesapeake and the Carolinas, planters grew tobacco, rice and indigo for sale abroad. They relied more and more on enslaved Africans.[^co4-4][^co6-1]',
          'In between, New York and Pennsylvania mixed many peoples and faiths, with no single church in charge in Pennsylvania.[^co6-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'co6-q5',
      },
    ],
    debate: {
      question: 'Was Pennsylvania a model of freedom?',
      agreed: 'Pennsylvania had no official church and drew settlers from many lands.[^co6-1]',
      positions: [
        {
          label: 'A model of freedom',
          claim: 'Penn offered religious freedom and dealt fairly with the Lenape.',
          evidence: ['The Charter of Privileges protected freedom of worship.[^CO08]', 'Penn bought land rather than seizing it.[^co6-1]'],
        },
        {
          label: 'Freedom with limits',
          claim: 'Pennsylvania’s freedoms left many people out.',
          evidence: ['Only Christians could hold office.[^CO08]', 'Some Quaker merchants traded in enslaved people.[^co6-1]'],
        },
      ],
    },
    evidence: ['CO08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Peter Minuit buys Manhattan', date: '1626' },
            { label: 'England seizes New Netherland', date: '1664' },
            { label: 'Charles Town is founded', date: '1670' },
            { label: 'Penn receives Pennsylvania', date: '1681' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did slavery take hold so fast in Carolina?',
          starters: ['Carolina’s first planters came from', 'They brought', 'Rice and indigo'],
          checklist: ['Mentions Barbados', 'Mentions a cash crop'],
          model: 'Carolina’s first planters came from Barbados, where slavery was already well established. They brought slavery with them. Rice and indigo needed many workers, so planters bought enslaved Africans.',
        },
        {
          kind: 'explain',
          prompt: 'What made Pennsylvania different from Massachusetts?',
          starters: ['Pennsylvania had', 'Penn also', 'Massachusetts, by contrast,'],
          checklist: ['Mentions religious freedom', 'Mentions the Lenape or diversity'],
          model: 'Pennsylvania had no official church and welcomed people of many faiths. Penn also bought land from the Lenape. Massachusetts, by contrast, banished dissenters.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CO08',
          intro: 'Read this passage from Penn’s Charter of Privileges, then answer the questions.',
          questions: [
            {
              id: 'co6-s1',
              question: 'What freedom did Penn treat as most important?',
              options: ['Freedom to trade with any nation', 'Freedom of worship', 'Freedom from all taxes', 'Freedom to own land anywhere'],
              correctIndex: 1,
              rationale: 'He said no people could be happy without freedom of conscience.',
            },
            {
              id: 'co6-s2',
              question: 'Which fact shows a limit on this freedom?',
              options: ['Settlers came from many lands', 'Penn bought land from the Lenape', 'Philadelphia grew quickly', 'Only Christians could hold office'],
              correctIndex: 3,
              rationale: 'The charter protected believers in one God and let only Christians hold office.',
            },
            {
              id: 'co6-s3',
              question: 'Penn’s view of religious freedom most likely grew out of',
              options: ['the persecution of Quakers', 'the wealth of Carolina planters', 'the Dutch fur trade', 'the founding of St. Augustine'],
              correctIndex: 0,
              rationale: 'Quakers had been punished and even executed for their beliefs.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CO08',
          intro: 'Answer (a), (b), and (c) using the charter and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the freedom the charter promised.', model: 'It promised freedom of worship to people who believed in God.' },
            { label: 'b', prompt: 'Briefly explain ONE way Pennsylvania differed from Massachusetts.', model: 'Pennsylvania had no official church, while Massachusetts banished dissenters.' },
            { label: 'c', prompt: 'Briefly explain ONE way Carolina differed from Pennsylvania.', model: 'Carolina was built on rice plantations and slavery from the start.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Compare the development of the middle colonies and the southern colonies from 1660 to 1700.',
          reasoning: 'Comparison',
          scaffold: [
            { label: 'Thesis', hint: 'Name one similarity and one difference.' },
            { label: 'Context', hint: 'Charles II and the proprietary grants.' },
            { label: 'Evidence one', hint: 'New York and Pennsylvania: many peoples and faiths.' },
            { label: 'Evidence two', hint: 'Carolina: Barbados planters, rice and slavery.' },
            { label: 'Complexity', hint: 'Note that slavery existed in New York and Pennsylvania too.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'After 1660 Charles II granted New York, the Carolinas and Pennsylvania to proprietors.[^co6-1]',
      'Carolina was built on slavery from the start, while Pennsylvania offered religious freedom to many faiths.[^co6-1][^CO08]',
    ],
    keyEvents: [
      { date: '1626', title: 'Manhattan', detail: 'The Dutch buy the island from the Munsee.' },
      { date: '1664', title: 'New York', detail: 'England seizes New Netherland.' },
      { date: '1670', title: 'Charles Town', detail: 'Barbados planters found the Carolina colony.' },
      { date: '1681', title: 'Pennsylvania', detail: 'Charles II grants the colony to William Penn.' },
    ],
  },
  washington: {
    keyActors: ['Charles II', 'The Carolina proprietors', 'William Penn'],
    strategicObjective: 'Reward supporters and fill the coast with profitable colonies.',
    underlyingAssumptions: ['Land grants could pay political debts.[^co6-3]'],
    internalDebates: ['How much religious freedom to allow.[^co6-1]'],
    homeFrontConstraints: ['Colonies needed settlers and workers.[^co6-1]'],
  },
  hanoi: {
    keyActors: ['The Lenni Lenape', 'The Munsee', 'Enslaved Africans in Carolina'],
    strategicObjective: 'Hold their land and survive new colonies.',
    underlyingAssumptions: ['Land deals shared use rather than ending it.[^co6-2]'],
    internalDebates: ['Whether to trade with or resist the newcomers.[^co6-2]'],
    homeFrontConstraints: ['Slave raiders and growing settlements pressed on them.[^co6-3]'],
  },
  causalChain: {
    decision: { actor: 'Charles II', action: 'He granted huge colonies to proprietors.', date: '1663–1681' },
    assumption: { premise: 'Proprietors would settle and profit from the land.', blindSpot: 'Each colony would grow in its own direction.' },
    result: { immediate: 'English colonies filled the coast.', counterAction: 'Native and African peoples resisted slavery and land loss.' },
    unintendedConsequence: 'The colonies became very different from one another.',
    nextDecision: 'How would England control so many colonies?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did England try to rule its empire?', framing: 'England passed trade laws and tried to tighten its grip. Chapter 7 follows the Navigation Acts and the Glorious Revolution.' },
  citations: ['CO08', 'co6-1', 'co6-2', 'co6-3', 'co5-1', 'co4-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
