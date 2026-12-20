import { ChapterFile } from '@/types/vietnam';
import { CITATION_REGISTRY } from '../sourceRegistry';

const chapter: ChapterFile = {
  id: 'cw-slavery-west',
  number: 2,
  timeframe: '1848–1857',
  leadImageId: 'fugitive-slave-law-1850',
  title: 'The fight over slavery in the West',
  subtitle: 'Compromises, a new party, violence in Kansas and a court ruling',
  summary:
    'Leaders tried to settle the fight over slavery with new laws. A deal in 1850 made it easier to seize people who had escaped. A law in 1854 let settlers in Kansas decide about slavery, and fighting followed. In 1857, the Supreme Court ruled against Dred Scott. Each step made compromise harder.',
  layout: 'layered',
  sideLabels: ['Defenders of slavery', 'Opponents of slavery'],
  story: {
    objectives: {
      ah1: [
        'Describe the Compromise of 1850 and the Fugitive Slave Act',
        'Describe how abolitionists fought slavery',
        'Explain why violence broke out in Kansas',
        'Explain who the Know-Nothings were and why they faded',
        'Explain what the Supreme Court said in the Dred Scott case',
      ],
      apush: [
        'Explain the context of the Compromise of 1850 (Topic 5.4)',
        'Explain how regional differences over slavery caused conflict (Topic 5.5)',
        'Explain why attempts at compromise failed (Topic 5.6)',
      ],
    },
    beats: [
      {
        id: 'compromise',
        kicker: '1849–1850',
        headline: 'A deal in Congress',
        body: [
          'California asked to join the Union as a free state. That would upset the balance between slave states and free states. Henry Clay offered a set of plans. Stephen Douglas got them passed.[^cw2-1]',
          'Each side got something. The slave trade ended in Washington, D.C. Some new lands would decide about slavery for themselves. The South got a much tougher law on people who escaped.[^cw2-1]',
        ],
        checkId: 'cw2-q1',
      },
      {
        id: 'fugitive',
        imageId: 'fugitive-slave-law-1850',
        kicker: '1850',
        headline: 'The Fugitive Slave Act',
        body: [
          'The new law reached into free states. It said that “all good citizens are hereby commanded to aid and assist in the prompt and efficient execution of this law”.[^CW05] People who helped someone escape could be fined and jailed.[^cw2-1]',
          'The accused had few rights. “In no trial or hearing under this act shall the testimony of such alleged fugitive be admitted in evidence”.[^CW06] A free person could be seized and not be heard.',
        ],
        visual: { kind: 'quote', citationId: 'CW05' },
        checkId: 'cw2-q2',
      },
      {
        id: 'abolitionists',
        kicker: '1831–1852',
        headline: 'Abolitionists push back',
        body: [
          'Some Americans wanted slavery ended at once. In 1831, William Lloyd Garrison started a newspaper called The Liberator to demand it. Two years later, he helped found the American Anti-Slavery Society.[^cw2-8]',
          'Harriet Tubman escaped slavery in Maryland in 1849. Over the next ten years, she made about 13 trips back to lead family and friends to freedom.[^cw2-9]',
          'In 1852, Harriet Beecher Stowe published Uncle Tom’s Cabin, a novel about slavery. Only the Bible sold more copies. It got many Northerners talking about slavery, though it also repeated racist stereotypes.[^cw2-7]',
        ],
        checkId: 'cw2-q8',
      },
      {
        id: 'positive-good',
        kicker: '1837–1854',
        headline: 'A positive good',
        body: [
          'White Southerners answered the abolitionists by defending slavery more boldly.[^cw2-10] In 1837 Senator John C. Calhoun of South Carolina told the Senate that slavery was “instead of an evil, a good—a positive good”.[^CW37]',
          'Others attacked the North’s own way of working. They said factory workers lived in wage slavery and were worse off than enslaved people. In 1854 the Virginia writer George Fitzhugh claimed that masters cared for enslaved people from birth to death, while Northern workers were left at the mercy of hard times. Historians call this view paternalism.[^cw2-10]',
        ],
        visual: { kind: 'quote', citationId: 'CW37' },
        checkId: 'cw2-q10',
      },
      {
        id: 'douglass',
        imageId: 'douglass-portrait',
        kicker: 'July 5, 1852',
        headline: 'Douglass speaks',
        body: [
          'Frederick Douglass had escaped slavery. He became a great speaker and writer against it. In Rochester, New York, he was asked to speak about the Fourth of July.',
          'He asked his audience a hard question. “What, to the American slave, is your 4th of July?”[^CW07] A holiday about freedom, he argued, showed how far the nation was from its own words.',
        ],
      },
      {
        id: 'kansas',
        imageId: 'sumner-caning-1856',
        kicker: '1854–1856',
        headline: 'Bleeding Kansas',
        body: [
          'In 1854, Douglas pushed a law to open Kansas and Nebraska. Settlers would be “perfectly free to form and regulate their domestic institutions in their own way”.[^CW08] This was called popular sovereignty. It wiped out an old line that had barred slavery there.[^cw2-2]',
          'Both sides rushed to Kansas to win the vote. They fought, and the land became known as Bleeding Kansas. People angry at the law helped found the Republican Party.[^cw2-2]',
          'The violence reached Congress. In 1856, a House member named Preston Brooks beat Senator Charles Sumner in the Senate until he passed out. Sumner had just given a speech against slavery in Kansas.[^cw2-3]',
        ],
        checkId: 'cw2-q3',
      },
      {
        id: 'know-nothings',
        kicker: '1845–1856',
        headline: 'Fear of immigrants',
        body: [
          'Ireland’s potato crop failed from 1845 to 1849, and as many as two million people left. In the 1840s almost half of all immigrants to the United States were Irish.[^cw2-6] Many Germans came too. Most of the newcomers were Catholic, and many settled in cities.[^cw2-7]',
          'Some American-born Protestants feared them. A secret society formed in 1849, and members who were asked about it said they knew nothing, so people called them the Know-Nothings. As the American Party, they wanted immigrants to wait 21 years to become citizens.[^cw2-5] They won many races in 1854 and 1855, then split over slavery. Many of their voters who opposed slavery joined the Republicans.[^cw2-5][^cw2-7]',
        ],
        checkId: 'cw2-q9',
      },
      {
        id: 'dred-scott',
        imageId: 'dred-scott-portrait',
        kicker: 'March 6, 1857',
        headline: 'Dred Scott',
        body: [
          'Dred Scott and his wife Harriet were enslaved. They had lived where slavery was banned. So they sued for their freedom.[^cw2-4]',
          'The Supreme Court ruled against them. Chief Justice Roger Taney wrote that Black people had long been treated as if “they had no rights which the white man was bound to respect”.[^CW09] The Court said they could not be citizens. It also said Congress could not ban slavery in a territory.[^cw2-4]',
        ],
        visual: { kind: 'consequence' },
        checkId: 'cw2-q4',
      },
      {
        id: 'result',
        kicker: '1857',
        headline: 'No middle left',
        body: [
          'Many in the South welcomed the ruling. Many in the North were alarmed, because it meant Congress could not stop slavery from spreading west.',
          'The Republicans had formed to stop that spread. The next fight would be about winning elections.',
        ],
        checkId: 'cw2-q5',
      },
    ],
    debate: {
      question: 'Could compromise still have prevented war in the 1850s?',
      agreed:
        'Congress passed major laws on slavery in 1850 and 1854, and the Court ruled in 1857.[^cw2-1][^cw2-2][^cw2-4] People disagree about whether any deal could have lasted.',
      positions: [
        {
          label: 'Leaders could have kept the peace',
          claim: 'Compromise had worked before. Poor choices, such as the 1854 law, broke it.',
          evidence: ['The 1850 deal passed after months of debate.[^cw2-1]', 'The Kansas-Nebraska Act undid an older limit on slavery.[^cw2-2]'],
        },
        {
          label: 'The split was too deep',
          claim: 'The two sides disagreed on whether people could be owned, so no law could settle it.',
          evidence: ['Douglass showed that for enslaved people nothing had been settled.[^CW07]', 'The Court ruled that Congress could not even ban slavery in a territory.[^cw2-4]'],
        },
      ],
    },
    evidence: ['CW05', 'CW06', 'CW07', 'CW08', 'CW09'],
    tasks: {
      ah1: [
        {
          kind: 'order',
          prompt: 'Put these events in order.',
          items: [
            { label: 'California asks to join as a free state', date: '1849' },
            { label: 'The Fugitive Slave Act passes', date: '1850' },
            { label: 'The Kansas-Nebraska Act passes', date: '1854' },
            { label: 'Brooks attacks Sumner', date: '1856' },
            { label: 'The Dred Scott ruling', date: '1857' },
          ],
        },
        {
          kind: 'explain',
          prompt: 'Why did the Fugitive Slave Act upset many Northerners?',
          starters: ['The law told people', 'The accused could not', 'This mattered because'],
          checklist: ['Mentions that citizens had to help', 'Mentions that the accused could not testify'],
          model: 'The law told people in free states to help capture those who escaped. The accused could not testify. This mattered because it brought slavery into Northern towns.',
        },
        {
          kind: 'explain',
          prompt: 'Why did people fight in Kansas?',
          starters: ['The 1854 law said', 'Both sides', 'The result was'],
          checklist: ['Mentions settlers deciding', 'Mentions both sides moving in'],
          model: 'The 1854 law said settlers would decide about slavery. Both sides rushed in to win the vote. The result was violence.',
        },
      ],
      apush: [
        {
          kind: 'stimulus',
          citationId: 'CW08',
          intro: 'Read this part of the Kansas-Nebraska Act, then answer the questions.',
          questions: [
            { id: 'cw2-s1', question: 'Which principle does the excerpt express?', options: ['Popular sovereignty', 'Nullification', 'Judicial review', 'Free silver'], correctIndex: 0, rationale: 'It leaves the choice to the people of the territory.' },
            { id: 'cw2-s2', question: 'Which earlier agreement did this law undo?', options: ['The Treaty of Paris', 'The Great Compromise', 'The Monroe Doctrine', 'The Missouri Compromise'], correctIndex: 3, rationale: 'It repealed the line that had barred slavery in that region.' },
            { id: 'cw2-s3', question: 'Which was a direct effect of the law?', options: ['The end of slavery in the border states', 'Violence between settlers in Kansas', 'The purchase of Alaska', 'A war with Britain over Oregon'], correctIndex: 1, rationale: 'Both sides rushed in and fought.' },
          ],
        },
        {
          kind: 'saq',
          citationId: 'CW07',
          intro: 'Answer (a), (b), and (c) using Douglass’s question.',
          parts: [
            { label: 'a', prompt: 'Briefly describe the point Douglass is making.', model: 'A celebration of liberty meant little to people who were enslaved.' },
            { label: 'b', prompt: 'Briefly explain ONE development of the 1850s that led to this kind of protest.', model: 'The Fugitive Slave Act made free states help return people to slavery.' },
            { label: 'c', prompt: 'Briefly explain ONE way opponents of slavery acted in this period.', model: 'Some helped people escape, and others joined the new Republican Party.' },
          ],
        },
        {
          kind: 'leq',
          prompt: 'Evaluate the extent to which political compromise failed to resolve conflict over slavery from 1850 to 1857.',
          reasoning: 'Causation',
          scaffold: [
            { label: 'Thesis', hint: 'Say how badly compromise failed, and why.' },
            { label: 'Context', hint: 'The Missouri Compromise and the land from Mexico.' },
            { label: 'Evidence', hint: 'The 1850 laws, Kansas-Nebraska and Dred Scott.' },
            { label: 'Other side', hint: 'The 1850 deal did delay a split.' },
            { label: 'Complexity', hint: 'Compare a delay with a solution.' },
          ],
        },
      ],
    },
  },
  whatHappened: {
    narrative: [
      'The Compromise of 1850 included a tough new Fugitive Slave Act.[^cw2-1][^CW05]',
      'The Kansas-Nebraska Act led to violence, and the Dred Scott ruling denied that Congress could ban slavery in territories.[^cw2-2][^cw2-4]',
    ],
    keyEvents: [
      { date: '1850', title: 'Compromise of 1850', detail: 'Congress passes a package of laws on slavery and the West.' },
      { date: '1852', title: 'Uncle Tom’s Cabin', detail: 'Harriet Beecher Stowe’s novel gets many Northerners talking about slavery.' },
      { date: 'May 30, 1854', title: 'Kansas-Nebraska Act', detail: 'Settlers will decide on slavery.' },
      { date: '1856', title: 'The Know-Nothings split', detail: 'The anti-immigrant American Party breaks apart over slavery.' },
      { date: 'May 22, 1856', title: 'Caning of Sumner', detail: 'A House member beats a senator in the Senate.' },
      { date: 'Mar 6, 1857', title: 'Dred Scott', detail: 'The Supreme Court rules against the Scotts.' },
    ],
  },
  washington: {
    keyActors: ['Stephen Douglas', 'Preston Brooks', 'Roger Taney'],
    strategicObjective: 'Protect slavery or leave it to local choice.',
    underlyingAssumptions: ['Settlers or courts could settle the question.[^CW08]'],
    internalDebates: ['How far popular sovereignty should go.[^cw2-2]'],
    homeFrontConstraints: ['Anger at the 1854 law was building a new party.[^cw2-2]'],
  },
  hanoi: {
    keyActors: ['Frederick Douglass', 'Charles Sumner', 'Dred and Harriet Scott'],
    strategicObjective: 'Stop the spread of slavery or end it.',
    underlyingAssumptions: ['Slavery betrayed the nation’s promise of liberty.[^CW07]'],
    internalDebates: ['Whether to stop its spread or abolish it.[^cw2-2]'],
    homeFrontConstraints: ['Federal law ordered citizens to help catch people who escaped.[^CW05]'],
  },
  causalChain: {
    decision: { actor: 'Congress', action: 'It let Kansas settlers decide about slavery.', date: '1854' },
    assumption: { premise: 'Local choice would calm the country.', blindSpot: 'Both sides would fight to control the vote.' },
    result: { immediate: 'Violence in Kansas.', counterAction: 'Opponents formed the Republican Party.' },
    unintendedConsequence: 'Politics split more by section.',
    nextDecision: 'Could a Republican win the presidency?',
  },
  primaryDocuments: [],
  nextQuestion: {
    question: 'What pushed the South to leave the Union?',
    framing: 'A raid and an election were coming. Chapter 3 follows John Brown, Lincoln and secession.',
  },
  citations: ['CW05', 'CW06', 'CW07', 'CW08', 'CW09', 'cw2-1', 'cw2-2', 'cw2-3', 'cw2-4', 'cw2-5', 'cw2-6', 'cw2-7', 'cw2-8', 'cw2-9', 'CW37', 'cw2-10'].map((id) => CITATION_REGISTRY[id]),
};

export default chapter;
