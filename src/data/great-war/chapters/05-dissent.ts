import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'war-dissent',
  number: 5,
  timeframe: '1917–1919',
  leadImageId: 'uncle-sam',
  title: 'Loyalty and dissent',
  subtitle: 'Posters and films, laws against speech and a landmark ruling',
  summary: 'The government sold the war with posters, speakers and films. Hostility to Germans spread. New laws punished many critics. In 1919 the Supreme Court upheld one conviction with a new test.',
  layout: 'layered',
  sideLabels: ['Unity', 'Liberty'],
  story: {
    objectives: {
      ah1: ['Explain the propaganda effort', 'Explain the laws against dissent', 'Analyze the clear and present danger test'],
      apush: [
        'Explain limits on civil liberties (Topic 7.6)',
        'Explain anti-immigrant hostility (Topic 7.6)',
        'Explain Supreme Court reasoning (Topic 7.6)',
      ],
    },
    beats: [
      {
        id: 'creel',
        imageId: 'uncle-sam',
        kicker: 'Selling the war',
        headline: 'A publicity machine',
        body: [
          'Many Americans were unsure about the war, so the government set out to win them over. A new agency, the Committee on Public Information, was led by George Creel.[^gw5-1]',
          'It hired artists, writers and filmmakers to make posters, pamphlets and movies. Thousands of speakers gave short talks in theaters and halls.[^gw5-1] Much of the message was about duty and freedom. Some of it painted Germans as brutes. The effort showed how a government could shape opinion on a large scale, a skill that advertisers soon used.',
        ],
        checkId: 'gw5-q1',
      },
      {
        id: 'german',
        kicker: 'Suspicion',
        headline: 'Against all things German',
        body: [
          'German Americans were one of the largest groups in the country. Many had lived in the United States for generations. War fever turned on them anyway.[^gw5-1]',
          'Some were shunned, spied on or attacked. Businesses with German ties closed, schools dropped the language and some libraries pulled German books.[^gw5-1] Some foods were given new names. People were pressed to prove their loyalty by buying bonds. The episode shows how fear in wartime can turn neighbors into suspects, a pattern that returned in a later war.',
        ],
        checkId: 'gw5-q2',
      },
      {
        id: 'laws',
        kicker: '1917 and 1918',
        headline: 'Laws on speech',
        body: [
          'Congress went further than persuasion. It passed the Espionage Act in 1917, which punished spying and also interfering with the draft. The Sedition Act followed in 1918.[^gw5-2]',
          'The second law banned “abusive language about the form of government of the United States,” among much else.[^GW11] In practice, people could be jailed for what they said or printed. Some newspapers lost the right to use the mail. Officials watched immigrants, unions and radicals closely.[^gw5-2] Critics argued that the war for liberty was shrinking liberty at home.',
        ],
        visual: { kind: 'quote', citationId: 'GW11' },
        checkId: 'gw5-q3',
      },
      {
        id: 'goldman',
        imageId: 'goldman',
        kicker: 'A critic',
        headline: 'Goldman speaks',
        body: [
          'Emma Goldman was a well known anarchist and speaker who opposed both the war and the draft. In 1917 she was put on trial for working to stop men from registering.',
          'She defended herself and told the court that “democracy must first be safe for America.”[^GW10] [^gw5-4] Her words turned Wilson’s own aim back on the government. She was found guilty and sent to prison. Her case shows how little room there was for open protest during the war.',
        ],
        visual: { kind: 'quote', citationId: 'GW10' },
        checkId: 'gw5-q4',
      },
      {
        id: 'debs',
        imageId: 'debs-speech',
        kicker: 'A prison term',
        headline: 'Debs',
        body: [
          'Eugene Debs led the Socialist Party and had run for president several times. In 1918 he spoke out against the war and urged men to resist the draft.',
          'For this he was tried under the Espionage Act and given ten years in prison.[^gw5-1] Debs became a symbol of the argument over where loyalty ends and free speech begins.',
        ],
        checkId: 'gw5-q5',
      },
      {
        id: 'schenck',
        kicker: '1919',
        headline: 'The court rules',
        body: [
          'Charles Schenck, a Socialist Party officer, had mailed leaflets urging men to resist the draft. He was convicted and argued that the First Amendment protected him. In 1919 the case reached the Supreme Court.[^gw5-3]',
          'The Court upheld his conviction. Justice Oliver Wendell Holmes wrote that the test was whether words were such “as to create a clear and present danger.”[^GW12] Speech that might be allowed in peace could be punished in war. Judges and citizens have argued over that line ever since.[^gw5-3]',
        ],
        visual: { kind: 'quote', citationId: 'GW12' },
        checkId: 'gw5-q6',
      },
    ],
    debate: {
      question: 'May a government limit speech in wartime?',
      agreed: 'The Court said yes in some cases.[^gw5-3]',
      positions: [
        {
          label: 'Yes',
          claim: 'Danger can justify limits.',
          evidence: ['The Court upheld a conviction.[^gw5-3]', 'War efforts need order.[^gw5-3]'],
        },
        {
          label: 'No',
          claim: 'Liberty matters most in crisis.',
          evidence: ['Goldman spoke for dissent.[^gw5-4]', 'Many were jailed for words.[^gw5-2]'],
        },
      ],
    },
    evidence: ['GW11', 'GW12'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'The Espionage Act passes', date: '1917' },
            { label: 'Goldman speaks at her trial', date: 'July 1917' },
            { label: 'The Sedition Act passes', date: 'May 1918' },
            { label: 'The Court decides Schenck', date: '1919' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'How did the government win support?',
          starters: ['It', 'Films', 'This'],
          checklist: ['Mentions the committee', 'Mentions posters or films'],
          model: 'It set up a publicity committee. Films, posters and speakers carried the message. This made the war feel shared.',
        },
        {
          kind: 'explain',
          prompt: 'Why did the Court rule against Schenck?',
          starters: ['The Court', 'His leaflets', 'So'],
          checklist: ['Mentions danger', 'Mentions wartime'],
          model: 'The Court looked at the setting. His leaflets urged men to resist during war. So it found a clear danger.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'GW10',
          intro: 'Read this sentence from a court speech, then answer the questions.',
          questions: [
            {
              id: 'gw5-s1',
              question: 'The speaker argues that',
              options: ['democracy has no need of any defense', 'the world should not be safe', 'the nation has no faults', 'wrongs at home undercut war aims'],
              correctIndex: 3,
              rationale: 'She points to home first.',
            },
            {
              id: 'gw5-s2',
              question: 'She is answering a phrase used by',
              options: ['Henry Clay', 'Thomas Paine', 'Woodrow Wilson', 'Andrew Jackson'],
              correctIndex: 2,
              rationale: 'His war message used it.',
            },
            {
              id: 'gw5-s3',
              question: 'A government at war might respond by',
              options: ['prosecuting such critics', 'giving the speaker a medal', 'ending the draft', 'ignoring all speech'],
              correctIndex: 0,
              rationale: 'Critics were tried.',
            },
          ],
        },
        {
          kind: 'saq',
          citationId: 'GW12',
          intro: 'Answer (a), (b), and (c) using the phrase and the chapter.',
          parts: [
            {
              label: 'a',
              prompt: 'Briefly describe the test the phrase sets.',
              model: 'Speech may be punished if it creates a clear and present danger.',
            },
            { label: 'b', prompt: 'Briefly explain ONE wartime law that limited speech.', model: 'The Espionage Act or the Sedition Act.' },
            { label: 'c', prompt: 'Briefly explain ONE person affected by such laws.', model: 'Debs, Goldman or Schenck.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which World War I restricted civil liberties.',
          reasoning: 'Argument',
          scaffold: [
            { label: 'Thesis', hint: 'Say how far liberties were cut.' },
            { label: 'Context', hint: 'A divided public in 1917.' },
            { label: 'Restrictions', hint: 'Laws, trials and publicity.' },
            { label: 'Limits', hint: 'Debate and dissent went on.' },
            { label: 'Complexity', hint: 'Compare with earlier or later wars.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: ['The government asked for loyalty and punished many who refused it.[^gw5-2]', 'A court test from the war shaped free speech law.[^gw5-3]'],
    keyEvents: [
      { date: '1917', title: 'Committee', detail: 'Publicity begins.' },
      { date: '1917', title: 'Espionage Act', detail: 'A first law.' },
      { date: '1918', title: 'Sedition Act', detail: 'A wider law.' },
      { date: '1919', title: 'Schenck', detail: 'The Court rules.' },
    ],
  },
  washington: {
    keyActors: ['Government officials'],
    strategicObjective: 'Keep the war effort united.',
    underlyingAssumptions: ['Dissent can harm the army.[^gw5-3]'],
    internalDebates: ['How far to go.[^gw5-2]'],
    homeFrontConstraints: ['Free speech claims.[^gw5-3]'],
  },
  hanoi: {
    keyActors: ['Critics of the war'],
    strategicObjective: 'Speak against war and draft.',
    underlyingAssumptions: ['Liberty applies in war too.[^gw5-4]'],
    internalDebates: ['How openly to resist.[^gw5-1]'],
    homeFrontConstraints: ['Arrest and prison.[^gw5-2]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It passed the Sedition Act.', date: '1918' },
    assumption: { premise: 'Critics would fall silent.', blindSpot: 'Some would speak and be jailed.' },
    result: { immediate: 'Trials followed.', counterAction: 'The Court upheld convictions.' },
    unintendedConsequence: 'The debate over speech went on.',
    nextDecision: 'What peace would Wilson seek?',
  },
  primaryDocuments: [],
  nextQuestion: { question: 'What kind of peace did Wilson want?', framing: 'He had a plan before the fighting ended.' },
  citations: ['GW10', 'GW11', 'GW12', 'gw5-1', 'gw5-2', 'gw5-3', 'gw5-4'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
