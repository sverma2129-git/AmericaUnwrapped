import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-women',
  number: 2,
  timeframe: '1874–1920',
  leadImageId: 'suffrage-parade',
  title: 'Women, temperance and the vote',
  subtitle: 'Clubs, the fight against alcohol and the 19th Amendment',
  summary: 'Women built clubs and reform groups across the country. Many fought to ban alcohol, and the 18th Amendment did so in 1919. Suffragists won the vote in western states first. Then they marched and picketed the White House. In 1920 the 19th Amendment gave women the vote.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Suffragists', 'Opponents'],
  story: {
    objectives: {
      ah1: [
        'Describe the work of women’s clubs and the WCTU',
        'Explain why many reformers wanted to ban alcohol',
        'Explain how women won the right to vote',
      ],
      apush: [
        'Explain how women shaped Progressive reform (Topic 7.4)',
        'Explain the causes of the 18th and 19th Amendments (Topic 7.4)',
        'Explain how a group’s strategy changed over time (Skill 5.A)',
      ],
    },
    beats: [
      {
        id: 'clubs',
        kicker: '1890s',
        headline: 'Women’s clubs',
        body: [
          'In the late 1800s, women could not vote in most of the country. But they could join clubs, and in the 1890s women’s clubs spread across the nation. The General Federation of Women’s Clubs formed in 1890. Members used the clubs to study problems and push for reforms.[^pe2-1]',
          'Few clubs let Black and white women work together.[^pe2-1] So Black women built their own. In 1896 Mary Church Terrell and others formed the National Association of Colored Women.[^pe2-1][^pe2-8]',
          'Black women’s clubs fought for civil rights for all Black Americans and for equal rights for women at the same time.[^pe2-8]',
        ],
        checkId: 'pe2-q1',
      },
      {
        id: 'wctu',
        imageId: 'carrie-nation',
        kicker: '1874–1900',
        headline: 'Against alcohol',
        body: [
          'Many reformers believed alcohol was behind the worst problems in American life. They blamed drinking for poverty, crime, disease and men who beat their wives. The temperance movement, which worked to cut back on drinking, called alcohol a home wrecker.[^pe2-8]',
          'The Woman’s Christian Temperance Union, or WCTU, began in 1874. Under Frances Willard it grew into a large political group.[^pe2-2] It took up many causes, such as helping the poor, an eight-hour workday and laws against child labor.[^pe2-8]',
          'Its main cause was still ending the sale of alcohol.[^pe2-2] By the 1890s the WCTU was the largest women’s group in the country, and it backed votes for women.[^pe2-8]',
        ],
        checkId: 'pe2-q2',
      },
      {
        id: 'dry',
        kicker: '1893–1920',
        headline: 'The 18th Amendment',
        body: [
          'The Anti-Saloon League began in Ohio in 1893. A saloon was a bar. The league was an early pressure group: it focused on just one issue and pushed lawmakers until they voted its way.[^pe2-3]',
          'From 1913 it led the fight for a prohibition amendment to the Constitution.[^pe2-3] Prohibition means a ban, in this case on making and selling alcohol.',
          'Congress passed the amendment in early 1918. It was ratified as the 18th Amendment in January 1919, and national prohibition began in January 1920.[^pe2-4]',
        ],
        checkId: 'pe2-q3',
      },
      {
        id: 'march',
        imageId: 'silent-sentinels',
        kicker: '1911–1917',
        headline: 'Marching for the vote',
        body: [
          'Suffrage means the right to vote. Many suffragists said women’s votes would help clean up politics.[^pe2-8] The first wins came in the West, where politicians were more open to new ideas. By 1911, six western states let women vote.[^pe2-5][^pe2-8]',
          'Working women joined in. They saw the vote as a way to win better pay and safer jobs.[^pe2-8] In 1912 labor leader Rose Schneiderman said: “The worker must have bread, but she must have roses, too.”[^PE05] She meant women needed more than survival. They needed a life worth living.',
          'The largest suffrage group pushed state by state and for a national amendment. Alice Paul’s National Woman’s Party chose bolder tactics.[^pe2-8] In 1917 its members began picketing the White House. Over 150 women were jailed.[^pe2-5]',
        ],
        visual: { kind: 'quote', citationId: 'PE05' },
        checkId: 'pe2-q4',
      },
      {
        id: 'vote',
        imageId: 'suffrage-parade',
        kicker: '1919–1920',
        headline: 'The 19th Amendment',
        body: [
          'The pressure worked. In January 1918 President Wilson came out for a suffrage amendment.[^pe2-5] Congress passed it in 1919. An amendment needs three-fourths of the states to approve it. In 1920 Tennessee became the 36th state to ratify, and the 19th Amendment became law.[^pe2-6]',
          'It said the vote “shall not be denied or abridged by the United States or by any State on account of sex.”[^PE04] No government could now keep a woman from voting because of her sex.',
          'The movement had not been united, though. Some white suffragists argued that votes for white women would offset Black voters.[^pe2-7] In the South, Black women still faced the same barriers that kept Black men from voting.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe2-q5',
      },
    ],
    debate: {
      question: 'Why did women finally win the vote?',
      agreed: 'The 19th Amendment was ratified in 1920.[^pe2-6]',
      positions: [
        {
          label: 'Steady organizing',
          claim: 'Decades of clubs, state campaigns and lobbying built support.',
          evidence: ['Western states gave women the vote first.[^pe2-5]', 'Clubs built networks of women.[^pe2-1]'],
        },
        {
          label: 'Bold protest',
          claim: 'Marches and pickets forced the president to act.',
          evidence: ['Picketers were jailed for protesting.[^pe2-5]', 'Wilson backed the amendment in 1918.[^pe2-5]'],
        },
      ],
    },
    evidence: ['PE04', 'PE05'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The WCTU is founded', date: '1874' },
            { label: 'The Anti-Saloon League forms', date: '1893' },
            { label: 'Six western states let women vote', date: '1911' },
            { label: 'Picketers begin at the White House', date: '1917' },
            { label: 'The 19th Amendment is ratified', date: '1920' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did many reformers want to ban alcohol?',
          starters: ['Reformers blamed', 'They believed', 'So'],
          checklist: ['Mentions a problem linked to alcohol', 'Mentions the 18th Amendment'],
          model: 'Reformers blamed alcohol for poverty, crime and abuse at home. They believed banning it would improve society. So they pushed for the 18th Amendment.',
        },
        {
          kind: 'explain',
          prompt: 'How did suffragists win the vote?',
          starters: ['First', 'Then', 'Finally'],
          checklist: ['Mentions state victories', 'Mentions protest or the amendment'],
          model: 'First, they won the vote in western states. Then they marched and picketed the White House. Finally, Congress passed the 19th Amendment, and the states ratified it in 1920.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE04',
          intro: 'Read the 19th Amendment, then answer the questions.',
          questions: [
            {
              id: 'pe2-s1',
              question: 'What does the amendment forbid?',
              options: ['Taxing women', 'Denying the vote because of sex', 'Women holding jobs', 'States holding elections'],
              correctIndex: 1,
              rationale: 'It bars sex as a reason to deny voting.',
            },
            {
              id: 'pe2-s2',
              question: 'Which group did the most to win it?',
              options: ['Suffrage organizations', 'Railroad owners', 'Political machines', 'The Supreme Court'],
              correctIndex: 0,
              rationale: 'Suffragists campaigned for decades.',
            },
            {
              id: 'pe2-s3',
              question: 'Which group still faced barriers after 1920?',
              options: ['Wealthy white men', 'Western farmers', 'Black women in the South', 'Union members in the North'],
              correctIndex: 2,
              rationale: 'Jim Crow laws kept them from voting.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE05',
          intro: 'Answer (a), (b), and (c) using Schneiderman’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe what Schneiderman wanted for working women.', model: 'A decent life, not only enough to survive.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE reason working women wanted the vote.',
              model: 'They hoped to win better pay and safer work through laws.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE tactic suffragists used to win the vote.',
              model: 'They picketed the White House starting in 1917.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which women changed American politics from 1890 to 1920.',
          reasoning: 'Continuity and change',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much changed.' },
            { label: 'Context', hint: 'Clubs and temperance work.' },
            { label: 'Evidence one', hint: 'State suffrage victories.' },
            { label: 'Evidence two', hint: 'The 18th and 19th Amendments.' },
            { label: 'Complexity', hint: 'Weigh gains against limits.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'Votes for women',
    dateline: '1920',
    location: 'Washington, D.C.',
    quote: CITATION_REGISTRY.PE04.exactQuotation!,
    quoteCitationId: 'PE04',
    quoteSpeaker: 'The 19th Amendment',
    quoteContext: 'The text of the amendment, passed by Congress in 1919',
  },
  whatHappened: {
    narrative: [
      'Women built clubs and temperance groups.[^pe2-1][^pe2-2]',
      'Suffragists won state by state, then nationally in 1920.[^pe2-5][^pe2-6]',
      'Some white suffragists argued that their votes would offset Black voters.[^pe2-7]',
    ],
    keyEvents: [
      { date: '1874', title: 'WCTU', detail: 'Women organize against alcohol.' },
      { date: '1919', title: '18th Amendment', detail: 'Alcohol is banned.' },
      { date: '1920', title: '19th Amendment', detail: 'Women win the vote.' },
    ],
  },
  washington: {
    keyActors: ['Suffragists', 'Temperance women', 'Club women'],
    strategicObjective: 'Win the vote and clean up society.',
    underlyingAssumptions: ['Women’s votes would improve politics.[^pe2-5]'],
    internalDebates: ['Whether to march or work quietly.[^pe2-5]'],
    homeFrontConstraints: ['Many men opposed them.[^pe2-6]'],
  },
  hanoi: {
    keyActors: ['Opponents of suffrage', 'Saloon owners', 'Some politicians'],
    strategicObjective: 'Keep things as they were.',
    underlyingAssumptions: ['Women belonged at home.[^pe2-6]'],
    internalDebates: ['How long to resist.[^pe2-5]'],
    homeFrontConstraints: ['Public opinion was shifting.[^pe2-5]'],
  },
  causalChain: {
    decision: { actor: 'Suffragists', action: 'They picketed the White House.', date: '1917' },
    assumption: { premise: 'Pressure would force the president to act.', blindSpot: 'Picketing angered many people.' },
    result: { immediate: 'Picketers were jailed.', counterAction: 'Wilson backed the amendment in 1918.' },
    unintendedConsequence: 'The 19th Amendment in 1920.',
    nextDecision: 'How did reformers change cities and states?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'Could reformers clean up government?',
    framing: 'Reformers went after city bosses and changed how states made laws. Chapter 3 follows them.',
  },
  citations: ['PE04', 'PE05', 'pe2-1', 'pe2-2', 'pe2-3', 'pe2-4', 'pe2-5', 'pe2-6', 'pe2-7', 'pe2-8'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
