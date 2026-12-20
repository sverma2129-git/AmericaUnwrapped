import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-awakening',
  number: 4,
  timeframe: '1711–1760s',
  leadImageId: 'whitefield-portrait',
  title: 'The Great Awakening',
  subtitle: 'Revivals that split churches and stirred ordinary people',
  summary: 'In the 1730s and 1740s a wave of revivals called the Great Awakening swept the colonies. Jonathan Edwards preached about the terrors of hell, and George Whitefield drew crowds of thousands to outdoor sermons. Preachers called for a personal, emotional faith that anyone could choose. Churches split between New Lights, who backed the revivals, and Old Lights, who opposed them. The revivals taught many colonists to question authority.',
  layout: 'layered',
  sideLabels: ['Old Lights', 'New Lights'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Great Awakening was',
        'Describe the preaching of Jonathan Edwards and George Whitefield',
        'Explain how the revivals divided churches',
      ],
      apush: [
        'Explain the causes and effects of the First Great Awakening (Topic 2.7)',
        'Explain how the revivals challenged church authority (Topic 2.7)',
        'Compare the Great Awakening with the Enlightenment (Topic 2.7)',
      ],
    },
    beats: [
      {
        id: 'worry',
        kicker: '1711–1730s',
        headline: 'Fears of a fading faith',
        body: [
          'By the early 1700s the grandchildren of the first Puritans had grown up in comfort. In 1711 New England ministers published sermons asking why their forefathers had come to the wilderness. Many worried that faith had grown weak.[^pv4-2]',
          'In New Jersey, the Dutch Reformed minister Theodorus Frelinghuysen began a revival. It inspired the Presbyterian Gilbert Tennent, who opened a school to train more preachers.[^pv4-1]',
          'These ministers rejected dry, formal worship. They wanted faith that people could feel.[^pv4-1]',
        ],
        checkId: 'pv4-q1',
      },
      {
        id: 'edwards',
        imageId: 'faithful-narrative-1737',
        kicker: '1734–1741',
        headline: 'Jonathan Edwards',
        body: [
          'In the winter of 1734 a revival broke out in Jonathan Edwards’s church in Northampton, Massachusetts. Within six months it had reached half of his 600 church members. Edwards described it in a pamphlet that many people read.[^pv4-2]',
          'Edwards used vivid pictures of hell to shake his listeners. In 1741 he preached his most famous sermon, Sinners in the Hands of an Angry God.[^pv4-1]',
          'He warned: “The God that holds you over the pit of hell, much as one holds a spider, or some loathsome insect, over the fire, abhors you, and is dreadfully provoked.”[^PV06]',
        ],
        visual: { kind: 'quote', citationId: 'PV06' },
        checkId: 'pv4-q2',
      },
      {
        id: 'whitefield',
        imageId: 'whitefield-portrait',
        kicker: '1739–1740',
        headline: 'George Whitefield',
        body: [
          'The most famous preacher was George Whitefield, an Anglican minister and former actor. He had no church of his own. He traveled from town to town, inviting everyone to be born again.[^pv4-1][^pv4-2]',
          'When he reached Philadelphia in 1739, local ministers shut their pulpits to him, so he preached in the fields. Huge crowds came from every church.[^pv4-3]',
          'Benjamin Franklin went to listen. He later wrote that “it seem’d as if all the world were growing religious, so that one could not walk thro’ the town in an evening without hearing psalms sung in different families of every street.”[^PV07]',
        ],
        visual: { kind: 'quote', citationId: 'PV07' },
        checkId: 'pv4-q3',
      },
      {
        id: 'message',
        kicker: '1740s',
        headline: 'A faith of the heart',
        body: [
          'The revival preachers taught that true faith was personal and felt in the heart. Book learning alone could not save anyone.[^pv4-1]',
          'Their message reached people who had felt left out of the older churches, especially women, the young and the poor.[^pv4-1]',
          'Preachers met outdoors and stirred their listeners to strong emotion. They wanted people to find signs of God’s grace in their own hearts.[^pv4-2]',
        ],
        checkId: 'pv4-q4',
      },
      {
        id: 'split',
        imageId: 'squintum-1763',
        kicker: '1740s',
        headline: 'New Lights and Old Lights',
        body: [
          'Not everyone approved. In the early 1740s the preacher James Davenport told his followers to burn books he disliked. Many decided that the revivals had gone too far.[^pv4-1][^pv4-2]',
          'Churches split. New Lights backed the revivals. Old Lights, including most leading ministers, called them disorder. A British cartoon of 1763 mocked Whitefield as Dr. Squintum.[^pv4-1]',
          'Baptists, Methodists and Presbyterians gained members, while older churches lost ground. New Lights founded colleges that became Brown and Dartmouth.[^pv4-1]',
        ],
        checkId: 'pv4-q5',
      },
      {
        id: 'legacy',
        kicker: 'To the 1760s',
        headline: 'What the revivals left',
        body: [
          'The revivals faded by the 1760s, but they left a mark. Preachers had told ordinary people to judge their own souls instead of trusting church leaders.[^pv4-2]',
          'Historians argue that this taught colonists a language of individual choice. If a person could question a minister, they might also question a king.[^pv4-2]',
          'The revivals also gave colonists from New England to Georgia an experience they shared.[^pv4-1]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv4-q6',
      },
    ],
    debate: {
      question: 'Did the Great Awakening help prepare colonists for revolution?',
      agreed: 'The revivals split churches and gave ordinary people a bigger voice in religion.[^pv4-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'Questioning ministers taught colonists to question other authorities.',
          evidence: ['Historians link the revivals to a language of individualism.[^pv4-2]', 'Ordinary people chose their own churches and preachers.[^pv4-1]'],
        },
        {
          label: 'Not directly',
          claim: 'The revivals were about salvation, not politics.',
          evidence: ['Edwards preached about sin and hell, not government.[^PV06]', 'The revivals faded by the 1760s, a decade before independence.[^pv4-2]'],
        },
      ],
    },
    evidence: ['PV06', 'PV07'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Ministers publish sermons on fading faith', date: '1711' },
            { label: 'Revival in Northampton', date: '1734' },
            { label: 'Whitefield preaches in Philadelphia', date: '1739' },
            { label: 'Edwards preaches Sinners in the Hands of an Angry God', date: '1741' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the revivals appeal to so many colonists?',
          starters: ['Preachers taught', 'Their message', 'They preached'],
          checklist: ['Mentions personal or emotional faith', 'Mentions a group who felt left out'],
          model: 'Preachers taught that anyone could find faith in their own heart. Their message reached women, the young and the poor. They preached outdoors with great emotion.',
        },
        {
          kind: 'explain',
          prompt: 'How did the Great Awakening divide churches?',
          starters: ['New Lights', 'Old Lights', 'As a result'],
          checklist: ['Defines New Lights and Old Lights', 'Mentions a lasting effect'],
          model: 'New Lights supported the revivals. Old Lights thought they caused disorder. As a result, churches split, and Baptists and Methodists grew.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV06',
          intro: 'Read this passage from Jonathan Edwards, then answer the questions.',
          questions: [
            {
              id: 'pv4-s1',
              question: 'Edwards used this image of a spider mainly to',
              options: ['explain how God created the natural world', 'make listeners feel their need for grace', 'argue that churches should obey the king', 'teach a lesson about the farm and the field'],
              correctIndex: 1,
              rationale: 'He wanted hearers to feel how close they stood to hell, so they would seek God’s grace.',
            },
            {
              id: 'pv4-s2',
              question: 'Old Lights would most likely have criticized sermons like this one because they',
              options: ['stirred up emotion instead of calm reason', 'were printed in German instead of English', 'praised the king of France too warmly', 'were preached only to enslaved people'],
              correctIndex: 0,
              rationale: 'Old Lights saw the emotional preaching of the revivals as disorder.',
            },
            {
              id: 'pv4-s3',
              question: 'The style of preaching in this sermon most directly contrasts with',
              options: ['the outdoor sermons of George Whitefield', 'the revival led by Frelinghuysen', 'the reasoning of the Enlightenment', 'the spread of Baptist churches'],
              correctIndex: 2,
              rationale: 'Enlightenment thinkers stressed reason and observation, while Edwards appealed to fear and feeling.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV07',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the change Franklin saw in Philadelphia.', model: 'People who had cared little about religion began singing psalms in their homes every evening.' },
            { label: 'b', prompt: 'Briefly explain ONE reason Whitefield drew such large crowds.', model: 'He preached outdoors with great drama and told everyone they could be born again.' },
            { label: 'c', prompt: 'Briefly explain ONE way the revivals weakened older church leaders.', model: 'Churches split, and ordinary people chose New Light preachers over their ministers.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Great Awakening changed colonial society from 1730 to 1760.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how deeply the revivals changed the colonies.' },
            { label: 'Context', hint: 'Fears that faith had faded since the first Puritans.' },
            { label: 'Evidence one', hint: 'Edwards, Whitefield and outdoor preaching.' },
            { label: 'Evidence two', hint: 'New Lights, Old Lights and new churches and colleges.' },
            { label: 'Complexity', hint: 'Compare with the Enlightenment, which also challenged authority.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Revivals led by preachers such as Edwards and Whitefield swept the colonies in the 1730s and 1740s.[^pv4-1][^pv4-2]',
      'The revivals split churches into New Lights and Old Lights and taught ordinary people to judge religious leaders for themselves.[^pv4-1][^pv4-2]',
    ],
    keyEvents: [
      { date: '1734', title: 'Northampton', detail: 'A revival begins in Edwards’s church.' },
      { date: '1739', title: 'Whitefield', detail: 'He preaches to huge crowds in Philadelphia.' },
      { date: '1741', title: 'Sinners', detail: 'Edwards preaches his most famous sermon.' },
      { date: '1740s', title: 'The split', detail: 'Churches divide into New Lights and Old Lights.' },
    ],
  },
  washington: {
    keyActors: ['Established ministers', 'Colonial officials', 'Old Light colleges'],
    strategicObjective: 'Keep order in the churches.',
    underlyingAssumptions: ['Trained ministers should lead their congregations.[^pv4-1]'],
    internalDebates: ['Whether the revivals were real faith or dangerous excess.[^pv4-2]'],
    homeFrontConstraints: ['Crowds flocked to traveling preachers anyway.[^pv4-2]'],
  },
  hanoi: {
    keyActors: ['Jonathan Edwards', 'George Whitefield', 'Ordinary converts'],
    strategicObjective: 'Bring people to a personal, heartfelt faith.',
    underlyingAssumptions: ['Faith had grown cold in the established churches.[^pv4-2]'],
    internalDebates: ['How far to go, after preachers like Davenport went to extremes.[^pv4-1]'],
    homeFrontConstraints: ['Many ministers closed their pulpits to revival preachers.[^pv4-3]'],
  },
  causalChain: {
    decision: { actor: 'George Whitefield', action: 'He preached in the open fields when churches shut him out.', date: '1739' },
    assumption: { premise: 'Ordinary people would answer a direct call to be born again.', blindSpot: 'Leading ministers would see the crowds as a threat to order.' },
    result: { immediate: 'Huge crowds from every church came to hear him.', counterAction: 'Old Lights condemned the revivals.' },
    unintendedConsequence: 'Churches split, and ordinary people learned to choose and challenge their leaders.',
    nextDecision: 'What other new ideas reached the colonies in the 1700s?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What other new ideas reached the colonies?', framing: 'At the same time as the revivals, a movement that trusted reason was spreading through print. The next chapter follows Benjamin Franklin and the Enlightenment.' },
  citations: ['PV06', 'PV07', 'PV14', 'pv4-1', 'pv4-2', 'pv4-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
