import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'provincial-enlightenment',
  number: 5,
  timeframe: '1718–1754',
  leadImageId: 'franklin-feke',
  title: 'Franklin and the Enlightenment',
  subtitle: 'Reason, print and the power of colonial assemblies',
  summary: 'The Enlightenment taught that people could understand the world through reason. Benjamin Franklin, a printer in Philadelphia, was its best-known colonial example. He founded a library and studied electricity. In 1735 a New York jury freed the printer John Peter Zenger, who had criticized the governor. Elected assemblies grew strong and often fought royal governors.',
  layout: 'layered',
  sideLabels: ['Governors', 'Assemblies'],
  story: {
    objectives: {
      ah1: [
        'Explain what the Enlightenment was',
        'Describe Benjamin Franklin’s work as a printer and scientist',
        'Explain how colonial assemblies gained power',
      ],
      apush: [
        'Explain how Enlightenment ideas spread in the colonies (Topic 2.7)',
        'Explain the significance of the Zenger trial (Topic 2.5)',
        'Explain how colonial self-government developed before 1754 (Topic 2.5)',
      ],
    },
    beats: [
      {
        id: 'reason',
        kicker: '1700s',
        headline: 'The Age of Reason',
        body: [
          'The Enlightenment was a movement of the 1700s that put reason ahead of superstition and science ahead of blind faith. Thinkers such as John Locke and Isaac Newton questioned old beliefs.[^pv5-1]',
          'Enlightenment thinkers said people could gain knowledge by using their own reason. They did not have to rely on scripture or church leaders.[^pv5-1]',
          'They also said knowledge came from experience and careful observation of the world. Printed books and papers spread these ideas across the Atlantic.[^pv5-1]',
        ],
        checkId: 'pv5-q1',
      },
      {
        id: 'franklin',
        imageId: 'franklin-feke',
        kicker: '1706–1748',
        headline: 'Benjamin Franklin',
        body: [
          'Benjamin Franklin was born in Boston in 1706. At twelve he went to work in his brother’s print shop, where he taught himself to write by copying an English magazine, the Spectator.[^pv5-1]',
          'At seventeen he ran away to Philadelphia. He became a successful printer, publishing the Pennsylvania Gazette and, from 1732, an almanac called Poor Richard.[^pv5-1]',
          'Franklin was a deist. He believed God had created the world but did not step into its daily events, and he valued good deeds over church rules.[^pv5-1]',
        ],
        checkId: 'pv5-q2',
      },
      {
        id: 'projects',
        kicker: '1731–1751',
        headline: 'Libraries and lightning',
        body: [
          'Franklin put his ideas to work. In 1731 he founded the Library Company of Philadelphia. In 1743 he started a society for science.[^pv5-1]',
          'He later wrote: “These libraries have improved the general conversation of the Americans, made the common tradesmen and farmers as intelligent as most gentlemen from other countries.”[^PV08]',
          'In 1748 Franklin retired from printing. Then he studied electricity. He saw that lightning could be led safely into the ground. He backed the lightning rod and wrote up what he found in 1751.[^pv5-1]',
        ],
        visual: { kind: 'quote', citationId: 'PV08' },
        checkId: 'pv5-q3',
      },
      {
        id: 'zenger',
        imageId: 'zenger-trial',
        kicker: '1735',
        headline: 'The Zenger trial',
        body: [
          'John Peter Zenger printed a New York newspaper that attacked the governor, William Cosby. Zenger was charged with seditious libel, which meant printing words that damaged the government.[^pv5-3]',
          'Zenger spent a year in jail. At his trial in August 1735, the chief justice told the jury that it did not matter whether Zenger’s words were true.[^pv5-3]',
          'Zenger’s lawyer, Andrew Hamilton of Philadelphia, argued that the truth is a defense against libel. The jury found Zenger not guilty. Later Americans saw the case as an early step toward a free press.[^pv5-3]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pv5-q4',
      },
      {
        id: 'colonies',
        kicker: '1700s',
        headline: 'Three kinds of colony',
        body: [
          'In royal colonies, such as Virginia and New York, the king chose the governor. The governor could veto the laws of the assembly.[^pv5-2]',
          'In proprietary colonies, such as Pennsylvania and Maryland, the owner of the colony chose the governor. In charter colonies, Massachusetts, Rhode Island and Connecticut, the colonists elected their own.[^pv5-2]',
          'Every colony had an elected assembly. Far more white men could vote in the colonies than in Europe.[^pv5-2]',
        ],
        checkId: 'pv5-q5',
      },
      {
        id: 'assemblies',
        kicker: '1700s',
        headline: 'The power of the assemblies',
        body: [
          'The assemblies passed taxes and budgets. They built roads, cared for the poor and ran most schooling.[^pv5-2]',
          'The most common political fight was between an assembly and its royal governor. Assembly members saw it as their duty to check the governor’s power.[^pv5-2]',
          'Many colonists accepted the idea of a social contract, that the people put government in place. The idea came from thinkers such as Locke.[^pv5-2]',
        ],
        checkId: 'pv5-q6',
      },
    ],
    debate: {
      question: 'Did the Enlightenment reach ordinary colonists?',
      agreed: 'Enlightenment ideas spread through print in the 1700s.[^pv5-1]',
      positions: [
        {
          label: 'Yes',
          claim: 'Libraries, newspapers and almanacs carried new ideas to ordinary readers.',
          evidence: ['Franklin said libraries made tradesmen and farmers well informed.[^PV08]', 'Many colonists accepted the idea of a social contract.[^pv5-2]'],
        },
        {
          label: 'Mostly the well off',
          claim: 'Its leading voices had money, schooling and free time.',
          evidence: ['Franklin did his science after he retired from printing in 1748.[^pv5-1]', 'Franklin praised libraries that he himself had founded.[^PV08]'],
        },
      ],
    },
    evidence: ['PV08'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Franklin starts work in a print shop', date: '1718' },
            { label: 'The Library Company is founded', date: '1731' },
            { label: 'The Zenger trial', date: '1735' },
            { label: 'Franklin publishes his work on electricity', date: '1751' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why is Benjamin Franklin seen as an Enlightenment figure?',
          starters: ['Franklin believed', 'He studied', 'He also founded'],
          checklist: ['Mentions reason or science', 'Mentions a public project'],
          model: 'Franklin believed in learning through reason and observation. He studied electricity and invented the lightning rod. He also founded a library and a society for science.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the Zenger trial matter?',
          starters: ['Zenger was charged', 'The jury', 'The case'],
          checklist: ['Mentions the charge of libel', 'Mentions truth as a defense'],
          model: 'Zenger was charged with libel for attacking the governor. The jury freed him after his lawyer argued that truth was a defense. The case became an early step toward a free press.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PV08',
          intro: 'Read this passage from Benjamin Franklin, then answer the questions.',
          questions: [
            {
              id: 'pv5-s1',
              question: 'Franklin’s claim best reflects which Enlightenment belief?',
              options: ['Kings rule by the will of God', 'Faith matters more than learning', 'Ordinary people can improve through knowledge', 'Only clergy should interpret books'],
              correctIndex: 2,
              rationale: 'He argued that libraries made tradesmen and farmers as well informed as gentlemen.',
            },
            {
              id: 'pv5-s2',
              question: 'Which fact should a historian weigh when using this passage?',
              options: ['Franklin founded the first of these libraries', 'Franklin never lived in Philadelphia', 'Franklin wrote it before the libraries opened', 'Franklin wrote it for a French audience'],
              correctIndex: 0,
              rationale: 'As a founder, he had reason to praise the libraries.',
            },
            {
              id: 'pv5-s3',
              question: 'A colonist who agreed with Franklin would most likely also support',
              options: ['banning newspapers that criticized governors', 'printing and spreading more books and papers', 'limiting voting to members of the clergy', 'closing schools to save the colony money'],
              correctIndex: 1,
              rationale: 'Franklin valued the spread of reading and knowledge among ordinary people.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PV08',
          intro: 'Answer (a), (b), and (c) using the passage and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Franklin claimed libraries had done.', model: 'He claimed they made ordinary tradesmen and farmers as well informed as gentlemen elsewhere.' },
            { label: 'b', prompt: 'Briefly explain ONE way Franklin’s life reflected Enlightenment ideas.', model: 'He used observation and reason to study lightning and invent the lightning rod.' },
            { label: 'c', prompt: 'Briefly explain ONE way colonists claimed a voice in government before 1754.', model: 'Elected assemblies passed taxes and fought to check the power of royal governors.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which colonial self-government grew stronger from 1700 to 1754.',
          reasoning: 'Change and continuity',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much power colonists gained over their own affairs.' },
            { label: 'Context', hint: 'Salutary neglect and the Glorious Revolution.' },
            { label: 'Evidence one', hint: 'Elected assemblies and their fights with governors.' },
            { label: 'Evidence two', hint: 'The Zenger trial and the spread of print.' },
            { label: 'Complexity', hint: 'Show who was left out, such as women and enslaved people.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Enlightenment ideas about reason and science spread through print, and Franklin became their best-known colonial example.[^pv5-1]',
      'A jury freed the printer Zenger in 1735, and elected assemblies grew strong enough to challenge royal governors.[^pv5-3][^pv5-2]',
    ],
    keyEvents: [
      { date: '1731', title: 'Library Company', detail: 'Franklin founds a subscription library.' },
      { date: '1735', title: 'Zenger trial', detail: 'A jury frees a printer who criticized the governor.' },
      { date: '1743', title: 'Philosophical Society', detail: 'Franklin founds a society for science.' },
      { date: '1751', title: 'Electricity', detail: 'Franklin publishes his experiments.' },
    ],
  },
  washington: {
    keyActors: ['Royal governors', 'Governor William Cosby', 'The Board of Trade'],
    strategicObjective: 'Keep colonial assemblies and printers in line.',
    underlyingAssumptions: ['Criticism of the governor was a crime.[^pv5-3]'],
    internalDebates: ['How much to let assemblies control taxes and spending.[^pv5-2]'],
    homeFrontConstraints: ['Assemblies held the power of the purse.[^pv5-2]'],
  },
  hanoi: {
    keyActors: ['Benjamin Franklin', 'John Peter Zenger', 'Colonial assemblies'],
    strategicObjective: 'Spread knowledge and govern their own affairs.',
    underlyingAssumptions: ['Government is put in place by the people.[^pv5-2]'],
    internalDebates: ['How far to push against royal governors.[^pv5-2]'],
    homeFrontConstraints: ['Governors could veto laws and courts could jail printers.[^pv5-2][^pv5-3]'],
  },
  causalChain: {
    decision: { actor: 'Governor William Cosby', action: 'He had the printer John Peter Zenger charged with libel.', date: '1734' },
    assumption: { premise: 'A court would punish words that attacked the governor.', blindSpot: 'A colonial jury might side with the printer.' },
    result: { immediate: 'Zenger spent a year in jail before his trial.', counterAction: 'The jury found him not guilty in 1735.' },
    unintendedConsequence: 'The case became an early landmark for a free press in America.',
    nextDecision: 'How did rival empires threaten the colonies?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'How did rival empires threaten the colonies?', framing: 'While colonists argued about faith and reason, France, Spain and Native nations still held most of the continent. The next chapter follows the wars for empire.' },
  citations: ['PV08', 'pv5-1', 'pv5-2', 'pv5-3'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
