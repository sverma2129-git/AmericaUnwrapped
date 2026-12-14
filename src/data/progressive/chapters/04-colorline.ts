import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'progressive-colorline',
  number: 4,
  timeframe: '1890–1915',
  leadImageId: 'du-bois',
  title: 'Du Bois and the color line',
  subtitle: 'Disfranchisement, two strategies and the founding of the NAACP',
  summary: 'While reformers spoke of democracy, Southern states took the vote from Black men. Booker T. Washington urged Black Americans to build skills and wealth first. W. E. B. Du Bois demanded full rights now. After a race riot in 1908, reformers founded the NAACP to fight for equal rights.',
  isLandmark: true,
  layout: 'layered',
  sideLabels: ['Washington’s path', 'Du Bois’s path'],
  story: {
    objectives: {
      ah1: [
        'Explain how Southern states took away Black voting rights',
        'Compare the ideas of Booker T. Washington and W. E. B. Du Bois',
        'Explain why the NAACP was founded',
      ],
      apush: [
        'Explain the limits of Progressive reform for African Americans (Topic 7.4)',
        'Compare two strategies for civil rights (Topic 7.4)',
        'Compare the arguments of two sources (Skill 3.C)',
      ],
    },
    beats: [
      {
        id: 'vote',
        kicker: '1890–1908',
        headline: 'Taking the vote',
        body: [
          'After Reconstruction, Black men in the South still had the right to vote under the 15th Amendment. Between 1895 and 1908, Southern states wrote new constitutions to take that vote away without saying so.[^pe4-6]',
          'They used poll taxes, which charged a fee to vote, and literacy tests, which local officials graded as they pleased. Black voters were also shut out of the Democratic primary, the only election that really mattered in much of the South.[^pe4-1][^pe4-6]',
          'Some white men could not pay the tax or pass the test either. So six states added grandfather clauses. Anyone whose grandfather could vote in 1867 kept the vote. That rule protected poor white voters.[^pe4-6]',
          'The laws worked. In 1900 Alabama had 121,159 Black men of voting age who could read. Only 3,742 were registered.[^pe4-1]',
        ],
        checkId: 'pe4-q1',
      },
      {
        id: 'reform',
        kicker: '1890s–1900s',
        headline: 'Called reform',
        body: [
          'Many white progressives saw these laws as reforms. They said the laws cleaned up elections and ended cheating.[^pe4-5]',
          'In fact, the laws kept white Democrats in power.[^pe4-1] They also fit a wider system called Jim Crow. In 1896, in Plessy v. Ferguson, the Supreme Court allowed segregation if the facilities were separate but equal. In practice they almost never were equal.[^pe4-6]',
          'So Black Americans faced a hard question. How could they move forward when they could not vote and the law kept them apart?',
        ],
        checkId: 'pe4-q2',
      },
      {
        id: 'washington',
        imageId: 'booker-washington',
        kicker: '1895–1901',
        headline: 'Washington’s path',
        body: [
          'Booker T. Washington had one answer. He was born into slavery in Virginia in 1856 and later built Tuskegee Institute in Alabama around job training.[^pe4-2][^pe4-6]',
          'He believed that skills and hard work would bring Black Americans money, independence and respect, even under Jim Crow. In an 1895 speech in Atlanta, he urged them to improve their lives within segregation for now.[^pe4-6]',
          'Rich white donors such as Andrew Carnegie gave money to Tuskegee.[^pe4-6] Many praised Washington as a leader. Critics said he accepted segregation.[^pe4-2]',
        ],
        checkId: 'pe4-q3',
      },
      {
        id: 'dubois',
        imageId: 'niagara-1905',
        kicker: '1903–1905',
        headline: 'Du Bois’s path',
        body: [
          'W. E. B. Du Bois had a different answer. In 1895 he became the first Black American to earn a PhD from Harvard.[^pe4-3]',
          'In his 1903 book The Souls of Black Folk, he wrote: “The problem of the twentieth century is the problem of the color-line”.[^PE08] The color line was the wall that racism built between Black and white Americans. In the same book he attacked Washington’s approach.[^pe4-3]',
          'Du Bois said Black Americans should make no compromises and demand equal rights now.[^pe4-6] In 1905 he and other leaders formed the Niagara Movement. It declared: “Persistent manly agitation is the way to liberty.”[^PE09] The members meant that steady, open protest would win their rights.',
        ],
        visual: { kind: 'quote', citationId: 'PE08' },
        checkId: 'pe4-q4',
      },
      {
        id: 'naacp',
        imageId: 'du-bois',
        kicker: '1908–1915',
        headline: 'The NAACP',
        body: [
          'Violence against Black Americans, especially lynching, was common in these years. In 1908 a deadly race riot broke out in Springfield, Illinois. For many reformers it was the last straw.[^pe4-4]',
          'A group of white reformers called a meeting on racial justice. Some 60 people signed the call, which came out on the 100th anniversary of Lincoln’s birth. The NAACP was founded that day, February 12, 1909. Du Bois, Ida B. Wells-Barnett and Mary Church Terrell signed the call.[^pe4-4] Du Bois edited its magazine, The Crisis.[^pe4-3]',
          'The NAACP fought in the courts. In 1915 the Supreme Court struck down grandfather clauses.[^pe4-5] It was a first step in a long legal fight against Jim Crow.',
        ],
        visual: { kind: 'consequence' },
        checkId: 'pe4-q5',
      },
    ],
    debate: {
      question: 'Washington or Du Bois?',
      agreed: 'Both men wanted better lives for Black Americans.[^pe4-2][^pe4-3]',
      positions: [
        {
          label: 'Washington',
          claim: 'Economic progress first would build strength in a dangerous South.',
          evidence: ['Tuskegee taught useful job skills.[^pe4-2]', 'Open protest was risky under Jim Crow.[^pe4-1]'],
        },
        {
          label: 'Du Bois',
          claim: 'Equal rights could not wait, and protest was the way to win them.',
          evidence: ['The Niagara Movement called for steady protest.[^PE09]', 'The NAACP fought for equal rights.[^pe4-4]'],
        },
      ],
    },
    evidence: ['PE08', 'PE09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'Mississippi writes a new constitution to limit Black voting', date: '1890' },
            { label: 'Du Bois publishes The Souls of Black Folk', date: '1903' },
            { label: 'The Niagara Movement meets', date: '1905' },
            { label: 'A race riot in Springfield, Illinois', date: '1908' },
            { label: 'The NAACP is founded', date: '1909' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did Southern states stop Black men from voting?',
          starters: ['States used', 'These rules', 'As a result'],
          checklist: ['Names at least two methods', 'Gives a result'],
          model: 'States used poll taxes, literacy tests and white primaries. These rules were applied unfairly to Black men. As a result, very few could vote.',
        },
        {
          kind: 'explain',
          prompt: 'How did Washington and Du Bois differ?',
          starters: ['Washington believed', 'Du Bois believed', 'Both'],
          checklist: ['Describes each view', 'Notes a shared goal'],
          model: 'Washington believed Black Americans should build skills and wealth first. Du Bois believed they should demand full rights now. Both wanted better lives for Black Americans.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'PE09',
          intro: 'Read this line from the Niagara Movement, then answer the questions.',
          questions: [
            {
              id: 'pe4-s1',
              question: 'What does the line call for?',
              options: ['Moving to Africa', 'Steady protest for rights', 'Accepting segregation', 'Joining the army'],
              correctIndex: 1,
              rationale: 'Agitation means protest.',
            },
            {
              id: 'pe4-s2',
              question: 'Whose view did it challenge?',
              options: ['Booker T. Washington’s', 'Theodore Roosevelt’s', 'Jane Addams’s', 'Woodrow Wilson’s'],
              correctIndex: 0,
              rationale: 'Washington urged patience.',
            },
            {
              id: 'pe4-s3',
              question: 'Which group grew out of this movement?',
              options: ['The WCTU', 'The AFL', 'The NAACP', 'The Populist Party'],
              correctIndex: 2,
              rationale: 'The NAACP formed in 1909.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'PE08',
          intro: 'Answer (a), (b), and (c) using Du Bois’s words.',
          parts: [
            { label: 'a', prompt: 'Briefly describe Du Bois’s claim.', model: 'Race was the central problem of the new century.' },
            {
              label: 'b',
              prompt: 'Briefly explain ONE piece of evidence that supported his claim.',
              model: 'Southern states had taken the vote from almost all Black men.',
            },
            {
              label: 'c',
              prompt: 'Briefly explain ONE response to the problem he named.',
              model: 'The NAACP was founded in 1909 to fight for equal rights.',
            },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which the Progressive movement helped African Americans from 1890 to 1915.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how much it helped.' },
            { label: 'Context', hint: 'Disfranchisement and segregation.' },
            { label: 'Evidence one', hint: 'Washington and Du Bois.' },
            { label: 'Evidence two', hint: 'The Niagara Movement and the NAACP.' },
            { label: 'Complexity', hint: 'Weigh gains against losses.' },
          ],
        },
      ],
    },
  },
  landmarkMoment: {
    bannerTitle: 'The color line',
    dateline: '1903',
    location: 'Atlanta',
    quote: CITATION_REGISTRY.PE08.exactQuotation!,
    quoteCitationId: 'PE08',
    quoteSpeaker: 'W. E. B. Du Bois',
    quoteContext: 'The Souls of Black Folk',
  },
  whatHappened: {
    narrative: [
      'Southern states took the vote from Black men and called it reform.[^pe4-1][^pe4-5]',
      'Washington and Du Bois offered different paths, and the NAACP was founded in 1909.[^pe4-2][^pe4-4]',
    ],
    keyEvents: [
      { date: '1903', title: 'The Souls of Black Folk', detail: 'Du Bois names the color line.' },
      { date: '1905', title: 'Niagara Movement', detail: 'Black leaders demand full rights.' },
      { date: '1909', title: 'NAACP', detail: 'A civil rights group is founded.' },
    ],
  },
  washington: {
    keyActors: ['W. E. B. Du Bois', 'The Niagara Movement', 'NAACP founders'],
    strategicObjective: 'Win full and equal rights now.',
    underlyingAssumptions: ['Protest and the courts could win rights.[^PE09]'],
    internalDebates: ['How hard to push.[^pe4-3]'],
    homeFrontConstraints: ['White violence and Jim Crow laws.[^pe4-4]'],
  },
  hanoi: {
    keyActors: ['Booker T. Washington', 'Tuskegee graduates', 'White donors'],
    strategicObjective: 'Build Black schools and businesses.',
    underlyingAssumptions: ['Economic progress would earn respect.[^pe4-2]'],
    internalDebates: ['How much to say in public.[^pe4-2]'],
    homeFrontConstraints: ['Rights kept shrinking.[^pe4-1]'],
  },
  causalChain: {
    decision: { actor: 'Reformers in 1909', action: 'They founded the NAACP after the Springfield riot.', date: '1909' },
    assumption: { premise: 'An organized group could win rights through courts and protest.', blindSpot: 'Violence and Jim Crow were deeply rooted.' },
    result: { immediate: 'The NAACP began legal fights.', counterAction: 'The Court struck down grandfather clauses in 1915.' },
    unintendedConsequence: 'A long civil rights struggle began.',
    nextDecision: 'What did the president do about trusts and workers?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What did the president do?',
    framing: 'Theodore Roosevelt used his power against trusts and for consumers and nature. Chapter 5 follows him.',
  },
  citations: ['PE08', 'PE09', 'pe4-1', 'pe4-2', 'pe4-3', 'pe4-4', 'pe4-5', 'pe4-6'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
