import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-slavery',
  number: 5,
  timeframe: '1830–1860',
  leadImageId: 'douglass-young',
  title: 'Life under slavery',
  subtitle: 'Violence and sale, family and faith, and many kinds of resistance',
  summary: 'Millions were enslaved by 1850. Violence and sale threatened every family. Enslaved people built families, faith and culture, and resisted in quiet and open ways. Nat Turner’s revolt brought harsh reprisals.',
  layout: 'layered',
  sideLabels: ['Control', 'Resistance'],
  story: {
    objectives: {
      ah1: ['Describe how slaveholders used force', 'Explain how people built community', 'Compare kinds of resistance'],
      apush: ['Explain conditions of slavery (Topic 4.12)', 'Explain African American culture (Topic 4.12)', 'Explain resistance (Topic 4.12)'],
    },
    beats: [
      {
        id: 'millions',
        kicker: 'By 1850',
        headline: 'Millions enslaved',
        body: [
          'By 1850 about 3.2 million people were enslaved in the United States, and about 1.8 million of them worked in cotton.[^ab5-1] Field work ran from before dawn until dark in the harvest season, often under an overseer or driver who expected a set amount from each person.',
          'Control rested on force. Slaveholders used whippings, chains and other punishments, and they often found the threat of sale even more effective, since it could tear a person from everyone they loved.[^ab5-1] Some owners claimed to care for the people they held like members of a family. That idea, called paternalism, hid the violence on which the system depended.',
        ],
        checkId: 'ab5-q1',
      },
      {
        id: 'family',
        kicker: 'Home',
        headline: 'Family and faith',
        body: [
          'Southern law gave enslaved people no right to marry and treated their children as property. They formed marriages and families anyway, knowing that a sale or an owner’s death could break them apart.[^ab5-1] Relatives and neighbors often raised children whose parents had been taken away.',
          'Within these communities people built a culture of their own. Stories of weak but clever characters outwitting stronger ones taught lessons about survival. Work songs could carry one meaning for white listeners and another for singers. African customs endured, and many people embraced Christianity, stressing its promise of deliverance more than the obedience owners preached.[^ab5-1]',
        ],
        checkId: 'ab5-q2',
      },
      {
        id: 'women',
        kicker: 'Women',
        headline: 'A hidden abuse',
        body: [
          'Enslaved women did field work and household labor and also cared for their own families. They faced a danger that the law did nothing to prevent. Owners, their sons and overseers could force themselves on enslaved women, and any child born was enslaved as well.[^ab5-3]',
          'Harriet Jacobs escaped and later described this abuse in a book written under another name. She wrote that the “secrets of slavery are concealed like those of the Inquisition.”[^AB09] [^ab5-3] Her account asked northern women, in particular, to see that slavery attacked the home and family that their society claimed to honor.',
        ],
        visual: { kind: 'quote', citationId: 'AB09' },
        checkId: 'ab5-q3',
      },
      {
        id: 'daily',
        kicker: 'Every day',
        headline: 'Quiet resistance',
        body: [
          'Open rebellion carried enormous risk, so most resistance took quieter forms. People slowed the pace of work, broke tools, pretended not to understand orders or hid food and time for themselves.[^ab5-1]',
          'Some slipped away for days, and some escaped to free states or Canada. Frederick Douglass, who escaped from Maryland, wrote an account of his life that showed northern readers what slavery was.[^ab5-4] Such acts did not end the system, but they show that enslaved people did not simply accept it.',
        ],
        checkId: 'ab5-q4',
      },
      {
        id: 'douglass',
        imageId: 'douglass-young',
        kicker: 'A turning point',
        headline: 'A slave made a man',
        body: [
          'Resistance could also mean defending one’s dignity. Douglass told how, as a young man, he was hired out to a farmer known for breaking the will of enslaved workers. One day he fought back.[^ab5-4]',
          '“You have seen how a man was made a slave; you shall see how a slave was made a man,” he wrote.[^AB10] The struggle did not free him, but he described it as the moment he regained his self respect and his determination to be free.[^ab5-4]',
        ],
        visual: { kind: 'quote', citationId: 'AB10' },
        checkId: 'ab5-q5',
      },
      {
        id: 'turner',
        imageId: 'turner-capture',
        kicker: '1831',
        headline: 'Nat Turner',
        body: [
          'In August 1831 an enslaved preacher named Nat Turner, who believed God had called him to act, led a revolt in Southampton County, Virginia. He and his followers killed about sixty five white people before armed whites crushed the rising.[^ab5-2]',
          'The response was savage. Virginia executed fifty six people, and militias and mobs killed about two hundred more, many with no part in the revolt.[^ab5-2] Virginia lawmakers briefly debated ending slavery and decided against it. Southern states then tightened control, restricting movement, assembly and the teaching of reading.[^ab5-2]',
        ],
        checkId: 'ab5-q6',
      },
    ],
    debate: {
      question: 'Was resistance mainly open revolt or daily defiance?',
      agreed: 'Both happened under slavery.[^ab5-1] [^ab5-2]',
      positions: [
        {
          label: 'Revolt',
          claim: 'Open uprisings shook slaveholders.',
          evidence: ['Turner’s revolt caused panic.[^ab5-2]', 'States tightened laws.[^ab5-2]'],
        },
        {
          label: 'Daily',
          claim: 'Quiet acts were far more common.',
          evidence: ['Work was slowed.[^ab5-1]', 'Families and faith endured.[^ab5-1]'],
        },
      ],
    },
    evidence: ['AB09', 'AB10'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Nat Turner leads a revolt', date: '1831' },
            { label: 'Douglass publishes his narrative', date: '1845' },
            { label: 'About 3.2 million are enslaved', date: '1850' },
            { label: 'Jacobs publishes her story', date: '1861' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did enslaved people resist?',
          starters: ['Some', 'Others', 'A few'],
          checklist: ['Mentions daily acts', 'Mentions escape or revolt'],
          model: 'Some slowed work or broke tools. Others ran away. A few rose in open revolt.',
        },
        {
          kind: 'explain',
          prompt: 'Why did culture matter?',
          starters: ['Stories', 'Faith', 'Together'],
          checklist: ['Mentions community', 'Mentions meaning'],
          model: 'Stories and songs carried hidden meaning. Faith offered hope. Together they built community.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB10',
          intro: 'Read this line, then answer the questions.',
          questions: [
            {
              id: 'ab5-s1',
              question: 'The author is describing',
              options: ['his purchase of a plantation', 'a new ruling by the United States Supreme Court', 'his election to office', 'a change from submission to resistance'],
              correctIndex: 3,
              rationale: 'He contrasts slave and man.',
            },
            {
              id: 'ab5-s2',
              question: 'The book was written mainly to',
              options: ['defend slaveholders', 'sell cotton abroad', 'persuade readers that slavery was wrong', 'explain how the new canals were built'],
              correctIndex: 2,
              rationale: 'It served the abolition cause.',
            },
            {
              id: 'ab5-s3',
              question: 'A historian would value it because it',
              options: ['comes from someone who lived slavery', 'was written by a plantation overseer', 'is an unbiased census', 'predates slavery'],
              correctIndex: 0,
              rationale: 'It is first hand testimony.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB09',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Jacobs claims.', model: 'Slavery’s abuses were kept secret.' },
            { label: 'b', prompt: 'Briefly explain ONE form of resistance enslaved people used.', model: 'They slowed work, broke tools or escaped.' },
            {
              label: 'c',
              prompt: 'Briefly explain ONE result of Turner’s revolt.',
              model: 'Southern states tightened control over enslaved and free Black people.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which enslaved people shaped their own lives under slavery from 1830 to 1860.',
          reasoning: 'Causation and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much control they had.' },
            { label: 'Context', hint: 'Law and violence.' },
            { label: 'Agency', hint: 'Family, faith, resistance.' },
            { label: 'Limits', hint: 'Sale and force.' },
            { label: 'Complexity', hint: 'Weigh quiet and open resistance.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Slavery ruled through violence, yet the enslaved built lives within it.[^ab5-1]',
      'Revolts and narratives showed the system was never secure.[^ab5-2] [^ab5-4]',
    ],
    keyEvents: [
      { date: '1831', title: 'Turner', detail: 'A revolt in Virginia.' },
      { date: '1845', title: 'Douglass', detail: 'His narrative appears.' },
      { date: '1850', title: 'Millions', detail: '3.2 million enslaved.' },
      { date: '1861', title: 'Jacobs', detail: 'Her story is published.' },
    ],
  },
  washington: {
    keyActors: ['Slaveholders'],
    strategicObjective: 'Extract labor and prevent revolt.',
    underlyingAssumptions: ['Force and sale control people.[^ab5-1]'],
    internalDebates: ['How harsh to be.[^ab5-1]'],
    homeFrontConstraints: ['Resistance never stopped.[^ab5-1]'],
  },
  hanoi: {
    keyActors: ['Enslaved people'],
    strategicObjective: 'Protect family and self.',
    underlyingAssumptions: ['Freedom is worth seeking.[^ab5-4]'],
    internalDebates: ['Whether to risk escape.[^ab5-4]'],
    homeFrontConstraints: ['Punishment and sale.[^ab5-1]'],
  },
  causalChain: {
    decision: { actor: 'Nat Turner', action: 'He led an armed revolt.', date: '1831' },
    assumption: { premise: 'It would spark a wider rising.', blindSpot: 'Reprisals would be severe.' },
    result: { immediate: 'Virginia executed many.', counterAction: 'Southern laws tightened.' },
    unintendedConsequence: 'Northern abolitionism grew louder.',
    nextDecision: 'Could slavery be ended peacefully?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who tried to reform American life in these years?', framing: 'Religious revival sent many into reform.' },
  citations: ['AB09', 'AB10', 'ab5-1', 'ab5-2', 'ab5-3', 'ab5-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
