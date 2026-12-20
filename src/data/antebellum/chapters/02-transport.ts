import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'antebellum-transport',
  number: 2,
  timeframe: '1807–1860',
  leadImageId: 'canal-boats',
  title: 'Roads, canals and rails',
  subtitle: 'Cheaper, faster travel that tied farms to distant markets',
  summary: 'Roads, canals, steamboats and railroads cut the cost and time of travel. Farmers could sell far away, and factories could ship goods west. This made a market economy possible.',
  layout: 'layered',
  sideLabels: ['Old isolation', 'Wider market'],
  story: {
    objectives: {
      ah1: ['Explain how transport changed', 'Explain who paid for it', 'Explain its effects'],
      apush: [
        'Explain how transportation changed the economy (Topic 4.5)',
        'Explain how regions became linked (Topic 4.6)',
        'Explain the role of government (Topic 4.5)',
      ],
    },
    beats: [
      {
        id: 'slow',
        kicker: 'Before',
        headline: 'Slow and costly',
        body: [
          'At the start of the century, Americans moved goods on foot, by wagon or by river. Overland travel was slow, and hauling a bulky crop any distance could cost more than it was worth. In 1786 the trip from Boston to Providence took at least four days.[^ab2-1]',
          'Far markets were therefore hard to reach. Many farm families grew their own food and made much of what they used, trading extra goods mostly with neighbors and nearby towns.[^ab2-2] Changing that way of life required better transportation, and building it required money and government support as well as private enterprise.',
        ],
        checkId: 'ab2-q1',
      },
      {
        id: 'roads',
        kicker: 'Roads',
        headline: 'Building west',
        body: [
          'Roads came first. In 1811 the federal government began the Cumberland Road, a national highway that eventually ran from Maryland to Illinois. States also chartered companies to build turnpikes, toll roads paid for by the travelers who used them. New York led in chartering them.[^ab2-1]',
          'In 1817 John C. Calhoun urged the nation to “bind the Republic together with a perfect system of roads and canals.”[^AB03] Roads helped people and light goods move, but wagons remained slow and expensive for heavy loads. The larger savings came from water and, later, from rail.',
        ],
        visual: { kind: 'quote', citationId: 'AB03' },
        checkId: 'ab2-q2',
      },
      {
        id: 'erie',
        imageId: 'canal-boats',
        kicker: '1825',
        headline: 'The Erie Canal',
        body: [
          'New York State took a bold risk on the Erie Canal, chartered in 1817 and opened in 1825. It ran 363 miles from the Hudson River to the Great Lakes, linking New York City with the farms of the interior.[^ab2-1]',
          'The canal cut both the cost and the time of shipping, and it was soon carrying about 15 million dollars in goods a year. Western wheat could reach the Atlantic, and New York City pulled ahead of rival ports. Other states rushed to copy it, and by 1840 the country had more than 3,000 miles of canals.[^ab2-1]',
        ],
        checkId: 'ab2-q3',
      },
      {
        id: 'rail',
        imageId: 'early-train',
        kicker: 'Steam',
        headline: 'Steamboats and rails',
        body: [
          'Steamboats made rivers into two way highways, carrying goods upstream as well as down. Railroads went further, since they could run where no river flowed and could operate in most seasons. The first steam railroad in New York made its opening run in 1831.[^ab2-1]',
          'Railroads grew slowly at first and then very fast. By the Civil War there were about thirty thousand miles of track.[^ab2-1] Building them raised the demand for iron and coal and created new kinds of jobs. By 1840 the trip from Boston to Providence had fallen to about half a day.',
        ],
        checkId: 'ab2-q4',
      },
      {
        id: 'west',
        kicker: 'The West',
        headline: 'Towns boom',
        body: [
          'Western towns grew fast as transportation improved and settlers poured in. In Cincinnati, on the Ohio River, a newcomer named Gershom Flagg described a town that was “Rapidly increasing in Wealth.”[^AB04] [^ab2-2]',
          'His letter of 1817 told of many shops and mills. One was a tall new steam mill by the river.[^ab2-2] A town like this served the farms around it, turning their crops into goods for sale and supplying what they needed in return.',
        ],
        visual: { kind: 'quote', citationId: 'AB04' },
        checkId: 'ab2-q5',
      },
      {
        id: 'market',
        kicker: 'Result',
        headline: 'A market economy',
        body: [
          'Together these changes tied regions to one another. Farmers in the West could ship crops to eastern cities, and eastern manufactured goods could travel west.[^ab2-1] Families increasingly grew crops to sell and bought goods they once made.',
          'Historians call this shift the market revolution.[^ab2-1] [^ab2-2] It brought cheaper goods and new chances to get ahead, but it also exposed farmers and workers to falling prices and distant panics. The closest links ran between East and West, which left the South more separate.',
        ],
        checkId: 'ab2-q6',
      },
    ],
    debate: {
      question: 'Should government pay for roads and canals?',
      agreed: 'Public money built many of them.[^ab2-1]',
      positions: [
        {
          label: 'For',
          claim: 'Links unite and enrich the nation.',
          evidence: ['Calhoun urged a perfect system.[^ab2-1]', 'The Erie Canal paid off.[^ab2-1]'],
        },
        {
          label: 'Against',
          claim: 'Spending favors some regions.',
          evidence: ['Money went to certain routes.[^ab2-1]', 'Private builders also took part.[^ab2-1]'],
        },
      ],
    },
    evidence: ['AB03', 'AB04'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Work begins on the Cumberland Road', date: '1811' },
            { label: 'Calhoun urges improvements', date: '1817' },
            { label: 'The Erie Canal opens', date: '1825' },
            { label: 'A steam railroad runs in New York', date: '1831' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did canals change the economy?',
          starters: ['Canals', 'This meant', 'So'],
          checklist: ['Mentions cost', 'Mentions distance'],
          model: 'Canals made shipping much cheaper. This meant farmers could sell far away. So trade grew.',
        },
        {
          kind: 'explain',
          prompt: 'How did transport affect the West?',
          starters: ['New routes', 'Settlers', 'As a result'],
          checklist: ['Mentions movement', 'Mentions growth'],
          model: 'New routes brought settlers west. They could ship crops back east. As a result, western towns grew.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'AB04',
          intro: 'Read this line from a letter, then answer the questions.',
          questions: [
            {
              id: 'ab2-s1',
              question: 'The writer is describing',
              options: ['a western town’s quick growth', 'a factory strike in New England', 'a court ruling on canals', 'a ban on western settlement'],
              correctIndex: 0,
              rationale: 'He speaks of wealth and population.',
            },
            {
              id: 'ab2-s2',
              question: 'A condition that helped such growth was',
              options: [
                'a law keeping settlers in the East',
                'the closing of western rivers',
                'the end of all federal road building',
                'better ways to move goods and people',
              ],
              correctIndex: 3,
              rationale: 'Transport made the West reachable.',
            },
            {
              id: 'ab2-s3',
              question: 'A historian would note that the letter',
              options: ['was written by a judge on a federal court', 'gives one person’s view from 1817', 'records official census counts', 'describes the Civil War'],
              correctIndex: 1,
              rationale: 'It is a personal letter.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'AB03',
          intro: 'Answer (a), (b), and (c) using the quotation and the chapter.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Calhoun’s goal.', model: 'He wanted roads and canals to bind the nation together.' },
            { label: 'b', prompt: 'Briefly explain ONE project that served this goal.', model: 'The Cumberland Road or the Erie Canal.' },
            {
              label: 'c',
              prompt: 'Briefly explain ONE economic effect of better transport.',
              model: 'Farmers reached distant markets and trade grew.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which new transportation changed the American economy from 1807 to 1860.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how large the effect was.' },
            { label: 'Context', hint: 'Slow, costly travel.' },
            { label: 'Cause', hint: 'Roads, canals, steam, rail.' },
            { label: 'Effect', hint: 'Wider markets and town growth.' },
            { label: 'Complexity', hint: 'Add limits, such as the South’s thinner network.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['Cheaper travel shrank the distance between farm and city.[^ab2-1]', 'A nation of local exchange became a nation of markets.[^ab2-2]'],
    keyEvents: [
      { date: '1811', title: 'Cumberland Road', detail: 'Construction begins.' },
      { date: '1825', title: 'Erie Canal', detail: 'Water links East and West.' },
      { date: '1831', title: 'Steam railroad', detail: 'A train runs in New York.' },
      { date: '1840', title: 'Canal network', detail: 'Over 3,000 miles.' },
    ],
  },
  washington: {
    keyActors: ['New York leaders', 'Federal road builders'],
    strategicObjective: 'Link East and West.',
    underlyingAssumptions: ['Trade will follow routes.[^ab2-1]'],
    internalDebates: ['Where to build.[^ab2-1]'],
    homeFrontConstraints: ['Cost and terrain.[^ab2-1]'],
  },
  hanoi: {
    keyActors: ['Western settlers'],
    strategicObjective: 'Sell crops and buy goods.',
    underlyingAssumptions: ['Markets now reach them.[^ab2-2]'],
    internalDebates: ['What to grow for sale.[^ab2-2]'],
    homeFrontConstraints: ['Prices could fall.[^ab2-2]'],
  },
  causalChain: {
    decision: { actor: 'New York', action: 'It built a canal to the Great Lakes.', date: '1825' },
    assumption: { premise: 'Trade would flow to New York City.', blindSpot: 'Other states would rush to copy it.' },
    result: { immediate: 'Shipping costs dropped.', counterAction: 'States started their own projects.' },
    unintendedConsequence: 'A dense network grew.',
    nextDecision: 'Who would the new economy help?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'Who made the goods that now traveled so far?', framing: 'Mills and factories were changing work.' },
  citations: ['AB03', 'AB04', 'ab2-1', 'ab2-2'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
