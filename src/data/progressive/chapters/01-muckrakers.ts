import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-muckrakers',
  number: 1,
  timeframe: '1890–1910',
  leadImageId: 'hine-mill-girl',
  title: 'Muckrakers and reformers',
  subtitle: 'Reporters, ministers and settlement houses take on the problems of industry',
  summary: 'Around 1900, many middle-class Americans decided the country needed fixing. Reporters called muckrakers exposed corruption and poverty. Ministers preached that Christians must help society. Jane Addams opened Hull House to serve Chicago’s poor. Photographs of child workers pushed people to act.',
  layout: 'layered',
  sideLabels: ['Reformers', 'What they faced'],
  story: {
    objectives: {
      ah1: [
        'Explain what the muckrakers did',
        'Explain how Ida Tarbell exposed Standard Oil',
        'Describe the social gospel and settlement houses',
        'Explain how reformers drew attention to child labor',
      ],
      apush: [
        'Explain the causes of the Progressive movement (Topic 7.4)',
        'Explain how reformers used journalism and research (Topic 7.4)',
        'Explain the significance of a source’s purpose (Skill 2.B)',
      ],
    },
    beats: [
      {
        id: 'muck',
        imageId: 'riis-tenement',
        kicker: '1900s',
        headline: 'The muckrakers',
        body: [
          'By 1900, American cities were growing fast, and the gap between rich and poor was getting wider. Many Americans suspected that big business and crooked politicians were to blame. A new kind of reporter set out to prove it.[^pe1-7]',
          'These reporters dug into crime, graft and poor neighborhoods. Graft means officials taking money in return for favors. Many of them wrote for popular magazines such as McClure’s.[^pe1-1][^pe1-7]',
          'Jacob Riis had shown the way in 1890. His book, How the Other Half Lives, used photographs to show New York’s slums. It helped bring housing reform and convinced many readers that society shared the blame for poverty.[^pe1-1][^pe1-7]',
          'Lincoln Steffens wrote about crooked city governments. He wrote: “The misgovernment of the American people is misgovernment by the American people.”[^PE01] He meant that voters who let corruption happen shared the blame.',
        ],
        visual: { kind: 'quote', citationId: 'PE01' },
        checkId: 'pe1-q1',
      },
      {
        id: 'tarbell',
        kicker: '1902–1911',
        headline: 'Ida Tarbell takes on Standard Oil',
        body: [
          'Ida Tarbell grew up in the Pennsylvania oil country. Her father’s oil business suffered under John D. Rockefeller’s Standard Oil Company.[^pe1-6]',
          'From 1902 to 1904, she wrote 19 articles for McClure’s. They showed how Standard Oil used unfair and corrupt methods to beat its rivals. In 1904 they came out as a book, The History of the Standard Oil Company.[^pe1-6]',
          'Her work led to a federal lawsuit in 1906. In 1911, Standard Oil was ordered to give up 33 companies it controlled.[^pe1-6]',
        ],
        checkId: 'pe1-q8',
      },
      {
        id: 'name',
        kicker: '1906',
        headline: 'A name that stuck',
        body: [
          'President Theodore Roosevelt gave these reporters their name in 1906.[^pe1-1] A muckrake is a tool for raking up dirt and manure.',
          'He said: “The men with the muck rakes are often indispensable to the well being of society”.[^PE03] Roosevelt meant that someone had to dig up the dirt.',
          'But he also warned them not to go too far.[^PE03] The name stuck anyway.',
        ],
        visual: { kind: 'quote', citationId: 'PE03' },
        checkId: 'pe1-q2',
      },
      {
        id: 'gospel',
        kicker: '1890s',
        headline: 'The social gospel',
        body: [
          'Reporters were not the only ones calling for change. Some Protestant ministers looked at crowded, poor city neighborhoods and said churches had to do more.[^pe1-7]',
          'They preached the social gospel: Christians must save society, not only souls.[^pe1-2] That meant helping the poor and challenging unfair rules in business and government.[^pe1-7]',
          'Walter Rauschenbusch preached the social gospel after serving a church in New York’s poor Hell’s Kitchen neighborhood. Charles Sheldon’s best-selling 1896 novel In His Steps asked readers to act as Jesus would.[^pe1-2]',
        ],
        checkId: 'pe1-q3',
      },
      {
        id: 'hull',
        imageId: 'hull-house',
        kicker: '1889',
        headline: 'Hull House',
        body: [
          'Some reformers went further. They moved into poor neighborhoods to help. These homes were called settlement houses, and the idea came from London.[^pe1-7]',
          'In 1889, Jane Addams and Ellen Gates Starr opened Hull House in a poor immigrant part of Chicago.[^pe1-3][^pe1-4] It ran a nursery, a kindergarten and classes for adults, plus clubs for children.[^pe1-3][^pe1-7]',
          'Addams said “the dependence of classes on each other is reciprocal”.[^PE02] She meant rich and poor needed each other. Hull House workers such as Florence Kelley also pushed for laws to limit the hours women and children could be made to work.[^pe1-3]',
        ],
        visual: { kind: 'quote', citationId: 'PE02' },
        checkId: 'pe1-q4',
      },
      {
        id: 'children',
        imageId: 'hine-mill-girl',
        kicker: '1904–1910',
        headline: 'Pictures of child labor',
        body: [
          'Many children around 1900 worked long hours in mines, mills and canneries. Few of them went to school. Many grew up underweight or sick, and tired children often got hurt on the job.[^pe1-5]',
          'In 1904 reformers formed the National Child Labor Committee to end child labor. Lewis Hine, a New York schoolteacher, quit his job to take photographs for the committee.[^pe1-5]',
          'Hine sometimes tricked his way into factories to get pictures the managers did not want seen. He quietly interviewed the children and kept careful notes for each photo.[^pe1-5] His photos put real faces on the problem. In 1912 Congress created a Children’s Bureau to study it.[^pe1-5]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe1-q5',
      },
    ],
    debate: {
      question: 'Who were the progressives really helping?',
      agreed: 'Most reformers came from the middle class.[^pe1-3]',
      positions: [
        {
          label: 'The poor and workers',
          claim: 'Reformers exposed real suffering and pushed for laws to end it.',
          evidence: ['Hull House served poor families.[^pe1-3]', 'Hine’s photographs showed child labor.[^pe1-5]'],
        },
        {
          label: 'Their own idea of order',
          claim: 'Reformers often wanted to manage the poor more than listen to them.',
          evidence: [
            'Many social gospel leaders ignored women and Black Americans.[^pe1-2]',
            'Addams preferred cooperation to class conflict.[^pe1-3]',
          ],
        },
      ],
    },
    evidence: ['PE01', 'PE02', 'PE03'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Hull House opens in Chicago', date: '1889' },
            { label: 'In His Steps asks what Jesus would do', date: '1896' },
            { label: 'The National Child Labor Committee forms', date: '1904' },
            { label: 'Roosevelt names the muckrakers', date: '1906' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'What did the muckrakers do?',
          starters: ['Muckrakers were', 'They wrote about', 'This led'],
          checklist: ['Mentions magazines or reporting', 'Mentions a problem they exposed'],
          model: 'Muckrakers were reporters who exposed problems. They wrote about corruption, poverty and unsafe work. This led many readers to demand reform.',
        },
        {
          kind: 'explain',
          prompt: 'What was a settlement house?',
          starters: ['A settlement house', 'Workers there', 'For example'],
          checklist: ['Mentions living among the poor', 'Names Hull House'],
          model: 'A settlement house was a center in a poor neighborhood. Workers there lived among their neighbors and offered help. For example, Hull House ran a nursery and classes.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE01',
          intro: 'Read this line from Lincoln Steffens, then answer the questions.',
          questions: [
            {
              id: 'pe1-s1',
              question: 'Who does Steffens blame for bad city government?',
              options: ['Only immigrants', 'The American people themselves', 'Only the Irish', 'Foreign governments'],
              correctIndex: 1,
              rationale: 'He says the people share the blame.',
            },
            {
              id: 'pe1-s2',
              question: 'What kind of writer was Steffens?',
              options: ['A muckraking reporter', 'A railroad president', 'A union leader', 'A Supreme Court justice'],
              correctIndex: 0,
              rationale: 'He wrote for McClure’s.',
            },
            {
              id: 'pe1-s3',
              question: 'Which reform answered his concern?',
              options: ['The gold standard', 'The Homestead Act', 'Cleaner city and state government', 'Higher tariffs'],
              correctIndex: 2,
              rationale: 'Reformers tried to clean up politics.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE02',
          intro: 'Answer (a), (b), and (c) using Addams’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Addams’s idea.', model: 'Rich and poor depend on each other, so each should help the other.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE way Hull House acted on this idea.',
              model: 'It ran a nursery, a kindergarten and classes for poor families.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE other way reformers drew attention to social problems.',
              model: 'Muckrakers exposed corruption and poverty in magazines.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which journalists and reformers caused the Progressive movement from 1890 to 1910.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large their role was.' },
            { label: 'Context', hint: 'Problems left by the Gilded Age.' },
            { label: 'Evidence one', hint: 'Muckrakers and photographers.' },
            { label: 'Evidence two', hint: 'Ministers and settlement houses.' },
            { label: 'Complexity', hint: 'Weigh them against other causes.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'Reporters, ministers and settlement workers drew attention to poverty and corruption.[^pe1-1][^pe1-3]',
      'Photographs of child workers pushed the public to act.[^pe1-5]',
    ],
    keyEvents: [
      { date: '1889', title: 'Hull House', detail: 'A settlement opens in Chicago.' },
      { date: '1902–1904', title: 'Tarbell on Standard Oil', detail: 'McClure’s runs her series on Rockefeller’s company.' },
      { date: '1904', title: 'National Child Labor Committee', detail: 'Reformers organize against child labor.' },
      { date: '1906', title: 'Muckrakers named', detail: 'Roosevelt praises and warns reporters.' },
    ],
  },
  washington: {
    keyActors: ['Muckrakers', 'Settlement workers', 'Social gospel ministers'],
    strategicObjective: 'Expose problems and fix them.',
    underlyingAssumptions: ['Facts would move the public.[^pe1-1]'],
    internalDebates: ['Which problems to expose first.[^pe1-1]'],
    homeFrontConstraints: ['Powerful people pushed back.[^PE03]'],
  },
  hanoi: {
    keyActors: ['Factory owners', 'City bosses', 'Poor families'],
    strategicObjective: 'Earn money or simply get by.',
    underlyingAssumptions: ['Change would cost them.[^pe1-5]'],
    internalDebates: ['Whether to trust the reformers.[^pe1-3]'],
    homeFrontConstraints: ['Reformers did not always ask them.[^pe1-2]'],
  },
  causalChain: {
    decision: { actor: 'Reporters and reformers', action: 'They exposed poverty, corruption and child labor.', date: '1890s–1900s' },
    assumption: { premise: 'Facts would move the public to act.', blindSpot: 'Readers might tire of bad news.' },
    result: { immediate: 'Many readers demanded change.', counterAction: 'Reform groups formed and pushed for laws.' },
    unintendedConsequence: 'The Progressive movement grew.',
    nextDecision: 'Who else joined the push for reform?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What did women want?', framing: 'Women led many reforms, from temperance to the vote. Chapter 2 follows them.' },
  citations: ['PE01', 'PE02', 'PE03', 'pe1-1', 'pe1-2', 'pe1-3', 'pe1-4', 'pe1-5', 'pe1-6', 'pe1-7'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
